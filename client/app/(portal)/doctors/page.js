'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useList, useDebounce } from '@/lib/hooks';
import { FormModal, Pagination, State } from '@/components/ui';
const fields = [{ name: 'name', label: 'Name' }, { name: 'specialization', label: 'Specialization' }, { name: 'hospital', label: 'Hospital' }, { name: 'phone', label: 'Phone' }, { name: 'email', label: 'Email', type: 'email' }];
export default function Doctors() {
  const [f, setF] = useState({ q: '', specialization: '', from: '', to: '', page: 1 });
  const [add, setAdd] = useState(false); const [specs, setSpecs] = useState([]);
  const q = useDebounce(f.q); const list = useList('/doctors', { ...f, q });
  useEffect(() => { api('/doctors/specializations').then(setSpecs); }, [list.total]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value, page: 1 });
  const del = async (d) => { if (confirm(`Delete ${d.name} and all their patients?`)) { await api(`/doctors/${d._id}`, { method: 'DELETE' }); list.reload(); } };
  return (
    <>
      <h1>Doctors</h1>
      <div className="card">
        <div className="toolbar">
          <input placeholder="Search name, hospital, email…" value={f.q} onChange={set('q')} />
          <select value={f.specialization} onChange={set('specialization')}><option value="">All specializations</option>{specs.map((s) => <option key={s}>{s}</option>)}</select>
          <input type="date" value={f.from} onChange={set('from')} title="From" /><input type="date" value={f.to} onChange={set('to')} title="To" />
          <button onClick={() => setAdd(true)}>+ Add doctor</button>
        </div>
        <div className="scroll"><table>
          <thead><tr><th>Name</th><th>Specialization</th><th>Hospital</th><th>Phone</th><th>Email</th><th>Added</th><th /></tr></thead>
          <tbody>{list.items.map((d) => (
            <tr key={d._id}><td><Link href={`/doctors/${d._id}`}>{d.name}</Link></td><td><span className="tag">{d.specialization}</span></td><td>{d.hospital}</td><td>{d.phone}</td><td>{d.email}</td>
              <td>{new Date(d.createdAt).toLocaleDateString()}</td>
              <td className="actions"><Link className="btn ghost" href={`/doctors/${d._id}`}>Patients</Link><button className="danger" onClick={() => del(d)}>Delete</button></td></tr>))}</tbody>
        </table></div>
        <State loading={list.loading} error={list.error} empty={!list.items.length} />
        <Pagination page={list.page || f.page} pages={list.pages} total={list.total} onChange={(page) => setF({ ...f, page })} />
      </div>
      {add && <FormModal title="Add doctor" fields={fields} onSubmit={async (v) => { await api('/doctors', { method: 'POST', body: v }); list.reload(); }} onClose={() => setAdd(false)} />}
    </>
  );
}
