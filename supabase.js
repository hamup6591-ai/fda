// Supabase client configuration
const SUPABASE_URL = 'https://oddxdiutcwhqtcjsjdyb.supabase.co';
const SUPABASE_KEY = 'sb_publishable_QUtIomtHM-GnfUyVJ4YuBw_eTspndlQ';

async function sbInsertRequest(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/requests`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('فشل حفظ الطلب: ' + (await res.text()));
  return res.json();
}

async function sbFetchRequests() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/requests?select=*&order=created_at.desc`, {
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`
    }
  });
  if (!res.ok) throw new Error('فشل جلب الطلبات');
  return res.json();
}

async function sbDeleteRequest(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/requests?id=eq.${id}`, {
    method: 'DELETE',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`
    }
  });
  if (!res.ok) throw new Error('فشل حذف الطلب');
}
