import { useCallback, useEffect, useState } from "react";

/** Seconds left before a code can be sent again. The interval stops at zero and on unmount. */
export function useCountdown() {
  const [endsAt, setEndsAt] = useState(0);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    if (!endsAt) return;
    const update = () => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(next);
      if (!next) window.clearInterval(timer);
    };
    const timer = window.setInterval(update, 500);
    update();
    return () => window.clearInterval(timer);
  }, [endsAt]);

  const start = useCallback((seconds = 60) => {
    setLeft(seconds);
    setEndsAt(Date.now() + seconds * 1000);
  }, []);
  const text = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  return { left, text, start };
}
