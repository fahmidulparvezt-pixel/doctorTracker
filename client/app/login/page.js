'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
export default function Login() {
  const router = useRouter(); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try { const { token } = await api('/auth/login', { method: 'POST', body: Object.fromEntries(new FormData(e.target)) }); localStorage.setItem('token', token); router.replace('/dashboard'); }
    catch (x) { setErr(x.message); setBusy(false); }
  }
  return (
    <main className="login"><form className="card" onSubmit={submit}>
      <h1>🩺 Doctor Tracker</h1><p className="muted">Sign in to the admin portal</p>
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      {err && <p className="err">{err}</p>}<button disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form></main>
  );
}
