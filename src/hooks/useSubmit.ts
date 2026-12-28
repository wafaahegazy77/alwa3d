import { useCallback, useRef, useState } from "react";
import { errorText } from "@/lib/services/request";

/** Runs one async action at a time. Repeated clicks while it is running are ignored. */
export function useSubmit() {
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = useCallback(async (action: () => Promise<void>, fallback = "تعذر إكمال الطلب. حاول مرة أخرى.") => {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    setError("");
    try { await action(); }
    catch (reason) { setError(errorText(reason, fallback)); }
    finally {
      locked.current = false;
      setBusy(false);
    }
  }, []);

  return { busy, error, setError, submit };
}
