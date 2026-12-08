'use client';
import { useEffect, useState } from 'react';
import { api } from './api';
export const useDebounce = (value, ms = 400) => {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
};
export function useList(path, filters) {
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  const key = JSON.stringify(filters);
  useEffect(() => {
    let live = true; setLoading(true);
    const qs = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
    api(`${path}?${qs}`).then((d) => live && (setData(d), setError(''))).catch((e) => live && setError(e.message)).finally(() => live && setLoading(false));
    return () => { live = false; };
  }, [path, key, tick]);
  return { ...data, loading, error, reload: () => setTick((t) => t + 1) };
}
