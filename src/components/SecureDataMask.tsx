
import { useEffect, useRef, useState } from 'react';
import { maskSensitiveValue } from '../utils/mask';

type SecureDataMaskProps = {
  value: string;
  label?: string;
  timeoutMs?: number;
};
export default function SecureDataMask({
  value,
  label = 'Sensitive information',
  timeoutMs = 10_000,
}: SecureDataMaskProps) {
  const [revealedValue, setRevealedValue] = useState('');

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const revealed = revealedValue !== '';

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const hideValue = () => {
    clearTimer();
    setRevealedValue('');
  };

  const revealValue = () => {
    clearTimer();
    setRevealedValue(value);

    timerRef.current = setTimeout(() => {
      setRevealedValue('');
      timerRef.current = null;
    }, timeoutMs);
  };

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {label}
        </p>

        <p
          className="mt-1 font-mono text-sm font-semibold tracking-wider text-slate-900"
          aria-label={`${label}: ${revealed ? 'visible' : 'masked'}`}
        >
          {revealed ? revealedValue : maskSensitiveValue(value)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {revealed
            ? `${label} revealed. It will automatically be hidden in ${timeoutMs / 1000} seconds.`
            : `${label} is masked.`}
        </span>

        <button
          type="button"
          onClick={revealed ? hideValue : revealValue}
          aria-pressed={revealed}
          aria-label={revealed ? `Hide ${label}` : `Tap to reveal ${label}`}
          className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          {revealed ? 'Hide' : 'Tap to reveal'}
        </button>
      </div>
    </div>
  );
}
