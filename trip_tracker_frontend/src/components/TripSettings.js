import React, { useState } from 'react';
import Card from './Card';
import { useApp } from '../context/AppContext';
import { RADIUS } from '../theme';
import { formatDateISO } from '../utils/format';

export default function TripSettings() {
  const { currentTrip, updateTrip, deleteTrip, trips, setCurrentTripId } = useApp();
  const [form, setForm] = useState(() => ({
    name: currentTrip?.name || '',
    startDate: currentTrip?.startDate || formatDateISO(new Date()),
    endDate: currentTrip?.endDate || formatDateISO(new Date()),
    budget: currentTrip?.budget || 0,
    currency: currentTrip?.currency || 'USD',
    participants: currentTrip?.participants?.join(', ') || 'You',
  }));

  if (!currentTrip) return null;

  const onSave = async (e) => {
    e.preventDefault();
    const participants = form.participants.split(',').map(s => s.trim()).filter(Boolean);
    await updateTrip(currentTrip.id, {
      name: form.name,
      startDate: form.startDate,
      endDate: form.endDate,
      budget: Number(form.budget),
      currency: form.currency,
      participants,
    });
  };

  const onDelete = async () => {
    if (!window.confirm('Delete this trip and all its expenses?')) return;
    await deleteTrip(currentTrip.id);
    // Select another trip if exists
    const next = trips[0];
    if (next) setCurrentTripId(next.id);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      <div style={{ gridColumn: 'span 8' }}>
        <Card title="Trip Settings">
          <form onSubmit={onSave} style={{ display: 'grid', gap: 12 }}>
            <input style={input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Trip name" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <input style={input} type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
              <input style={input} type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <input style={input} type="number" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} placeholder="Budget" />
              <input style={input} value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value.toUpperCase() })} placeholder="Currency (e.g., USD)" />
            </div>
            <textarea
              style={{ ...input, minHeight: 90 }}
              value={form.participants}
              onChange={e => setForm({ ...form, participants: e.target.value })}
              placeholder="Participants comma-separated, e.g., You, Alex, Sam"
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" style={btnPrimary}>Save</button>
              <button type="button" onClick={onDelete} style={btnDanger}>Delete Trip</button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}

const input = {
  padding: '10px 12px',
  borderRadius: RADIUS,
  border: '1px solid #e5e7eb',
  background: '#fff'
};

const btnPrimary = {
  padding: '10px 12px',
  borderRadius: RADIUS,
  border: '1px solid #00A8E8',
  background: '#00A8E8',
  color: '#fff',
  fontWeight: 700,
  cursor: 'pointer'
};

const btnDanger = {
  padding: '10px 12px',
  borderRadius: RADIUS,
  border: '1px solid #fecaca',
  background: '#fff',
  color: '#ef4444',
  fontWeight: 700,
  cursor: 'pointer'
};
