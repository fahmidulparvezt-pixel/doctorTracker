'use client';
import { useState } from 'react';
export function Pagination({ page, pages, total, onChange }) {
  return (
    <div className="pager"><span>{total} records</span>
      <div><button disabled={page <= 1} onClick={() => onChange(page - 1)}>Prev</button>
        <b>{page} / {pages}</b>
        <button disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button></div></div>
  );
}
export function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}><div className="modal" onClick={(e) => e.stopPropagation()}>
      <h3>{title}</h3>{children}</div></div>
  );
}
export function FormModal({ title, fields, initial = {}, onSubmit, onClose }) {
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try { await onSubmit(Object.fromEntries(new FormData(e.target))); onClose(); } catch (x) { setErr(x.message); setBusy(false); }
  }
  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit}>
        {fields.map((f) => (
          <label key={f.name}>{f.label}
            {f.options ? (
              <select name={f.name} defaultValue={initial[f.name] || ''} required><option value="" disabled>Select…</option>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
            ) : <input name={f.name} type={f.type || 'text'} defaultValue={initial[f.name] ?? ''} required={!f.optional} />}
          </label>
        ))}
        {err && <p className="err">{err}</p>}
        <div className="row"><button type="button" className="ghost" onClick={onClose}>Cancel</button><button disabled={busy}>{busy ? 'Saving…' : 'Save'}</button></div>
      </form>
    </Modal>
  );
}
export const State = ({ loading, error, empty }) =>
  error ? <p className="err">{error}</p> : loading ? <p className="muted">Loading…</p> : empty ? <p className="muted">Nothing found.</p> : null;
