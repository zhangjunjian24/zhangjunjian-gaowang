/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
function Zhang_apiBase() {
  return (location.protocol === 'https:' ? 'https://' : 'http://') +
         location.hostname + ':8331/api';
}

function Zhang_showStatus(el, ok, msg) {
  el.textContent = msg || '';
  el.className = 'Zhang_status Zhang_statusShow ' + (ok ? 'Zhang_statusOk' : 'Zhang_statusErr');
}

async function Zhang_fetch(url, opts) {
  const fullUrl = url.startsWith('http') ? url : Zhang_apiBase() + url;
  console.log('[Zhang] fetch', fullUrl, opts || '');
  const res = await fetch(fullUrl, opts || {});
  const data = await res.json();
  console.log('[Zhang] response', data);
  return data;
}
