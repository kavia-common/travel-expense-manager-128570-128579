import React, { useState } from 'react';
import { RADIUS, SHADOW_MD } from '../theme';
import { formatDateISO } from '../utils/format';
import { useApp } from '../context/AppContext';

export default function AddTripModal({ open, onClose }) {
  const { createTrip } = useApp();
  const [form, setForm] = useState({
    name: '',
    startDate: formatDateISO(new Date()),
    endDate: formatDateISO(new Date(Date.now() + 3 * 86400000)),
    budget: 1000,
    currency: 'USD',
    participants: 'You, Alex, Sam'
  });

  if (!open) return null;

  const onSubmit = async (e) => {
    e.preventDefault();
    const participants = form.participants.split(',').map(s => s.trim()).filter(Boolean);
    await createTrip({
      name: form.name || 'Untitled Trip',
      startDate: form.startDate,
      endDate: form.endDate,
      budget: Number(form.budget),
      currency: form.currency,
      participants,
    });
    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" style={overlay}>
      <div style={modal}>
        <div style={{ fontWeight: 800, marginBottom: 8 }}>Create Trip</div>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 10 }}>
          <input style={input} placeholder="Trip name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input style={input} type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
            <input style={input} type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input style={input} type="number" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} placeholder="Budget" />
            <input style={input} value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value.toUpperCase() })} placeholder="Currency" />
          </div>
          <textarea style={{ ...input, minHeight: 80 }} value={form.participants} onChange={e => setForm({ ...form, participants: e.target.value })} placeholder="Participants (comma separated)" />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} style={btn}>Cancel</button>
            <button type="submit" style={btnPrimary}>Create</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const overlay = {
  position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'grid', placeItems: 'center', zIndex: 40
};
const modal = {
  width: '96%', maxWidth: 520, background: '#fff', borderRadius: RADIUS, border: '1px solid #eef2f7', boxShadow: SHADOW_MD, padding: 16
};
const input = { padding: '10px 12px', borderRadius: RADIUS, border: '1px solid #e5e7eb', background: '#fff' };
const btn = { padding: '10px 12px', borderRadius: RADIUS, border: '1px solid #e5e7eb', background: '#fff', cursor: 'pointer', fontWeight: 700 };
const btnPrimary = { ...btn, border: '1px solid #00A8E8', background: '#00A8E8', color: '#fff' };
