import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'https://demo.offistable.com';

export async function fetchAPI(path) {
  const url = `${API_BASE}${path}`;
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error('API fetch error', err?.response?.data || err.message);
    return null;
  }
}
