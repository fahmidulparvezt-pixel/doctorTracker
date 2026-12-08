const BASE = process.env.NEXT_PUBLIC_API_URL;
export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(BASE + path, {
    method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  if (res.status === 401 && !path.startsWith('/auth')) { localStorage.removeItem('token'); location.href = '/login'; throw new Error('Session expired'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.errors?.join(', ') || data.message || 'Request failed');
  return data;
}
