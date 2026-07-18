// components/common/StatusBadge.jsx
import React from 'react';

const TONE_CLASSES = {
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  danger: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  neutral: 'bg-slate-500/10 text-slate-300 border-slate-500/30',
  info: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
};

/**
 * Small pill badge. Pass a `tone` directly, or use one of the helper
 * mappers below (statusTone / verifiedTone) to derive it from raw data.
 */
export default function StatusBadge({ label, tone = 'neutral' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${
        TONE_CLASSES[tone] || TONE_CLASSES.neutral
      }`}
    >
      {label}
    </span>
  );
}

export function statusTone(status) {
  const s = (status || '').toLowerCase();
  if (['active', 'success', 'completed'].includes(s)) return 'success';
  if (['suspended', 'failed', 'frozen'].includes(s)) return 'danger';
  if (['pending', 'processing'].includes(s)) return 'warning';
  return 'neutral';
}

export function verifiedTone(verified) {
  return verified ? 'success' : 'warning';
}
