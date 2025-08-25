import React, { useMemo, useState } from 'react';
import Card from './Card';
import { RADIUS, CATEGORY_COLORS, DEFAULT_CATEGORIES, MOBILE_BREAKPOINT } from '../theme';
import { useApp } from '../context/AppContext';
import { formatDateISO } from '../utils/format';

export default function ExpenseForm() {
  const { currentTrip, addExpense } = useApp();
  const [form, setForm] = useState(() => ({
    date: formatDateISO(new Date()),
    amount: '',
    category: DEFAULT_CATEGORIES[0],
    note: '',
    paidBy: currentTrip?.participants?.[0] || 'You',
    splitBetween: currentTrip?.participants || ['You'],
    shares: {},
  }));

  const participants = currentTrip?.participants || ['You'];

  const canSubmit = useMemo(() => {
    return Number(form.amount) > 0 && form.category && form.date && form.paidBy;
  }, [form]);

  const onSubmit = async (e) => {
    e.preventDefault();
    await addExpense({
      ...form,
      amount: Number(form.amount),
      tripId: currentTrip.id,
    });
    setForm(f => ({ ...f, amount: '', note: '' }));
  };

  return (
    <Card title="Quick Add Expense" subtitle="Fast entry for daily spending" style={{ marginTop: 12 }}>
      <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 12 }}>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          style={inputStyle}
          aria-label="Expense date"
        />
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          style={inputStyle}
          aria-label="Expense amount"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          style={inputStyle}
          aria-label="Expense category"
        >
          {DEFAULT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input
          type="text"
          placeholder="Note"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          style={{ ...inputStyle, gridColumn: 'span 3' }}
          aria-label="Expense note"
        />
        <select
          value={form.paidBy}
          onChange={(e) => setForm({ ...form, paidBy: e.target.value })}
          style={inputStyle}
          aria-label="Paid by"
        >
          {participants.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <button
          type="submit"
          disabled={!canSubmit}
          style={{
            gridColumn: 'span 2',
            padding: '10px 12px',
            borderRadius: RADIUS,
            border: '1px solid #e5e7eb',
            background: canSubmit ? '#00A8E8' : '#9ca3af',
            color: '#fff',
            fontWeight: 700,
            cursor: canSubmit ? 'pointer' : 'not-allowed'
          }}
        >
          Add
        </button>
      </form>
      <style>{`
        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          form { grid-template-columns: repeat(2, 1fr); }
          form input[type="text"] { grid-column: span 2 !important; }
          form button { grid-column: span 2 !important; position: sticky; bottom: 8px; }
        }
      `}</style>
    </Card>
  );
}

const inputStyle = {
  gridColumn: 'span 2',
  padding: '10px 12px',
  borderRadius: RADIUS,
  border: '1px solid #e5e7eb',
  background: '#fff'
};
