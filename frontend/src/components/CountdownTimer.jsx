import { useEffect, useRef, useState } from "react";

// Unix seconds are the primary input. Also accept Date and modern 13-digit millisecond timestamps.
function timestampMs(input) {
  const value = input instanceof Date ? input.getTime() : Number(input);
  if (!Number.isFinite(value) || value <= 0) return 0;
  return input instanceof Date || value >= 1e12 ? value : value * 1000;
}

function formatTime(total) {
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return [hours, minutes, total % 60].map(n => String(n).padStart(2, "0")).join(":");
}

export default function CountdownTimer({ deadline, targetTimestamp, ...props }) {
  const end = timestampMs(deadline ?? targetTimestamp);
  // A new deadline needs a fresh initial reading, even if the old timer stopped.
  return <Clock key={end} end={end} {...props} />;
}

function Clock({ end, label = "Remaining", urgentThresholdSeconds = 300, onExpire, className = "", ...rest }) {
  const [remaining, setRemaining] = useState(() => Math.max(0, end - Date.now()));
  const callback = useRef(onExpire);
  useEffect(() => {
    callback.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!remaining) return;
    // Wake at the next displayed second, then recompute from the wall clock.
    const id = setTimeout(() => {
      const next = Math.max(0, end - Date.now());
      setRemaining(next);
      if (!next) callback.current?.();
    }, remaining % 1000 || 1000);
    return () => clearTimeout(id);
  }, [end, remaining]);

  const seconds = Math.ceil(remaining / 1000);
  const state = !seconds ? "tb-timer--expired" : seconds <= urgentThresholdSeconds ? "tb-timer--urgent" : "";

  return (
    <div role="timer" aria-live="off" data-expired={!seconds}
      className={`tb-timer ${state} ${className}`.trim()} {...rest}>
      {label && <span className="tb-timer__label">{label}</span>}
      <time className="tb-timer__value" dateTime={`PT${seconds}S`}>{formatTime(seconds)}</time>
    </div>
  );
}
