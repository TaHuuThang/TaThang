/* Trò chơi và phòng thí nghiệm AI: chỉ tải khi mở Thang Arena hoặc My Workspace */
window.TRO_CHOI = (() => {
let daArena = false, daAI = false;
return (kg, K) => { if (kg === 'dau-truong' && !daArena) { daArena = true; arena(K) } if (kg === 'xuong' && !daAI) { daAI = true; ai(K) } };

function arena({ $, $$, E, kho, it, toast, thuong, mau, chonNut }) {
/* Sút phạt: y = ax² + bx, đỉnh (h; k) */
$('hr').innerHTML = [288,314,340].map((x,i) => `<g transform="translate(${x} 296)" fill="${i % 2 ? '#5B7FAE' : '#7C9AC2'}"><circle cx="12" cy="9" r="8.500"/><path d="M0 24q12-8 24 0v36H0zM3 62h18l-1 40h-6l-2-28-2 28H4z"/></g>`).join('');
const px = x => 80 + 58 * x, py = y => 400 - 58 * y, so = (n, d = 2) => String(+n.toFixed(d)).replace('.', ',').replace('-', '−');
let hh = 5, kk = 5, raf = 0, ban = 0, luot = 0, day = [];
const cao = x => -kk / hh ** 2 * x * x + 2 * kk / hh * x;
function ketQua() {
  if (cao(3.6) < 1.95 || cao(4.9) < 1.95) return { x: 3.5, t: 'Trúng hàng rào rồi. Nâng đỉnh cao lên nhé.' };
  if (2 * hh <= 9) return { x: 2 * hh, t: 'Bóng rơi trước khung thành. Đẩy đỉnh ra xa hơn.' };
  if (cao(9) > 2.4) return { x: Math.min(10.7, 2 * hh), t: `Vọt xà! Tại x = 9, bóng cao ${so(cao(9))} m, xà chỉ 2,44 m.` };
  return { x: 9.5, vao: true, t: `Vào! Tại x = 9, bóng cao ${so(cao(9))} m, dưới xà 2,44 m.` };
}
const datBong = x => $('bong').setAttribute('transform', `translate(${px(x)} ${Math.min(384, py(cao(x)))}) rotate(${x * 70})`);
function veSut() {
  const x1 = ketQua().x, b = 2 * kk / hh, a = -kk / hh ** 2, d = `M80 400Q${px(x1 / 2)} ${py(b * x1 / 2)} ${px(x1)} ${py(cao(x1))}`;
  $('cong').setAttribute('d', d); $('vung').setAttribute('d', d + 'V400Z'); $('giong').setAttribute('d', `M80 ${py(kk)}H${px(hh)}V400`); $('dinh').setAttribute('transform', `translate(${px(hh)} ${py(kk)})`);
  $('th').setAttribute('x', px(hh)); $('th').textContent = so(hh); $('tk').setAttribute('y', py(kk) + 7); $('tk').textContent = so(kk);
  const tron = [a, b].every(n => Math.abs(n * 100 - Math.round(n * 100)) < 1e-6);
  $('pt').textContent = `y ${tron ? '=' : '≈'} ${so(a)}x² + ${so(b) === '1' ? '' : so(b)}x`; $('pt').setAttribute('x', Math.min(540, Math.max(230, px(hh)))); $('pt').setAttribute('y', py(kk) - 28);
  $('oh').textContent = so(hh) + ' m'; $('ok').textContent = so(kk) + ' m'; $('inh').value = hh; $('ink').value = kk;
}
function doiDinh(h, k) { cancelAnimationFrame(raf); hh = Math.min(7, Math.max(2.5, Math.round(h * 2) / 2)); kk = Math.min(5.5, Math.max(1.5, Math.round(k * 2) / 2)); veSut(); datBong(0) }
function sut() {
  cancelAnimationFrame(raf); const q = ketQua(), t0 = performance.now(), dai = 1100 * q.x / 9 + 150;
  const xong = () => { datBong(q.x); luot++; if (q.vao) { ban++; const m = hh + ';' + kk; if (!day.includes(m)) day.push(m); thuong('ban-thang'); if (day.length >= 3) setTimeout(() => thuong('hat-trick'), 1400) } else day = []; $('kq').textContent = q.t; $('ts').textContent = `${ban} bàn sau ${luot} cú sút` };
  if (it.matches) return xong(); $('kq').textContent = 'Bóng đang bay…';
  const buoc = t => { const p = Math.min(1, Math.max(0, (t - t0) / dai)); datBong(q.x * p); if (p < 1) raf = requestAnimationFrame(buoc); else xong() }; raf = requestAnimationFrame(buoc);
}
$('inh').oninput = e => doiDinh(+e.target.value, kk); $('ink').oninput = e => doiDinh(hh, +e.target.value); $('sut').onclick = sut;
const dinh = $('dinh'); let keo = false;
dinh.onpointerdown = e => { keo = true; dinh.setPointerCapture(e.pointerId); e.preventDefault() };
dinh.onpointermove = e => { if (!keo) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($('san').getScreenCTM().inverse()); doiDinh((p.x - 80) / 58, (400 - p.y) / 58) };
dinh.onpointerup = dinh.onpointercancel = () => { keo = false }; veSut(); datBong(0);

/* 60 giây tính nhanh */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), am = n => n < 0 ? `(−${-n})` : n, V = n => String(n).replace('-', '−');
const DE = {
 6: () => { const a = R(-15, 15), b = R(-15, 15) || 7, t = R(0, 2); if (t === 0) return [`${V(a)} + ${am(b)}`, a + b, [a - b, b - a]]; if (t === 1) return [`${V(a)} − ${am(b)}`, a - b, [a + b, b - a]]; const c = R(-9, 9) || 4, d = R(2, 9); return [`${V(c)} · ${d}`, c * d, [-c * d, c * d + d]] },
 7: () => { const t = R(0, 2); if (t === 0) { const b = R(2, 5), n = b < 4 ? R(2, 4) : 2; return [`${b}<sup>${n}</sup>`, b ** n, [b * n, b ** n + b]] } if (t === 1) { const a = R(-9, -2); return [`(${V(a)})<sup>2</sup>`, a * a, [-a * a, 2 * a]] } const k = R(2, 9), a = R(2, 9), b = R(2, 5); return [`x : ${a} = ${b * k} : ${k}. x = ?`, a * b, [a * k, a + b]] },
 8: () => { const t = R(0, 2), n = [10,20,30,40,50][R(0,4)], d = R(1, 3); if (t === 0) return [`${n + d}<sup>2</sup>`, (n + d) ** 2, [n * n + d * d, (n + d) ** 2 - 2 * d]]; if (t === 1) return [`${n - d} · ${n + d}`, n * n - d * d, [n * n + d * d, n * n - 2 * d]]; const b = R(11, 45), a = b + R(1, 5); return [`${a}<sup>2</sup> − ${b}<sup>2</sup>`, a * a - b * b, [(a - b) ** 2, 2 * (a + b)]] },
 9: () => { const t = R(0, 2); if (t === 0) { const a = R(4, 20); return [`√${a * a}`, a, [a + 1, a - 2]] } if (t === 1) { const a = R(2, 6), b = R(2, 5); return [`√${a * a * b} · √${b}`, a * b, [a * a * b, a + b]] } const p = R(1, 9), q = R(1, 9); return [`x² − ${p + q}x + ${p * q} = 0. Tích hai nghiệm?`, p * q, [p + q, -(p + q)]] } };
let lop = kho.doc('tht-60lop') || 8, cu = null, T;
const o6 = $('t60'), ky = () => kho.doc('tht-60') || {};
function cho60() {
  o6.innerHTML = `<p>Chọn lớp rồi trả lời thật nhiều câu trong 60 giây. Đúng được 1 điểm, sai mất 3 giây.</p><div class="chon" role="group" aria-label="Chọn lớp">${[6,7,8,9].map(l => `<button type="button" data-l="${l}" aria-pressed="${l === lop}">Lớp ${l}</button>`).join('')}</div><p class="mo" id="ky60"></p><div style="margin-top:auto"><button type="button" class="nut" id="bd60" style="width:100%">Bắt đầu</button></div>`;
  const k = () => { $('ky60').textContent = ky()[lop] ? `Kỷ lục lớp ${lop} trên máy này: ${ky()[lop]} câu` : `Chưa có kỷ lục lớp ${lop}` }; k(); $$('.chon button', o6).forEach(b => b.onclick = () => { lop = +b.dataset.l; kho.ghi('tht-60lop', lop); chonNut(b.parentNode, b); k() }); $('bd60').onclick = bat60;
}
function bat60() {
  let diem = 0, sai = [], het = performance.now() + 6e4, khoa = false, q;
  o6.innerHTML = `<div class="thong"><span id="d60">0 câu đúng</span><span id="g60">60 giây</span></div><div class="vach"><i id="v60"></i></div><p class="de" id="de60" aria-live="polite"></p><div class="dap">${[0,1,2,3].map(() => '<button type="button"></button>').join('')}</div>`;
  const nut = $$('.dap button', o6), hoi = () => {
    do q = DE[lop](); while (q[0] === cu); cu = q[0]; const ds = new Set([q[1]]); q[2].forEach(x => { if (ds.size < 3) ds.add(x) }); while (ds.size < 4) ds.add(q[1] + (R(1, 6) * (Math.random() < .5 ? -1 : 1)));
    const m = [...ds].sort(() => Math.random() - .5); $('de60').innerHTML = q[0]; $('de60').style.fontSize = q[0].length > 24 ? 'clamp(22px,3vw,30px)' : ''; nut.forEach((b,i) => { b.className = ''; b.textContent = V(m[i]); b.onclick = () => dap(b, m[i]) }); khoa = false };
  const dap = (b, x) => { if (khoa) return; khoa = true; if (x === q[1]) { diem++; b.className = 'dung'; $('d60').textContent = `${diem} câu đúng` } else { b.className = 'sai'; nut.find(n => n.textContent === V(q[1])).className = 'dung'; sai.push(`${q[0].replace(' = ?', '')} = ${V(q[1])}`); het -= 3000 } setTimeout(() => { if ($('de60')) hoi() }, x === q[1] ? 180 : 900) };
  hoi(); nut[0].focus({ preventScroll: true }); clearInterval(T); T = setInterval(() => { const c = Math.max(0, het - performance.now()); if (!$('g60')) return clearInterval(T); $('g60').textContent = Math.ceil(c / 1000) + ' giây'; $('v60').style.transform = `scaleX(${c / 6e4})`; if (!c) { clearInterval(T); xong() } }, 100);
  const xong = () => { const k = ky(), moi = diem > (k[lop] || 0); if (moi) { k[lop] = diem; kho.ghi('tht-60', k) } if (diem >= 15) thuong('nhanh');
    o6.innerHTML = `<div class="kqua" role="status"><strong>${diem}</strong><p>${moi ? `Kỷ lục mới cho lớp ${lop}!` : `câu đúng, kỷ lục lớp ${lop} là ${k[lop] || 0}`}</p>${sai.length ? `<ul><li class="mo">Xem lại câu sai:</li>${sai.slice(0, 5).map(s => `<li>${/nghiệm\?/.test(s) ? s.replace('?', '') : s}</li>`).join('')}</ul>` : ''}</div><div class="goi"><button type="button" class="nut" id="lai60">Chơi lại</button><button type="button" class="nut v" id="doi60">Đổi lớp</button></div>`; $('lai60').onclick = bat60; $('doi60').onclick = cho60 };
}
cho60();

/* Săn tọa độ */
const ot = $('ttd');
function choTD() { const k = kho.doc('tht-td'); ot.innerHTML = `<p>Chạm vào đúng điểm có tọa độ cho trước, 10 điểm một lượt. Có thể dùng phím mũi tên rồi nhấn Enter.</p><p class="mo">${k ? `Kỷ lục trên máy này: ${k.d}/10 trong ${String(k.t).replace('.', ',')} giây` : 'Chưa có kỷ lục'}</p><div style="margin-top:auto"><button type="button" class="nut" id="bdtd" style="width:100%">Bắt đầu</button></div>`; $('bdtd').onclick = batTD }
function batTD() {
  let n = 0, d = 0, q, tro = [0, 0], hien = null, phim = false, khoa = false; const t0 = performance.now();
  ot.innerHTML = `<div class="thong"><span id="n-td"></span><span id="d-td">0 trúng</span></div><p class="de" id="de-td" style="padding:0" aria-live="polite"></p><canvas id="td-c" width="660" height="660" tabindex="0" role="application" aria-label="Mặt phẳng tọa độ từ âm 5 đến 5. Phím mũi tên để di chuyển, Enter để chọn."></canvas>`;
  const c = $('td-c'), x = c.getContext('2d'), P = (a, b) => [330 + a * 60, 330 - b * 60];
  const ve = () => { x.clearRect(0, 0, 660, 660); x.lineWidth = 1.5; x.strokeStyle = mau('--vien'); x.beginPath(); for (let i = -5; i <= 5; i++) { x.moveTo(330 + i * 60, 0); x.lineTo(330 + i * 60, 660); x.moveTo(0, 330 + i * 60); x.lineTo(660, 330 + i * 60) } x.stroke(); x.strokeStyle = x.fillStyle = mau('--dam'); x.lineWidth = 3; x.beginPath(); x.moveTo(0, 330); x.lineTo(655, 330); x.moveTo(330, 660); x.lineTo(330, 5); x.moveTo(641, 321); x.lineTo(656, 330); x.lineTo(641, 339); x.moveTo(321, 19); x.lineTo(330, 4); x.lineTo(339, 19); x.stroke(); x.font = '600 24px BVP,sans-serif'; x.fillText('x', 634, 366); x.fillText('y', 300, 24); x.fillText('O', 302, 360); x.fillText('1', 384, 360); x.fillText('1', 306, 278);
    const cham = (p, m, r) => { x.fillStyle = m; x.beginPath(); x.arc(...P(...p), r, 0, 7); x.fill() }; if (phim) { x.strokeStyle = mau('--s'); x.lineWidth = 4; x.beginPath(); x.arc(...P(...tro), 16, 0, 7); x.stroke() } if (hien) { if (!hien.ok) cham(hien.p, '#E0455E', 13); cham(q, '#2DBE86', 13) } };
  const hoi = () => { let m; do m = [R(-5, 5), R(-5, 5)]; while (q && m[0] === q[0] && m[1] === q[1]); q = m; hien = null; khoa = false; $('n-td').textContent = `Điểm ${n + 1}/10`; $('de-td').textContent = `${'ABCDEGHIKM'[n]}(${V(q[0])}; ${V(q[1])})`; ve() };
  const chon = p => { if (khoa) return; khoa = true; const ok = p[0] === q[0] && p[1] === q[1]; if (ok) d++; hien = { p, ok }; $('d-td').textContent = `${d} trúng`; ve(); n++; setTimeout(() => { if (!$('td-c')) return; n < 10 ? hoi() : xong() }, ok ? 320 : 1100) };
  c.onclick = e => { const r = c.getBoundingClientRect(), k = 660 / r.width; phim = false; chon([(e.clientX - r.left) * k, (e.clientY - r.top) * k].map((v,i) => Math.max(-5, Math.min(5, Math.round((v - 330) / 60) * (i ? -1 : 1) || 0)))) };
  c.onkeydown = e => { const m = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,1], ArrowDown: [0,-1] }[e.key]; if (m) { e.preventDefault(); phim = true; tro = tro.map((v,i) => Math.max(-5, Math.min(5, v + m[i]))); ve() } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chon(tro) } };
  const xong = () => { const t = +((performance.now() - t0) / 1000).toFixed(1), k = kho.doc('tht-td'), moi = !k || d > k.d || d === k.d && t < k.t; if (moi) kho.ghi('tht-td', { d, t }); if (d === 10) thuong('toa-do'); ot.innerHTML = `<div class="kqua" role="status"><strong>${d}/10</strong><p>trong ${String(t).replace('.', ',')} giây${moi ? '. Kỷ lục mới!' : ''}</p><p class="mo" style="margin-top:14px">${d < 10 ? 'Nhớ nhé: số đứng trước là hoành độ, đi ngang; số đứng sau là tung độ, đi dọc.' : 'Trúng hết, không trượt điểm nào.'}</p></div><button type="button" class="nut" id="laitd">Chơi lại</button>`; $('laitd').onclick = batTD };
  addEventListener('doimau', () => { if (c.isConnected) ve() }); hoi();
}
choTD();
}

