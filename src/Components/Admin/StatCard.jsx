import React from 'react';

/**
 * @param {string} label
 * @param {string} value
 * @param {string} [sublabel] - optional secondary line, e.g. "7 active"
 * @param {string} [accent] - hex color used for the left tick + icon tint
 * @param {React.ComponentType} [icon] - lucide icon component
 */
export default function StatCard({ label, value, sublabel, accent = '#22D3AE', icon: Icon }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-hairline bg-panel p-4">
      <span className="absolute inset-y-0 left-0 w-[3px]" style={{ backgroundColor: accent }} />
      <div className="mb-2 flex items-center justify-between">
        <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
        {Icon && (
          <span
            className="flex h-6 w-6 items-center justify-center rounded-md"
            style={{ backgroundColor: `${accent}22`, color: accent }}
          >
            <Icon size={13} />
          </span>
        )}
      </div>
      <div className="font-mono text-2xl font-medium leading-none text-slate-100">{value}</div>
      {sublabel && <div className="mt-1.5 text-xs text-muted">{sublabel}</div>}
    </div>
  );
}
