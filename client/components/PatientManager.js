'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useList, useDebounce } from '@/lib/hooks';
import { FormModal, Pagination, State } from './ui';

export default function PatientManager({ doctorId }) {
  const [f, setF] = useState({ q: '', condition: '', from: '', to: '', page: 1 });
  const [modal, setModal] = useState(null);
  const [conditions, setConditions] = useState([]); const [doctors, setDoctors] = useState([]);
  const q = useDebounce(f.q);
  const list = useList('/patients', { ...f, q, doctor: doctorId });
  useEffect(() => { api('/patients/conditions').then(setConditions); if (!doctorId) api('/doctors/options').then(setDoctors); }, [doctorId, list.total]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value, page: 1 });
  const fields = [
    { name: 'name', label: 'Name' }, { name: 'age', label: 'Age', type: 'number' }, { name: 'condition', label: 'Condition' },
    { name: 'phone', label: 'Phone', optional: true },
    ...(doctorId ? [] : [{ name: 'doctor', label: 'Doctor', options: doctors.map((d) => ({ value: d._id, label: `${d.name} (${d.specialization})` })) }]),
  ];
  const save = (id) => async (v) => { await api(id ? `/patients/${id}` : '/patients', { method: id ? 'PUT' : 'POST', body: { ...v, doctor: doctorId || v.doctor } }); list.reload(); };
  const del = async (p) => { if (confirm(`Delete ${p.name}?`)) { await api(`/patients/${p._id}`, { method: 'DELETE' }); list.reload(); } };
  return (
    <div className="card">
      <div className="toolbar">
        <input placeholder="Search patient…" value={f.q} onChange={set('q')} />
        <select value={f.condition} onChange={set('condition')}><option value="">All conditions</option>{conditions.map((c) => <option key={c}>{c}</option>)}</select>
        <input type="date" value={f.from} onChange={set('from')} title="From" /><input type="date" value={f.to} onChange={set('to')} title="To" />
        <button onClick={() => setModal({})}>+ Add patient</button>
      </div>
      <div className="scroll"><table>
        <thead><tr><th>Name</th><th>Age</th><th>Condition</th>{!doctorId && <th>Doctor</th>}<th>Added</th><th /></tr></thead>
        <tbody>{list.items.map((p) => (
          <tr key={p._id}><td>{p.name}</td><td>{p.age}</td><td><span className="tag">{p.condition}</span></td>
            {!doctorId && <td>{p.doctor?.name}</td>}<td>{new Date(p.createdAt).toLocaleDateString()}</td>
            <td className="actions"><button className="ghost" onClick={() => setModal({ ...p, doctor: p.doctor?._id })}>Edit</button><button className="danger" onClick={() => del(p)}>Delete</button></td></tr>))}</tbody>
      </table></div>
      <State loading={list.loading} error={list.error} empty={!list.items.length} />
      <Pagination page={list.page || f.page} pages={list.pages} total={list.total} onChange={(page) => setF({ ...f, page })} />
      {modal && <FormModal title={modal._id ? 'Edit patient' : 'Add patient'} fields={fields} initial={modal} onSubmit={save(modal._id)} onClose={() => setModal(null)} />}
    </div>
  );
}
