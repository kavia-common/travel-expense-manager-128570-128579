import React, { useState } from 'react';
import { COLORS, RADIUS, SHADOW_SM, MOBILE_BREAKPOINT } from '../theme';

export default function Sidebar({ current, onNavigate }) {
  const [open, setOpen] = useState(false);
  const items = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'expenses', label: 'Expenses' },
    { key: 'group', label: 'Group Split' },
    { key: 'summary', label: 'Summary & Export' },
    { key: 'settings', label: 'Trip Settings' },
  ];

  return (
    <>
      <div className="mobile-nav" style={{
        display: 'none',
        padding: 12,
        position: 'sticky',
        top: 60,
        zIndex: 25,
        background: '#fff',
        borderBottom: '1px solid #eef2f7'
      }}>
        <button
          onClick={() => setOpen(v => !v)}
          style={{
            width: '100%',
            padding: '12px 14px',
            borderRadius: RADIUS,
            border: '1px solid #e5e7eb',
            background: '#fff',
            fontWeight: 600,
          }}
        >
          ☰ Menu
        </button>
        {open && (
          <div style={{
            marginTop: 8, boxShadow: SHADOW_SM, borderRadius: RADIUS, overflow: 'hidden', border: '1px solid #e5e7eb'
          }}>
            {items.map(it => (
              <button
                key={it.key}
                onClick={() => { onNavigate(it.key); setOpen(false); }}
                style={{
                  display: 'block', width: '100%', textAlign: 'left', padding: 12,
                  background: current === it.key ? COLORS.bgAlt : '#fff',
                  border: 'none', borderBottom: '1px solid #f3f4f6', cursor: 'pointer', fontWeight: 600
                }}
              >
                {it.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <aside className="desktop-nav" style={{
        width: 240,
        padding: 16,
        position: 'sticky',
        top: 68,
        height: 'calc(100vh - 68px)',
        borderRight: '1px solid #eef2f7'
      }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {items.map(it => (
            <button
              key={it.key}
              onClick={() => onNavigate(it.key)}
              style={{
                padding: '10px 12px',
                borderRadius: RADIUS,
                border: '1px solid #e5e7eb',
                background: current === it.key ? COLORS.primary : '#fff',
                color: current === it.key ? '#fff' : '#111827',
                cursor: 'pointer',
                textAlign: 'left',
                fontWeight: 600,
              }}
            >
              {it.label}
            </button>
          ))}
        </nav>
      </aside>

      <style>{`
        @media (max-width: ${MOBILE_BREAKPOINT}px) {
          .desktop-nav { display: none; }
          .mobile-nav { display: block; }
        }
      `}</style>
    </>
  );
}
