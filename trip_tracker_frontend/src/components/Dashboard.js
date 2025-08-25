import React from 'react';
import Card from './Card';
import { useApp } from '../context/AppContext';
import { COLORS, CATEGORY_COLORS, DEFAULT_CATEGORIES } from '../theme';
import { formatCurrency } from '../utils/format';

export default function Dashboard() {
  const { currentTrip, stats, alerts } = useApp();
  if (!currentTrip || !stats) return null;

  const currency = currentTrip.currency || 'USD';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      {alerts.map((a, idx) => (
        <div key={idx} style={{ gridColumn: 'span 12' }}>
          <Card
            title={a.title}
            subtitle={a.message}
            style={{
              borderColor: a.type === 'danger' ? COLORS.accent : a.type === 'warning' ? '#f59e0b' : '#e5e7eb',
              background: a.type === 'danger' ? '#fff5f5' : a.type === 'warning' ? '#fffbeb' : '#fff',
            }}
          />
        </div>
      ))}

      <div style={{ gridColumn: 'span 4' }}>
        <Card title="Total Spent" subtitle="All expenses so far">
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.secondary }}>
            {formatCurrency(stats.totalSpent, currency)}
          </div>
        </Card>
      </div>

      <div style={{ gridColumn: 'span 4' }}>
        <Card title="Remaining Budget" subtitle="Budget left for the trip">
          <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.primary }}>
            {formatCurrency(stats.remaining, currency)}
          </div>
        </Card>
      </div>

      <div style={{ gridColumn: 'span 4' }}>
        <Card title="Daily Allowance" subtitle="Average per day">
          <div style={{ fontSize: 28, fontWeight: 800, color: '#0ea5e9' }}>
            {formatCurrency(stats.dailyAllowance, currency)}
          </div>
        </Card>
      </div>

      <div style={{ gridColumn: 'span 12' }}>
        <Card title="By Category">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {DEFAULT_CATEGORIES.map(cat => {
              const amt = stats.byCategory[cat] || 0;
              return (
                <div key={cat} style={{
                  padding: '10px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: 999,
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <span style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: CATEGORY_COLORS[cat] || '#e5e7eb'
                  }} />
                  <span style={{ fontWeight: 700 }}>{cat}:</span>
                  <span>{formatCurrency(amt, currency)}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
