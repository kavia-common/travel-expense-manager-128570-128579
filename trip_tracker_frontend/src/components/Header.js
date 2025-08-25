import React from 'react';
import { COLORS, SHADOW_SM, RADIUS } from '../theme';
import { useApp } from '../context/AppContext';

export default function Header({ onAddTrip }) {
  const { trips, currentTripId, setCurrentTripId, currentTrip } = useApp();

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: '#fff',
      borderBottom: `1px solid #eef2f7`,
      boxShadow: SHADOW_SM,
    }}>
      <div style={{
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        maxWidth: 1200,
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: COLORS.primary,
            display: 'grid', placeItems: 'center', color: '#fff', fontWeight: 800
          }}>TT</div>
          <div>
            <div style={{ fontWeight: 700, color: '#111827' }}>Trip Tracker</div>
            <div style={{ color: '#6b7280', fontSize: 12 }}>Plan. Track. Split.</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, justifyContent: 'center' }}>
          <select
            aria-label="Select current trip"
            value={currentTripId || ''}
            onChange={(e) => setCurrentTripId(e.target.value)}
            style={{
              minWidth: 220,
              padding: '10px 12px',
              borderRadius: RADIUS,
              border: '1px solid #e5e7eb',
              background: '#fff',
              color: '#111827',
              fontWeight: 600,
            }}
          >
            {trips.map(t => (
              <option key={t.id} value={t.id}>
                {t.name} • {t.startDate} → {t.endDate}
              </option>
            ))}
            {trips.length === 0 && <option value="">No trips</option>}
          </select>
          <button
            onClick={onAddTrip}
            style={{
              padding: '10px 14px',
              borderRadius: RADIUS,
              border: '1px solid #e5e7eb',
              background: '#fff',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            + New Trip
          </button>
        </div>

        {currentTrip && (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: '#6b7280' }}>Budget</div>
            <div style={{ fontWeight: 700, color: COLORS.secondary }}>
              {currentTrip.currency || 'USD'} {Number(currentTrip.budget || 0).toLocaleString()}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
