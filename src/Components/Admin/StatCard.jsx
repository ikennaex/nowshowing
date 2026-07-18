import React from 'react';

/**
 *
 * @param {string} label -
 * @param {string} value 
 * @param {string} [sublabel] - optional secondary line, e.g. "7 active"
 * @param {string} [accent] - hex color used for the left tick + value emphasis
 * @param {boolean} [showSignal] - render a small decorative signal-bar glyph
 */
export default function StatCard({ label, value, sublabel, accent = '#22D3AE', showSignal = false }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-hairline bg-panel p-4">
      <span
        className="absolute inset-y-0 left-0 w-[3px]"
        // style={{ backgroundColor: accent }}
      />
      <div className="mb-2 text-xs uppercase tracking-wide text-muted">{label}</div>
      <div className="flex items-end gap-1.5 font-mono text-2xl font-medium leading-none text-slate-100">
        {showSignal && (
          <span className="mb-0.5 inline-flex h-3 items-end gap-[2px]">
            <span className="w-[3px] rounded-[1px] opacity-85" style={{ height: '40%', backgroundColor: accent }} />
            <span className="w-[3px] rounded-[1px] opacity-85" style={{ height: '65%', backgroundColor: accent }} />
            <span className="w-[3px] rounded-[1px] opacity-85" style={{ height: '85%', backgroundColor: accent }} />
            <span className="w-[3px] rounded-[1px] opacity-85" style={{ height: '100%', backgroundColor: accent }} />
          </span>
        )}
        {value}
      </div>
      {sublabel && <div className="mt-1.5 text-xs text-muted">{sublabel}</div>}
    </div>
  );
}
