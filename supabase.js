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

async function sbUpdateRequest(id, patch) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/requests?id=eq.${id}`, {
    method: 'PATCH',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(patch)
  });
  if (!res.ok) throw new Error('فشل تحديث الطلب: ' + (await res.text()));
  return res.json();
}

async function sbGetRequest(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/requests?id=eq.${id}&select=*`, {
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`
    }
  });
  if (!res.ok) throw new Error('فشل جلب الطلب');
  const arr = await res.json();
  return arr[0] || null;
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

async function sbHeartbeat(sessionId) {
  await fetch(`${SUPABASE_URL}/rest/v1/visitor_sessions?on_conflict=session_id`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates'
    },
    body: JSON.stringify({ session_id: sessionId, last_seen: new Date().toISOString() })
  });
}

async function sbCountActiveVisitors(seconds = 15) {
  const cutoff = new Date(Date.now() - seconds * 1000).toISOString();
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/visitor_sessions?last_seen=gte.${cutoff}&select=session_id`,
    {
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Prefer': 'count=exact'
      }
    }
  );
  const range = res.headers.get('content-range') || '0-0/0';
  return parseInt(range.split('/')[1]) || 0;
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
