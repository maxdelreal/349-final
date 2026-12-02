import { useState, useRef, useEffect } from 'react';

function SearchBox({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <div className={open ? 'searchbox is-open' : 'searchbox'}>
      <input
        ref={inputRef}
        className="search-field"
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={() => { if (!value) setOpen(false); }}
        placeholder="Search clips…"
      />
      <button
        className="search-toggle"
        onClick={() => setOpen(o => !o)}
        aria-label="Search"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

export default SearchBox;