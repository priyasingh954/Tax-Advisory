const BASE = process.env.REACT_APP_API_URL || '/api';

export async function fetchContent() {
  const res = await fetch(`${BASE}/content`);
  return res.json();
}

export async function fetchServices() {
  const res = await fetch(`${BASE}/services`);
  return res.json();
}

export async function submitEnquiry(data) {
  const res = await fetch(`${BASE}/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function adminLogin(username, password) {
  const res = await fetch(`${BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return res.json();
}

export async function updateContent(data, token) {
  const res = await fetch(`${BASE}/content`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-auth': token
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateServices(data, token) {
  const res = await fetch(`${BASE}/services`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-auth': token
    },
    body: JSON.stringify(data)
  });
  return res.json();
}