/* Máy học: hồi quy logistic hai biến, huấn luyện bằng hạ dốc ngay trong trình duyệt */
function ai({ $, $$, it, thuong, mau, chonNut }) {
const c = $('ai-c'), x = c.getContext('2d'), W = 640, U = 58; let ds = [], l = 1, w = [0, 1, 0], raf = 0, buoc = 0, tro = null;
const px = a => W/2 + a * U, py = b => W/2 - b * U, so = n => String(+n.toFixed(2)).replace('.', ',').replace('-', '−');
const dung = () => ds.filter(p => (w[0] * p.x + w[1] * p.y + w[2] > 0) === !!p.l).length;
function ve() {
  x.clearRect(0, 0, W, W); const V = mau('--s'), B = '#EDBB00', G = '#4B9BFF', co = buoc > 0;
  if (co) { const n = Math.hypot(w[0], w[1]) || 1, a = w[0]/n, b = w[1]/n, k = w[2]/n, X = -k * a, Y = -k * b, q = (s, m) => { x.fillStyle = m; x.globalAlpha = .13; x.beginPath(); [[-99,0],[99,0],[99,99*s],[-99,99*s]].forEach(([t,u]) => x.lineTo(px(X - b * t + a * u), py(Y + a * t + b * u))); x.fill(); x.globalAlpha = 1 }; q(1, B); q(-1, G) }
  x.strokeStyle = mau('--vien'); x.lineWidth = 1.5; x.beginPath(); for (let i = -5; i <= 5; i++) { x.moveTo(px(i), 0); x.lineTo(px(i), W); x.moveTo(0, py(i)); x.lineTo(W, py(i)) } x.stroke(); x.strokeStyle = mau('--mo'); x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, W/2); x.lineTo(W, W/2); x.moveTo(W/2, 0); x.lineTo(W/2, W); x.stroke();
  if (co) { const n = Math.hypot(w[0], w[1]) || 1, a = w[0]/n, b = w[1]/n, k = w[2]/n; x.strokeStyle = mau('--dam'); x.lineWidth = 5; x.beginPath(); x.moveTo(px(-k*a - b*20), py(-k*b + a*20)); x.lineTo(px(-k*a + b*20), py(-k*b - a*20)); x.stroke() }
  ds.forEach(p => { x.fillStyle = p.l ? B : G; x.beginPath(); if (p.l) x.arc(px(p.x), py(p.y), 11, 0, 7); else x.rect(px(p.x) - 10, py(p.y) - 10, 20, 20); x.fill(); if (co && (w[0]*p.x + w[1]*p.y + w[2] > 0) !== !!p.l) { x.strokeStyle = '#FF5C6C'; x.lineWidth = 4; x.beginPath(); x.arc(px(p.x), py(p.y), 18, 0, 7); x.stroke() } });
  if (tro) { x.strokeStyle = V; x.lineWidth = 3; x.strokeRect(px(tro[0]) - 14, py(tro[1]) - 14, 28, 28) }
  if (co) $('ai-pt').textContent = Math.abs(w[1]) < .02 * Math.abs(w[0]) ? `x = ${so(-w[2]/w[0])}` : (() => { const a = -w[0]/w[1], b = -w[2]/w[1]; return `y = ${so(a)}x ${b < 0 ? '−' : '+'} ${so(Math.abs(b))}` })();
}
const noi = t => { $('ai-tt').textContent = t }, tinh = () => { const v = ds.filter(p => p.l).length; noi(ds.length ? `${v} điểm vàng, ${ds.length - v} điểm xanh.` : 'Chưa có điểm nào.') };
const dungLai = () => { cancelAnimationFrame(raf); raf = 0; $('ai-hoc').textContent = 'Cho máy học' };
const them = (a, b) => { dungLai(); ds.push({ x: a, y: b, l }); buoc = 0; $('ai-pt').textContent = 'y = ?'; tinh(); ve() };
c.onclick = e => { const r = c.getBoundingClientRect(), k = W / r.width; tro = null; them(((e.clientX - r.left) * k - W/2) / U, (W/2 - (e.clientY - r.top) * k) / U) };
c.onkeydown = e => { const m = { ArrowLeft: [-.5,0], ArrowRight: [.5,0], ArrowUp: [0,.5], ArrowDown: [0,-.5] }[e.key]; if (m) { e.preventDefault(); tro ||= [0,0]; tro = tro.map((v,i) => Math.max(-5, Math.min(5, v + m[i]))); ve() } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tro ||= [0,0]; them(...tro) } };
$$('#ai-mau button').forEach(b => b.onclick = () => { l = +b.dataset.l; chonNut($('ai-mau'), b) });
$('ai-xoa').onclick = () => { dungLai(); ds = []; buoc = 0; $('ai-pt').textContent = 'y = ?'; tinh(); ve() };
$('ai-mau2').onclick = () => { dungLai(); ds = []; buoc = 0; const g = Math.random() * 6.28, a = Math.cos(g), b = Math.sin(g), k = Math.random() * 3 - 1.5; while (ds.length < 24) { const p = { x: Math.random() * 9.4 - 4.7, y: Math.random() * 9.4 - 4.7 }, d = a * p.x + b * p.y + k; if (Math.abs(d) > .55 && ds.filter(q => q.l === +(d > 0)).length < 13) { p.l = +(d > 0); ds.push(p) } } $('ai-pt').textContent = 'y = ?'; tinh(); ve() };
$('ai-hoc').onclick = () => {
  if (raf) { dungLai(); return noi(`Tạm dừng ở bước ${buoc}. Đúng ${dung()}/${ds.length} điểm.`) }
  if (new Set(ds.map(p => p.l)).size < 2) return noi('Cần ít nhất một điểm vàng và một điểm xanh.');
  if (!buoc) w = [Math.random() - .5, Math.random() - .5, 0]; const dau = buoc; $('ai-hoc').textContent = 'Dừng';
  const N = ds.length, luyen = () => { for (let i = 0; i < 6; i++) { const g = [0,0,0]; ds.forEach(p => { const e = 1 / (1 + Math.exp(-(w[0]*p.x + w[1]*p.y + w[2]))) - p.l; g[0] += e*p.x; g[1] += e*p.y; g[2] += e }); w = w.map((v,j) => v - .25 * g[j] / N); buoc++ }
    const d = dung(), het = d === N && buoc - dau > 90; if (!het && buoc - dau < 3000) { noi(`Bước ${buoc}: đúng ${d}/${N} điểm.`); return true }
    dungLai(); noi(het ? `Xong sau ${buoc} bước: đúng cả ${N} điểm.` : `Đúng ${d}/${N} điểm. Có lẽ không đường thẳng nào chia hết được, vì hai màu nằm xen kẽ nhau.`); if (het && N >= 6) thuong('may-hoc') };
  if (it.matches) { while (luyen()); return ve() }
  const khung = () => { const tiep = luyen(); ve(); if (tiep) raf = requestAnimationFrame(khung) }; raf = requestAnimationFrame(khung);
};
addEventListener('doimau', ve); $('ai-mau2').onclick();
}
})();
