import React from 'react';
import Card from './Card';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/format';
import { COLORS, RADIUS } from '../theme';

export default function GroupSplit() {
  const { currentTrip, stats } = useApp();
  if (!currentTrip || !stats) return null;
  const currency = currentTrip.currency || 'USD';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      <div style={{ gridColumn: 'span 6' }}>
        <Card title="Balances" subtitle="Positive means others owe you">
          <div style={{ display: 'grid', gap: 8 }}>
            {Object.entries(stats.balances).map(([name, bal]) => (
              <div key={name} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: 10,
                border: '1px solid #eef2f7',
                borderRadius: RADIUS
              }}>
                <div style={{ fontWeight: 700 }}>{name}</div>
                <div style={{ color: bal >= 0 ? COLORS.primary : '#ef4444', fontWeight: 700 }}>
                  {formatCurrency(bal, currency)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ gridColumn: 'span 6' }}>
        <Card title="Who owes whom" subtitle="Suggested settlements">
          <div style={{ display: 'grid', gap: 8 }}>
            {stats.settlements.length === 0 && <div style={{ color: '#6b7280' }}>All settled 🎉</div>}
            {stats.settlements.map((s, idx) => (
              <div key={idx} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: 10,
                border: '1px solid #eef2f7',
                borderRadius: RADIUS
              }}>
                <div><b>{s.from}</b> → <b>{s.to}</b></div>
                <div style={{ fontWeight: 700 }}>{formatCurrency(s.amount, currency)}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
