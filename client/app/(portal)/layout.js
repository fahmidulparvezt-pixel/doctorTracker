'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
const nav = [['/dashboard', '📊 Dashboard'], ['/doctors', '👨‍⚕️ Doctors'], ['/patients', '🧑 Patients']];
export default function Portal({ children }) {
  const router = useRouter(), path = usePathname(); const [ok, setOk] = useState(false);
  useEffect(() => { localStorage.getItem('token') ? setOk(true) : router.replace('/login'); }, [router]);
  if (!ok) return null;
  return (
    <div className="shell">
      <aside><h2>🩺 Doctor Tracker</h2>
        <nav>{nav.map(([href, label]) => <Link key={href} href={href} className={path.startsWith(href) ? 'active' : ''}>{label}</Link>)}</nav>
        <button className="ghost" onClick={() => { localStorage.removeItem('token'); router.replace('/login'); }}>Logout</button></aside>
      <main>{children}</main>
    </div>
  );
}
