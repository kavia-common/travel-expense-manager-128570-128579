//
// API service: implements localStorage persistence and provides functions
// Replace implementations to call real backend REST endpoints when available.
//

const STORAGE_KEY = 'trip_tracker_state_v1';

// Shapes
// trip: { id, name, startDate, endDate, budget, currency, participants: [name], createdAt }
// expense: { id, tripId, date, amount, category, note, paidBy, splitBetween: [name], shares: {name: number} }

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { trips: [], expenses: [] };
  } catch {
    return { trips: [], expenses: [] };
  }
}

function writeState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;
}

// PUBLIC_INTERFACE
export async function bootstrapDemoData() {
  /** Initialize demo data if storage empty. */
  const state = readState();
  if (state.trips.length > 0) return state;

  const demoTrip = {
    id: uid('trip'),
    name: 'Lisbon Getaway',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 10),
    budget: 1200,
    currency: 'USD',
    participants: ['You', 'Alex', 'Sam'],
    createdAt: Date.now(),
  };

  const expenses = [
    { amount: 35, category: 'Food', note: 'Brunch', paidBy: 'You' },
    { amount: 18, category: 'Transport', note: 'Metro day pass', paidBy: 'Alex' },
    { amount: 210, category: 'Lodging', note: 'Airbnb', paidBy: 'You' },
    { amount: 45, category: 'Activities', note: 'Museum', paidBy: 'Sam' },
  ].map(x => ({
    id: uid('exp'),
    tripId: demoTrip.id,
    date: new Date().toISOString().slice(0, 10),
    amount: x.amount,
    category: x.category,
    note: x.note,
    paidBy: x.paidBy,
    splitBetween: demoTrip.participants,
    shares: Object.fromEntries(demoTrip.participants.map(p => [p, 1])),
  }));

  state.trips.push(demoTrip);
  state.expenses.push(...expenses);
  writeState(state);
  return state;
}

// PUBLIC_INTERFACE
export async function getTrips() {
  /** Get all trips. */
  return readState().trips;
}

// PUBLIC_INTERFACE
export async function createTrip(payload) {
  /** Create a new trip. payload: {name,startDate,endDate,budget,currency,participants[]} */
  const state = readState();
  const trip = { id: uid('trip'), createdAt: Date.now(), ...payload };
  state.trips.push(trip);
  writeState(state);
  return trip;
}

// PUBLIC_INTERFACE
export async function updateTrip(tripId, patch) {
  /** Update a trip by id. */
  const state = readState();
  const idx = state.trips.findIndex(t => t.id === tripId);
  if (idx >= 0) {
    state.trips[idx] = { ...state.trips[idx], ...patch };
    writeState(state);
  }
  return state.trips[idx];
}

// PUBLIC_INTERFACE
export async function deleteTrip(tripId) {
  /** Delete a trip and its expenses. */
  const state = readState();
  state.trips = state.trips.filter(t => t.id !== tripId);
  state.expenses = state.expenses.filter(e => e.tripId !== tripId);
  writeState(state);
  return true;
}

// PUBLIC_INTERFACE
export async function getExpenses(tripId) {
  /** Get expenses for a trip. */
  const state = readState();
  return state.expenses.filter(e => e.tripId === tripId);
}

// PUBLIC_INTERFACE
export async function addExpense(expense) {
  /** Add expense. */
  const state = readState();
  const e = { id: uid('exp'), ...expense };
  state.expenses.push(e);
  writeState(state);
  return e;
}

// PUBLIC_INTERFACE
export async function removeExpense(expenseId) {
  /** Remove expense. */
  const state = readState();
  state.expenses = state.expenses.filter(e => e.id !== expenseId);
  writeState(state);
  return true;
}

// PUBLIC_INTERFACE
export async function updateExpense(expenseId, patch) {
  /** Update expense. */
  const state = readState();
  const idx = state.expenses.findIndex(e => e.id === expenseId);
  if (idx >= 0) {
    state.expenses[idx] = { ...state.expenses[idx], ...patch };
    writeState(state);
  }
  return state.expenses[idx];
}

// PUBLIC_INTERFACE
export async function clearAllData() {
  /** Clear all local data (dev helper). */
  localStorage.removeItem(STORAGE_KEY);
}

// Placeholder for real REST integration:
// Replace functions above with fetch() calls to backend when available.
// Use environment variable REACT_APP_API_BASE for base URL.

// PUBLIC_INTERFACE
export function getApiBase() {
  /** Returns API base URL from env, if provided. */
  return process.env.REACT_APP_API_BASE || '';
}
