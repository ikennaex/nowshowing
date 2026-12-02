// components/common/SearchInput.jsx
import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

/**
 * Controlled search box that debounces onChange calls to the parent.
 * The parent still owns the "committed" search value - this component
 * just keeps keystrokes feeling instant while network calls stay debounced.
 */
export default function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  debounceMs = 400,
}) {
  const [draft, setDraft] = useState(value);
  const debouncedDraft = useDebounce(draft, debounceMs);

  // Keep local draft in sync if the parent resets the value externally
  // (e.g. a "clear filters" button elsewhere).
  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (debouncedDraft !== value) {
      onChange(debouncedDraft);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedDraft]);

  return (
    <div className="relative w-full max-w-xs">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
      <input
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-500 focus:outline-none"
      />
    </div>
  );
}
