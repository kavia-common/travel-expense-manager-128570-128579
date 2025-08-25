import React, { useState } from 'react';
import Card from './Card';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/format';
import { RADIUS } from '../theme';

export default function ExpenseList() {
  const { currentTrip, expenses, removeExpense, updateExpense } = useApp();
  const currency = currentTrip?.currency || 'USD';
  const [editing, setEditing] = useState(null);
  const [note, setNote] = useState('');

  const onEdit = (e) => {
    setEditing(e.id);
    setNote(e.note || '');
  };
  const onSave = async (id) => {
    await updateExpense(id, { note });
    setEditing(null);
  };

  return (
    <Card title="Expenses" subtitle={`${expenses.length} items`}>
      <div style={{ display: 'grid', gap: 8 }}>
        {expenses.map(e => (
          <div key={e.id} style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
            gap: 8,
            padding: 10,
            border: '1px solid #eef2f7',
            borderRadius: RADIUS,
            background: '#fff'
          }}>
            <div>
              <div style={{ fontWeight: 700 }}>{e.category}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{e.date}</div>
            </div>
            <div style={{ alignSelf: 'center', color: '#111827' }}>{formatCurrency(e.amount, currency)}</div>
            <div style={{ alignSelf: 'center' }}>Paid by: <b>{e.paidBy}</b></div>
            <div style={{ alignSelf: 'center' }}>
              {editing === e.id ? (
                <input value={note} onChange={(ev) => setNote(ev.target.value)} style={{
                  padding: '8px 10px',
                  borderRadius: RADIUS,
                  border: '1px solid #e5e7eb'
                }} />
              ) : (e.note || '—')}
            </div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
              {editing === e.id ? (
                <button onClick={() => onSave(e.id)} style={btn('save')}>Save</button>
              ) : (
                <button onClick={() => onEdit(e)} style={btn('edit')}>Edit</button>
              )}
              <button onClick={() => removeExpense(e.id)} style={btn('delete')}>Delete</button>
            </div>
          </div>
        ))}
        {expenses.length === 0 && <div style={{ color: '#6b7280' }}>No expenses yet.</div>}
      </div>
    </Card>
  );
}

function btn(type) {
  const map = {
    edit: { bg: '#fff', color: '#111827', border: '#e5e7eb' },
    save: { bg: '#00A8E8', color: '#fff', border: '#00A8E8' },
    delete: { bg: '#fff', color: '#ef4444', border: '#fecaca' },
  };
  const { bg, color, border } = map[type];
  return {
    padding: '8px 10px',
    borderRadius: 10,
    border: `1px solid ${border}`,
    background: bg,
    color,
    cursor: 'pointer',
    fontWeight: 600,
  };
}
