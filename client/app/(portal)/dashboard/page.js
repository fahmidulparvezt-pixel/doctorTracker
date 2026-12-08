'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Hero from '@/components/HeroIllustration';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0f3d2e', '#2f7a5c', '#111111', '#8fb8a3', '#555555', '#c9d8cf'];
const Chart = ({ title, children }) => (
  <div className="card"><h3>{title}</h3><div style={{ height: 280 }}><ResponsiveContainer>{children}</ResponsiveContainer></div></div>
);

export default function Dashboard() {
  const [d, setD] = useState(null); const [err, setErr] = useState('');
  useEffect(() => { api('/dashboard').then(setD).catch((e) => setErr(e.message)); }, []);
  if (err) return <p className="err">{err}</p>;
  if (!d) return <p className="muted">Loading…</p>;
  return (
    <>
      <h1>Dashboard</h1>
      <div className="hero">
        <div className="card art">
          <Hero />
          <h2>Welcome back, Admin</h2>
          <p className="muted">Your doctors and patients at a glance.</p>
        </div>
        <div className="side">
          <div className="card stat"><span>Total doctors</span><b>{d.doctors}</b></div>
          <div className="card stat"><span>Total patients</span><b>{d.patients}</b></div>
          <div className="card stat"><span>Avg patients / doctor</span><b>{d.doctors ? (d.patients / d.doctors).toFixed(1) : 0}</b></div>
        </div>
      </div>
      <div className="grid2">
        <Chart title="Patients per doctor (top 10)">
          <BarChart data={d.perDoctor}><CartesianGrid strokeDasharray="3 3" stroke="#d9d6cb" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#0f3d2e" radius={[6, 6, 0, 0]} /></BarChart>
        </Chart>
        <Chart title="New patients (last 30 days)">
          <AreaChart data={d.daily}><CartesianGrid strokeDasharray="3 3" stroke="#d9d6cb" /><XAxis dataKey="_id" /><YAxis allowDecimals={false} /><Tooltip /><Area dataKey="count" stroke="#0f3d2e" fill="#0f3d2e33" /></AreaChart>
        </Chart>
        <Chart title="Top conditions">
          <PieChart><Pie data={d.conditions} dataKey="count" nameKey="_id" label>{d.conditions.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart>
        </Chart>
      </div>
    </>
  );
}