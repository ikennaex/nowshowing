import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';

/**
 * Type-to-filter dropdown. Pass `options` as [{ value, label }]. Typing
 * filters the list; clicking an option commits its value. If the typed
 * text doesn't match any option and `allowFreeText` is true (default),
 * blurring commits the raw text as the value instead of clearing it - 
 * so this still works if the live options list fails to load or is
 * missing something.
 */
export default function Combobox({
  value,
  onChange,
  options = [],
  placeholder = '',
  loading = false,
  disabled = false,
  allowFreeText = true,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value || '');
  const containerRef = useRef(null);

  // Keep the visible text in sync when the value changes from outside
  // (e.g. switching service, or opening the edit modal for a new row).
  useEffect(() => {
    const match = options.find((o) => o.value === value);
    setDraft(match ? match.label : value || '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(draft.trim().toLowerCase())
  );

  const commitFreeText = () => {
    const exact = options.find((o) => o.label === draft || o.value === draft);
    if (exact) {
      onChange(exact.value);
      setDraft(exact.label);
    } else if (allowFreeText) {
      onChange(draft.trim());
    } else {
      const match = options.find((o) => o.value === value);
      setDraft(match ? match.label : '');
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <div className="relative">
        <input
          type="text"
          value={draft}
          disabled={disabled}
          onChange={(e) => {
            setDraft(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={commitFreeText}
          placeholder={placeholder}
          className={`w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 pr-8 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-500 focus:outline-none disabled:opacity-60 ${className}`}
        />
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500">
          {loading ? <Loader2 size={14} className="animate-spin" /> : <ChevronDown size={14} />}
        </span>
      </div>

      {open && !disabled && (filtered.length > 0 || loading) && (
        <div className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-md border border-slate-700 bg-slate-900 py-1 shadow-xl">
          {loading && <div className="px-3 py-2 text-xs text-slate-500">Loading…</div>}
          {!loading &&
            filtered.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => {
                  onChange(o.value);
                  setDraft(o.label);
                  setOpen(false);
                }}
                className="block w-full px-3 py-2 text-left text-sm text-slate-200 hover:bg-slate-800"
              >
                {o.label}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
