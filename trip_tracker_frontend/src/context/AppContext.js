import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  bootstrapDemoData,
  getTrips,
  createTrip,
  updateTrip,
  deleteTrip,
  getExpenses,
  addExpense,
  updateExpense,
  removeExpense,
} from '../services/api';
import { daysBetween } from '../utils/format';

const AppContext = createContext(null);

// Compute totals and balances for a trip
function computeTripStats(trip, expenses) {
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const remaining = Math.max(0, Number(trip.budget || 0) - totalSpent);
  const durationDays = daysBetween(trip.startDate, trip.endDate);
  const dailyAllowance = durationDays > 0 ? Number(trip.budget || 0) / durationDays : 0;

  // Group by category
  const byCategory = {};
  for (const e of expenses) {
    const cat = e.category || 'Misc';
    byCategory[cat] = (byCategory[cat] || 0) + Number(e.amount || 0);
  }

  // Group mode balances
  const paidBy = {}; // name -> total paid
  const owes = {};   // name -> total owed based on split
  (trip.participants || []).forEach(p => {
    paidBy[p] = 0;
    owes[p] = 0;
  });

  for (const e of expenses) {
    if (e.paidBy) paidBy[e.paidBy] = (paidBy[e.paidBy] || 0) + Number(e.amount || 0);
    const people = Array.isArray(e.splitBetween) && e.splitBetween.length > 0 ? e.splitBetween : trip.participants || [];
    let shares = e.shares;
    if (!shares || Object.keys(shares).length === 0) {
      // equal split
      const equal = 1 / Math.max(1, people.length);
      shares = Object.fromEntries(people.map(p => [p, equal]));
    }
    const totalShares = people.reduce((acc, p) => acc + (shares[p] || 0), 0) || 1;
    for (const p of people) {
      const ratio = (shares[p] || 0) / totalShares;
      owes[p] = (owes[p] || 0) + Number(e.amount || 0) * ratio;
    }
  }

  const balances = {};
  for (const p of Object.keys(paidBy)) {
    balances[p] = Number((paidBy[p] - owes[p]).toFixed(2));
  }

  // Who owes whom (simple greedy settle)
  const creditors = [];
  const debtors = [];
  for (const [name, bal] of Object.entries(balances)) {
    if (bal > 0.01) creditors.push({ name, amount: bal });
    else if (bal < -0.01) debtors.push({ name, amount: -bal });
  }
  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amount, creditors[j].amount);
    settlements.push({ from: debtors[i].name, to: creditors[j].name, amount: Number(pay.toFixed(2)) });
    debtors[i].amount -= pay;
    creditors[j].amount -= pay;
    if (debtors[i].amount < 0.01) i++;
    if (creditors[j].amount < 0.01) j++;
  }

  return {
    totalSpent,
    remaining,
    dailyAllowance,
    byCategory,
    paidBy,
    owes,
    balances,
    settlements,
  };
}

// PUBLIC_INTERFACE
export function useApp() {
  /** Hook to access app context. */
  return useContext(AppContext);
}

// PUBLIC_INTERFACE
export function AppProvider({ children }) {
  /** Top-level app provider: manages trips, expenses, selected trip, alerts. */
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState([]);
  const [currentTripId, setCurrentTripId] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const currentTrip = useMemo(() => trips.find(t => t.id === currentTripId) || null, [trips, currentTripId]);

  // Bootstrap demo and load data
  useEffect(() => {
    (async () => {
      setLoading(true);
      await bootstrapDemoData();
      const ts = await getTrips();
      setTrips(ts);
      setCurrentTripId(ts[0]?.id || null);
      setLoading(false);
    })();
  }, []);

  // Load expenses for current trip
  useEffect(() => {
    if (!currentTripId) {
      setExpenses([]);
      return;
    }
    (async () => {
      const exps = await getExpenses(currentTripId);
      setExpenses(exps);
    })();
  }, [currentTripId]);

  const stats = useMemo(() => currentTrip ? computeTripStats(currentTrip, expenses) : null, [currentTrip, expenses]);

  // Overspending alerts
  useEffect(() => {
    if (!currentTrip || !stats) {
      setAlerts([]);
      return;
    }
    const localAlerts = [];
    const budget = Number(currentTrip.budget || 0);
    const spent = stats.totalSpent;
    const ratio = budget > 0 ? spent / budget : 0;

    if (budget && ratio >= 0.8 && ratio < 1) {
      localAlerts.push({
        type: 'warning',
        title: 'Approaching budget limit',
        message: `You've spent ${Math.round(ratio * 100)}% of your budget. Consider reducing discretionary expenses.`,
      });
    }
    if (budget && ratio >= 1) {
      localAlerts.push({
        type: 'danger',
        title: 'Budget exceeded',
        message: 'You have exceeded your trip budget. Tip: focus on free activities or lower-cost meals.',
      });
    }
    setAlerts(localAlerts);
  }, [currentTrip, stats]);

  // Actions
  // PUBLIC_INTERFACE
  const actions = {
    setCurrentTripId,
    // Trips
    createTrip: async (payload) => {
      const t = await createTrip(payload);
      const ts = await getTrips();
      setTrips(ts);
      setCurrentTripId(t.id);
      return t;
    },
    updateTrip: async (tripId, patch) => {
      const t = await updateTrip(tripId, patch);
      const ts = await getTrips();
      setTrips(ts);
      return t;
    },
    deleteTrip: async (tripId) => {
      await deleteTrip(tripId);
      const ts = await getTrips();
      setTrips(ts);
      if (!ts.find(t => t.id === currentTripId)) {
        setCurrentTripId(ts[0]?.id || null);
      }
    },
    // Expenses
    addExpense: async (payload) => {
      const e = await addExpense(payload);
      const exps = await getExpenses(currentTripId);
      setExpenses(exps);
      return e;
    },
    updateExpense: async (expenseId, patch) => {
      const e = await updateExpense(expenseId, patch);
      const exps = await getExpenses(currentTripId);
      setExpenses(exps);
      return e;
    },
    removeExpense: async (expenseId) => {
      await removeExpense(expenseId);
      const exps = await getExpenses(currentTripId);
      setExpenses(exps);
    },
  };

  const value = {
    loading,
    trips,
    currentTrip,
    currentTripId,
    expenses,
    stats,
    alerts,
    ...actions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
