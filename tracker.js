// Visitor heartbeat — pings every 5s while the tab is open/visible
(function() {
  if (location.pathname.endsWith('admin.html')) return; // don't count admin
  let sid = sessionStorage.getItem('visitor_sid');
  if (!sid) {
    sid = 'v_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem('visitor_sid', sid);
  }
  function ping() {
    if (document.visibilityState === 'visible' && typeof sbHeartbeat === 'function') {
      sbHeartbeat(sid).catch(() => {});
    }
  }
  ping();
  setInterval(ping, 5000);
  document.addEventListener('visibilitychange', ping);
})();
