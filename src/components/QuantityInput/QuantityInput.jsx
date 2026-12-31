import { useState } from 'react';

export default function QuantityInput({ value = 1, onChange }) {
  const [draft, setDraft] = useState(null);
  const text = draft ?? String(value);

  function handleChange(e) {
    const raw = e.target.value;

    if (raw === '') {
      setDraft('');
      return;
    }

    if (!/^\d+$/.test(raw)) return;

    const next = Number(raw);
    if (next < 1) return;

    setDraft(raw);
    onChange(next);
  }

  function handleBlur() {
    if (draft === '') onChange(1);
    setDraft(null);
  }

  function step(delta) {
    setDraft(null);
    onChange(Math.max(1, value + delta));
  }

  return (
    <div className="quantity-input">
      <button
        type="button"
        onClick={() => step(-1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        −
      </button>

      <input
        type="text"
        inputMode="numeric"
        value={text}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-label="Quantity"
      />

      <button
        type="button"
        onClick={() => step(1)}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
