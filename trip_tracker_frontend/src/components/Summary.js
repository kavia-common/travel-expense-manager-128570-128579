import React from 'react';
import Card from './Card';
import { useApp } from '../context/AppContext';
import { downloadCSV, formatCurrency } from '../utils/format';
import { RADIUS } from '../theme';

export default function Summary() {
  const { currentTrip, expenses, stats } = useApp();
  if (!currentTrip || !stats) return null;
  const currency = currentTrip.currency || 'USD';

  const exportCSV = () => {
    const rows = expenses.map(e => ({
      Date: e.date,
      Category: e.category,
      Amount: e.amount,
      Currency: currency,
      Note: e.note || '',
      PaidBy: e.paidBy,
      SplitBetween: (e.splitBetween || []).join('|'),
    }));
    downloadCSV(`${currentTrip.name.replace(/\s+/g, '_')}_expenses.csv`, rows);
  };

  const printPDF = () => {
    // Users can use browser's print to save as PDF
    window.print();
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      <div style={{ gridColumn: 'span 6' }}>
        <Card title="Trip Totals" subtitle="Overview of your trip spending">
          <div style={{ display: 'grid', gap: 8 }}>
            <Row label="Budget" value={formatCurrency(currentTrip.budget, currency)} />
            <Row label="Total Spent" value={formatCurrency(stats.totalSpent, currency)} />
            <Row label="Remaining" value={formatCurrency(stats.remaining, currency)} />
            <Row label="Daily Allowance" value={formatCurrency(stats.dailyAllowance, currency)} />
          </div>
        </Card>
      </div>
      <div style={{ gridColumn: 'span 6' }}>
        <Card title="Export" subtitle="Download your data">
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={exportCSV} style={btn}>Export CSV</button>
            <button onClick={printPDF} style={btnOutline}>Save as PDF (Print)</button>
          </div>
          <div style={{ color: '#6b7280', fontSize: 12, marginTop: 8 }}>
            For PDF, use your browser's Print dialog and select "Save as PDF".
          </div>
        </Card>
      </div>

      <div style={{ gridColumn: 'span 12' }}>
        <Card title="Expense Details" subtitle="Full list">
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
            <thead>
              <tr>
                {['Date', 'Category', 'Amount', 'Note', 'Paid By', 'Split Between'].map(h => (
                  <th key={h} style={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {expenses.map(e => (
                <tr key={e.id}>
                  <td style={td}>{e.date}</td>
                  <td style={td}>{e.category}</td>
                  <td style={td}>{formatCurrency(e.amount, currency)}</td>
                  <td style={td}>{e.note || '—'}</td>
                  <td style={td}>{e.paidBy}</td>
                  <td style={td}>{(e.splitBetween || []).join(', ')}</td>
                </tr>
              ))}
              {expenses.length === 0 && (
                <tr><td colSpan={6} style={{ ...td, color: '#6b7280' }}>No expenses</td></tr>
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      padding: 10,
      border: '1px solid #eef2f7',
      borderRadius: RADIUS
    }}>
      <div style={{ color: '#6b7280' }}>{label}</div>
      <div style={{ fontWeight: 700 }}>{value}</div>
    </div>
  );
}

const th = { textAlign: 'left', padding: '10px 8px', borderBottom: '1px solid #e5e7eb', color: '#6b7280', fontWeight: 700 };
const td = { padding: '10px 8px', borderBottom: '1px solid #f3f4f6' };

const btn = {
  padding: '10px 12px',
  borderRadius: RADIUS,
  border: '1px solid #00A8E8',
  background: '#00A8E8',
  color: '#fff',
  fontWeight: 700,
  cursor: 'pointer'
};

const btnOutline = {
  padding: '10px 12px',
  borderRadius: RADIUS,
  border: '1px solid #e5e7eb',
  background: '#fff',
  color: '#111827',
  fontWeight: 700,
  cursor: 'pointer'
};
