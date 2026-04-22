import { onValue, ref } from "firebase/database";
import { useEffect, useMemo, useState } from "react";
import { db } from "../lib/firebase.js";

const HISTORY_MAX = 40;

function parseReading(raw) {
  if (!raw || typeof raw !== "object") return null;
  const voltage = Number(raw.voltage);
  const current = Number(raw.current);
  const power = Number(raw.power);
  const irradiance = Number(raw.irradiance);
  if ([voltage, current, power, irradiance].some((n) => Number.isNaN(n))) {
    return null;
  }
  return { voltage, current, power, irradiance };
}

export function useSolarStream() {
  const [reading, setReading] = useState(null);
  const [history, setHistory] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const r = ref(db, "solar");
    const unsub = onValue(
      r,
      (snap) => {
        setConnected(true);
        setError(null);
        const parsed = parseReading(snap.val());
        if (!parsed) {
          setReading(null);
          return;
        }
        setReading(parsed);
        const point = { t: Date.now(), ...parsed };
        setHistory((prev) => {
          const next = [...prev, point];
          return next.length > HISTORY_MAX ? next.slice(-HISTORY_MAX) : next;
        });
      },
      (err) => {
        setConnected(false);
        setError(err.message);
      },
    );
    return () => unsub();
  }, []);

  const hasData = useMemo(() => reading !== null, [reading]);

  return { reading, history, connected, error, hasData };
}
