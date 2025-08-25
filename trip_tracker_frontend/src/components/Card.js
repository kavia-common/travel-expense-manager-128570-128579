import React from 'react';
import { RADIUS, SHADOW_MD } from '../theme';

export default function Card({ title, subtitle, right, children, style }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eef2f7',
      borderRadius: RADIUS,
      boxShadow: SHADOW_MD,
      padding: 16,
      ...style
    }}>
      {(title || right) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 10 }}>
          <div>
            {title && <div style={{ fontWeight: 700, color: '#111827' }}>{title}</div>}
            {subtitle && <div style={{ color: '#6b7280', fontSize: 12 }}>{subtitle}</div>}
          </div>
          <div>{right}</div>
        </div>
      )}
      <div>{children}</div>
    </div>
  );
}
