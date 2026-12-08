'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import PatientManager from '@/components/PatientManager';
export default function DoctorDetail() {
  const { id } = useParams(); const [d, setD] = useState(null); const [err, setErr] = useState('');
  useEffect(() => { api(`/doctors/${id}`).then(setD).catch((e) => setErr(e.message)); }, [id]);
  if (err) return <p className="err">{err}</p>;
  if (!d) return <p className="muted">Loading…</p>;
  return (
    <>
      <Link href="/doctors" className="muted">← Doctors</Link>
      <h1>{d.name}</h1>
      <p className="muted">{d.specialization} · {d.hospital} · {d.phone} · {d.email}</p>
      <h3>Patients</h3><PatientManager doctorId={id} />
    </>
  );
}
