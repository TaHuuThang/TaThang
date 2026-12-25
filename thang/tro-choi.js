/* Trò chơi, máy vẽ đồ thị và phòng thí nghiệm AI: chỉ tải khi mở không gian cần tới */
window.TRO_CHOI = (() => {
const da = {}, MO = { 'dau-truong': K => { arena(K); canPT(K); tamGiac(K) }, xuong: ai, 'thang-sensei': veDoThi, 'bong-da': doVui };
return (kg, K) => { if (!da[kg]) { da[kg] = true; MO[kg](K) } };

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

/* ───── Máy vẽ đồ thị ───── */
function dichHam(s) {
  s = s.toLowerCase().replace(/^\s*y\s*=/, '').replace(/−/g, '-').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d),(\d)/g, '$1.$2').replace(/√/g, 'sqrt').replace(/\s+/g, '');
  const T = s.match(/\d+(?:\.\d+)?|sqrt|abs|sin|cos|pi|x|[-+*/^()|]/g) || []; if (!s || T.join('') !== s) throw 'Có ký hiệu mình chưa đọc được. Dùng x, số, + − * / ^ ( ) |x| √.';
  if (/\|[\d.]+\|x\|/.test(s)) throw 'Viết 2*|x| để máy hiểu đúng dấu giá trị tuyệt đối.';
  let i = 0, trongTri = 0; const F = { sqrt: Math.sqrt, abs: Math.abs, sin: Math.sin, cos: Math.cos }, an = t => { if (T[i++] !== t) throw `Thiếu dấu ${t}` };
  const tong = () => { let a = tich(); while (T[i] === '+' || T[i] === '-') { const p = T[i++], l = a, r = tich(); a = p === '+' ? x => l(x) + r(x) : x => l(x) - r(x) } return a };
  const moDau = t => t && (/^[\d.]+$|^(x|pi|sqrt|abs|sin|cos|\()$/.test(t) || t === '|' && !trongTri);
  const tich = () => { let a = dau(); for (;;) { const t = T[i]; if (t === '*' || t === '/') { i++; const l = a, r = dau(); a = t === '*' ? x => l(x) * r(x) : x => l(x) / r(x) } else if (moDau(t)) { const l = a, r = mu(); a = x => l(x) * r(x) } else return a } };
  const dau = () => { if (T[i] === '-') { i++; const a = dau(); return x => -a(x) } if (T[i] === '+') { i++; return dau() } return mu() };
  const mu = () => { const a = goc(); if (T[i] === '^') { i++; const b = T[i] === '-' ? dau() : mu(); return x => a(x) ** b(x) } return a };
  const goc = () => { const t = T[i++]; if (t === undefined) throw 'Biểu thức chưa viết xong'; if (/^\d/.test(t)) { const n = +t; return () => n } if (t === 'x') return x => x; if (t === 'pi') return () => Math.PI;
    if (t === '(') { const g = trongTri; trongTri = 0; const a = tong(); trongTri = g; an(')'); return a } if (t === '|') { trongTri++; const a = tong(); trongTri--; an('|'); return x => Math.abs(a(x)) } if (F[t]) { const a = T[i] === '(' ? goc() : mu(); return x => F[t](a(x)) } throw `Chỗ dấu ${t} viết chưa đúng` };
  const f = tong(); if (i < T.length) throw `Chỗ dấu ${T[i]} viết chưa đúng`; return f;
}
function veDoThi({ $, $$, E, kho, toast, thuong, mau }) {
const c = $('dt-c'), x = c.getContext('2d'), MAU = ['#E2476B','#2E8BFF','#1FA971'], so = n => String(+(Math.abs(n) < 5e-7 ? 0 : n).toFixed(2)).replace('.', ',').replace('-', '−');
let H = (kho.doc('tht-dt') || ['x^2 - 4x + 3', '2x - 5']).slice(0, 3), ham = [], cx = 1.5, cy = 1, u = 48, W = 0, Hh = 0, d = 1, ro = null, diem = [];
const px = a => W/2 + (a - cx) * u, py = b => Hh/2 - (b - cy) * u, vx = p => cx + (p - W/2) / u;
const nghiem = (f, a, b) => { const r = [], n = 900, s = (b - a) / n; let l = a, fl = f(a);
  for (let i = 1; i <= n + 1; i++) { const m = a + s * i, fm = f(m);
    if (Math.abs(fl) < 1e-12) r.push(l);
    else if (fl * fm < 0 && Math.abs(fm) >= 1e-12) { let p = l, q = m, fp = fl; for (let k = 0; k < 50; k++) { const g = (p + q) / 2, fg = f(g); if (fp * fg <= 0) q = g; else { p = g; fp = fg } } if (Math.abs(f(p)) < 1e-6 * (1 + Math.min(Math.abs(fl), Math.abs(fm)))) r.push((p + q) / 2) }
    else if (isFinite(fl) !== isFinite(fm)) { let p = isFinite(fl) ? l : m, q = isFinite(fl) ? m : l; for (let k = 0; k < 60; k++) { const g = (p + q) / 2; if (isFinite(f(g))) p = g; else q = g } if (Math.abs(f(p)) < 1e-5) r.push(p) }
    l = m; fl = fm }
  for (let i = 1; i < n; i++) { const m = a + s * i, g = z => Math.abs(f(z)); if (g(m) <= g(m - s) * (1 + 1e-9) && g(m) <= g(m + s) * (1 + 1e-9) && f(m - s) * f(m + s) > 0) { let p = m - s, q = m + s; for (let k = 0; k < 60; k++) { const v = p + (q - p) / 3, w = q - (q - p) / 3; if (g(v) < g(w)) q = w; else p = v } if (g(p) < 1e-7) r.push(p) } }
  r.sort((p, q) => p - q); return r.filter((v, i) => !i || v - r[i-1] > 1e-3) };
function ve() {
  const r = c.getBoundingClientRect(); if (!r.width) return; d = Math.min(2, devicePixelRatio || 1); W = r.width; Hh = r.height; if (c.width !== Math.round(W * d)) { c.width = Math.round(W * d); c.height = Math.round(Hh * d) } x.setTransform(d, 0, 0, d, 0, 0);
  x.fillStyle = mau('--nen'); x.fillRect(0, 0, W, Hh); const b0 = 56 / u, m10 = 10 ** Math.floor(Math.log10(b0)), b = [1, 2, 5, 10].map(k => k * m10).find(k => k >= b0), vien = mau('--vien'), dam = mau('--dam'), mo = mau('--mo');
  x.font = '600 13px BVP,sans-serif'; x.lineWidth = 1; x.strokeStyle = vien; const x0 = Math.min(Math.max(px(0), 0), W), y0 = Math.min(Math.max(py(0), 0), Hh);
  for (let i = Math.ceil(vx(0) / b); i * b <= vx(W); i++) { const p = Math.round(px(i * b)) + .5; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, Hh); x.stroke(); if (i) { x.fillStyle = mo; x.textAlign = 'center'; x.fillText(so(i * b), p, Math.min(Hh - 6, Math.max(16, y0 + 18))) } }
  const yb = cy - Hh/2/u; for (let i = Math.ceil(yb / b); i * b <= cy + Hh/2/u; i++) { const p = Math.round(py(i * b)) + .5; x.beginPath(); x.moveTo(0, p); x.lineTo(W, p); x.stroke(); if (i) { x.fillStyle = mo; x.textAlign = x0 > 40 ? 'right' : 'left'; x.fillText(so(i * b), x0 > 40 ? Math.min(W - 6, x0 - 8) : Math.max(6, x0 + 8), p + 4) } }
  x.strokeStyle = x.fillStyle = dam; x.lineWidth = 2; x.beginPath(); x.moveTo(px(0), Hh); x.lineTo(px(0), 0); x.moveTo(0, py(0)); x.lineTo(W, py(0)); x.stroke(); x.textAlign = 'left'; x.fillText('y', px(0) + 10, 16); x.fillText('x', W - 16, py(0) - 10); x.fillText('O', px(0) + 6, py(0) + 18);
  ham.forEach((f, i) => { if (!f) return; x.strokeStyle = MAU[i]; x.lineWidth = 3.5; x.lineJoin = 'round'; x.beginPath(); let co = false, tr = 0; for (let p = -1; p <= W + 1; p += .5) { const v = py(f(vx(p))); if (!isFinite(v) || Math.abs(v) > 1e5 || co && Math.abs(v - tr) > Hh * 1.5) { co = false; tr = v; continue } co ? x.lineTo(p, v) : x.moveTo(p, v); co = true; tr = v } x.stroke() });
  diem.forEach(q => { x.beginPath(); x.arc(px(q[0]), py(q[1]), 5.5, 0, 7); x.fillStyle = mau('--nen'); x.fill(); x.lineWidth = 3; x.strokeStyle = dam; x.stroke() });
  if (ro !== null) { x.setLineDash([4, 5]); x.lineWidth = 1.5; x.strokeStyle = mo; x.beginPath(); x.moveTo(px(ro), 0); x.lineTo(px(ro), Hh); x.stroke(); x.setLineDash([]); ham.forEach((f, i) => { if (!f || !isFinite(f(ro))) return; const v = f(ro), t = `(${so(ro)}; ${so(v)})`; x.beginPath(); x.arc(px(ro), py(v), 6, 0, 7); x.fillStyle = MAU[i]; x.fill(); const w = x.measureText(t).width + 14, p = px(ro) + w + 16 > W ? px(ro) - w - 10 : px(ro) + 10, q = Math.max(4, py(v) - 32); x.fillStyle = MAU[i]; x.fillRect(p, q, w, 24); x.fillStyle = i === 1 ? '#060913' : '#060913'; x.textAlign = 'left'; x.fillText(t, p + 7, q + 17) }) }
}
function tinh() {
  const k = c.getBoundingClientRect(); if (!k.width) return; W = k.width; Hh = k.height; const a = vx(0), b = vx(W); diem = []; const D = []; ham.forEach((f, i) => { if (!f) return; const n = nghiem(f, a, b).slice(0, 8), o = f(0); n.forEach(v => diem.push([v, 0])); if (isFinite(o)) diem.push([0, o]);
    D.push(`<li><b style="color:var(--dam)">Hàm ${i + 1}</b><br>${n.length ? `cắt Ox tại x ${n.length > 1 ? '∈ {' + n.map(so).join('; ') + '}' : '= ' + so(n[0])}` : 'không cắt Ox trong khung nhìn'}${isFinite(o) ? `, cắt Oy tại y = ${so(o)}` : ''}</li>`) });
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (ham[i] && ham[j]) { const n = nghiem(z => ham[i](z) - ham[j](z), a, b).slice(0, 8); n.forEach(v => diem.push([v, ham[i](v)])); D.push(`<li><b style="color:var(--dam)">Hàm ${i + 1} và ${j + 1}</b><br>${n.length ? 'gặp nhau tại ' + n.map(v => `(${so(v)}; ${so(ham[i](v))})`).join(', ') : 'không gặp nhau trong khung nhìn'}</li>`) }
  $('dt-kq').innerHTML = D.join(''); ve();
}
let hen; const lai = () => { ve(); clearTimeout(hen); hen = setTimeout(tinh, 160) };
function doc(i) { const o = $('dt-' + i), l = $('dt-l' + i); try { ham[i] = o.value.trim() ? dichHam(o.value) : null; l.textContent = ''; o.removeAttribute('aria-invalid') } catch (e) { ham[i] = null; l.textContent = typeof e === 'string' ? e : 'Chưa đọc được biểu thức'; o.setAttribute('aria-invalid', 'true') } }
$('dt-o').innerHTML = [0,1,2].map(i => `<div><div class="dt-h"><i style="background:${MAU[i]}"></i><label for="dt-${i}">y =</label><input type="text" id="dt-${i}" value="${E(H[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" aria-describedby="dt-l${i}" ${i === 2 ? 'placeholder="ví dụ: |x| − 2"' : ''}></div><p id="dt-l${i}" class="nho dt-l"></p></div>`).join('');
[0,1,2].forEach(i => { doc(i); $('dt-' + i).oninput = () => { doc(i); kho.ghi('tht-dt', [0,1,2].map(k => $('dt-' + k).value)); if (ham.some(Boolean)) thuong('ve-do-thi'); lai() } });
$$('#dt-mau button').forEach(b => b.onclick = () => { b.dataset.h.split(';').concat('', '').slice(0, 3).forEach((h, i) => { $('dt-' + i).value = h; doc(i) }); cx = 0; cy = 0; u = 48; kho.ghi('tht-dt', [0,1,2].map(k => $('dt-' + k).value)); thuong('ve-do-thi'); tinh() });
const zoom = (k, mx = W/2, my = Hh/2) => { const n = Math.min(600, Math.max(4, u * k)), a = vx(mx), b = cy + (Hh/2 - my) / u; u = n; cx = a - (mx - W/2) / u; cy = b - (Hh/2 - my) / u; lai() };
$('dt-to').onclick = () => zoom(1.4); $('dt-nho').onclick = () => zoom(1 / 1.4); $('dt-goc').onclick = () => { cx = cy = 0; u = 48; tinh() };
$('dt-anh').onclick = () => { ro = null; ve(); c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'do-thi.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Đã lưu ảnh đồ thị') }) };
const tay = new Map(); let kc = 0; const vt = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
c.onpointerdown = e => { tay.set(e.pointerId, vt(e)); try { c.setPointerCapture(e.pointerId) } catch {} kc = 0 };
c.onpointermove = e => { const p = vt(e), q = tay.get(e.pointerId); if (!q) { if (e.pointerType === 'mouse') { ro = vx(p[0]); ve() } return } if (tay.size === 1) { cx -= (p[0] - q[0]) / u; cy += (p[1] - q[1]) / u; ro = null; tay.set(e.pointerId, p); lai() } else { tay.set(e.pointerId, p); const [a, b] = [...tay.values()], k = Math.hypot(a[0] - b[0], a[1] - b[1]); if (kc) zoom(k / kc, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); kc = k } };
c.onpointerup = c.onpointercancel = e => { tay.delete(e.pointerId); kc = 0 }; c.onpointerleave = () => { ro = null; ve() };
c.addEventListener('click', e => { ro = vx(vt(e)[0]); ve() }); c.addEventListener('wheel', e => { if (!e.ctrlKey && !c.matches(':focus')) return; e.preventDefault(); zoom(Math.exp(-e.deltaY * .002), ...vt(e)) }, { passive: false });
c.onkeydown = e => { const m = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,1], ArrowDown: [0,-1] }[e.key]; if (m) { e.preventDefault(); cx += m[0] * 40 / u; cy += m[1] * 40 / u; lai() } else if (e.key === '+' || e.key === '=') zoom(1.25); else if (e.key === '-') zoom(.8) };
new ResizeObserver(() => { if (c.getBoundingClientRect().width) tinh() }).observe(c); addEventListener('doimau', ve); document.fonts?.ready.then(ve);
}

/* ───── Cân phương trình: ax + b = cx + d ───── */
function canPT({ $, $$, kho, it, toast, thuong }) {
const o = $('tcan'), R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), VE = (a, b) => `${a ? (a > 1 ? a : '') + 'x' : ''}${a && b ? ' + ' : ''}${b || !a ? b : ''}`;
let n = 0, tong = 0, buoc = 0, itNhat = 0, P, LS;
const TON = v => (v / 5 | 0) + v % 5, toiThieu = p => { const [a, b, c, d] = p, x = Math.min(a, c), k = Math.min(b, d); return x + TON(k) + (Math.max(a, c) - x > 1 ? 1 : 0) };
function cho() { const k = kho.doc('tht-can'); o.innerHTML = `<p>Giữ cân thăng bằng bằng cách làm cùng một việc ở cả hai bên, cho tới khi một bên chỉ còn đúng một hộp x. Mỗi lượt 5 phương trình.</p><p class="mo">${k ? `Kỷ lục trên máy này: thừa ${k.d} bước` : 'Càng ít bước càng tốt.'}</p><div style="margin-top:auto"><button type="button" class="nut" id="bdcan" style="width:100%">Bắt đầu</button></div>`; $('bdcan').onclick = () => { n = tong = itNhat = 0; de() } }
function de() { const x = R(1, 9), c = R(0, 1 + (n > 1)), a = c + R(n > 0 ? 2 : 1, 3 + (n > 2)), b = R(1, 6 + n), d = (a - c) * x + b; P = Math.random() < .5 ? [a, b, c, d] : [c, d, a, b]; LS = [[P, '']]; itNhat += toiThieu(P); n++; buoc = 0; khung() }
function khung() {
  o.innerHTML = `<div class="thong"><span>Phương trình ${n}/5</span><span id="can-b"></span></div><svg id="can-h" viewBox="24 24 552 264" role="img" aria-label="Cân"></svg><p class="de" id="can-pt" style="padding:0" aria-live="polite"></p><p class="nho mo" id="can-tt" role="status" style="text-align:center;min-height:22px"></p><div class="dap can-n"><button type="button" data-v="x">Bớt x</button><button type="button" data-v="1">Bớt 1</button><button type="button" data-v="5">Bớt 5</button><button type="button" data-v="chia">Chia đều</button></div><button type="button" class="nut v" id="can-lui">Lùi một bước</button><details><summary><b>Lời giải đang viết</b><svg class="i" aria-hidden="true"><use href="#i-xuong"/></svg></summary><ol id="can-ls"></ol></details>`;
  $$('.can-n button', o).forEach(b => b.onclick = () => lam(b.dataset.v)); $('can-lui').onclick = () => { if (LS.length > 1) { LS.pop(); P = LS.at(-1)[0]; buoc--; $('can-tt').textContent = ''; ve() } }; ve();
}
function dia(cx, a, b) {
  const q = []; for (let i = 0; i < a; i++) q.push(`<g transform="translate(0 0)"><rect width="38" height="38" rx="7" fill="#EDBB00"/><text x="19" y="28" text-anchor="middle" font-weight="800" font-size="25" fill="#0C1B3A">x</text></g>`);
  for (let v = b; v >= 5; v -= 5) q.push(`<g><path d="M9 6h20l8 32H1z" fill="#7FA6E8"/><text x="19" y="31" text-anchor="middle" font-weight="800" font-size="18" fill="#0C1B3A">5</text></g>`); for (let i = 0; i < b % 5; i++) q.push(`<g><path d="M12 16h14l6 22H6z" fill="#B9CDF2"/><text x="19" y="34" text-anchor="middle" font-weight="800" font-size="15" fill="#0C1B3A">1</text></g>`);
  const h = 5; return q.map((s, i) => { const r = i / h | 0, m = Math.min(h, q.length - r * h); return s.replace(/<g[^>]*>/, `<g transform="translate(${cx - m * 21 + (i % h) * 42 + 2} ${168 - r * 41})">`) }).join('');
}
function ve(lac) {
  const [a, b, c, d] = P; $('can-pt').textContent = `${VE(a, b)} = ${VE(c, d)}`; $('can-b').textContent = `${buoc} bước`; $('can-h').setAttribute('aria-label', `Cân thăng bằng: bên trái ${VE(a, b)}, bên phải ${VE(c, d)}`);
  $('can-h').innerHTML = `<g font-family="BVP,sans-serif"><path d="M300 236v44M250 284h100" stroke="var(--vien2)" stroke-width="8" stroke-linecap="round"/><g class="can-d ${lac && !it.matches ? 'lac' : ''}"><path d="M150 240h300" stroke="var(--dam)" stroke-width="7" stroke-linecap="round"/><path d="M150 240v-26M450 240v-26" stroke="var(--dam)" stroke-width="5"/><path d="M36 208h228q-8 14-30 14H66q-22 0-30-14zM336 208h228q-8 14-30 14H366q-22 0-30-14z" fill="var(--vien2)"/>${dia(150, a, b)}${dia(450, c, d)}</g><circle cx="300" cy="240" r="11" fill="var(--s)"/></g>`;
  $('can-ls').innerHTML = LS.map(([p, g]) => `<li>${VE(p[0], p[1])} = ${VE(p[2], p[3])}${g ? ` <span class="mo nho">(${g})</span>` : ''}</li>`).join('');
}
function lam(v) {
  let [a, b, c, d] = P, g; const loi = t => { $('can-tt').textContent = t; ve(true) };
  if (v === 'x') { if (!a || !c) return loi(`Bên ${a ? 'phải' : 'trái'} không có hộp x nào để bớt.`); a--; c--; g = 'bớt x ở hai vế' }
  else if (v === 'chia') { const k = a + c; if (a && c || (a ? b : d)) return loi('Chỉ chia khi một bên chỉ còn các hộp x.'); if (k < 2) return; const m = a ? d : b; if (m % k) return loi(`${m} không chia đều được cho ${k}.`); a /= k; c /= k; b /= k; d /= k; g = `chia hai vế cho ${k}` }
  else { v = +v; if (b < v || d < v) return loi(`Bên ${b < v ? 'trái' : 'phải'} không đủ ${v} để bớt.`); b -= v; d -= v; g = `bớt ${v} ở hai vế` }
  P = [a, b, c, d]; LS.push([P, g]); buoc++; $('can-tt').textContent = `Đã ${g}.`; ve();
  if (a + c === 1 && !(a ? b : d)) { tong += buoc; $$('.can-n button,#can-lui', o).forEach(e => e.disabled = true); $('can-tt').textContent = `x = ${a ? d : b}. Xong trong ${buoc} bước!`; setTimeout(() => { if ($('can-h')) n < 5 ? de() : xong() }, 1500) }
}
function xong() { const d = tong - itNhat, k = kho.doc('tht-can'), moi = !k || d < k.d; if (moi) kho.ghi('tht-can', { d }); thuong('can'); o.innerHTML = `<div class="kqua" role="status"><strong>${tong}</strong><p>bước cho 5 phương trình</p><p class="mo" style="margin-top:12px">${d ? `Cách ngắn nhất là ${itNhat} bước, bạn thừa ${d}.` : 'Không thừa bước nào, đúng cách ngắn nhất.'}${moi && k ? ' Kỷ lục mới!' : ''}</p></div><button type="button" class="nut" id="laican">Chơi lại</button>`; $('laican').onclick = () => { n = tong = itNhat = 0; de() } }
cho();
}

/* ───── Đố vui bóng đá ───── */
function doVui({ $, $$, E, kho, thuong }) {
const o = $('dv'), Q = [
 ['Messi ra mắt La Liga năm 2004 trong trận gặp đội nào?', ['Espanyol','Sevilla','Valencia','Getafe'], 'Trận derby xứ Catalunya ngày 16/10/2004.'],
 ['Năm 2012 Messi ghi bao nhiêu bàn?', ['91','73','82','66'], '91 bàn trong một năm, tính cả CLB và đội tuyển.'],
 ['Messi ghi bao nhiêu bàn chính thức cho Barça?', ['672','572','712','600'], '672 bàn sau 778 trận.'],
 ['Messi nhận Quả bóng vàng đầu tiên năm nào?', ['2009','2007','2011','2006'], 'Cũng là năm Barça ăn sáu.'],
 ['Argentina vô địch World Cup lần đầu năm nào?', ['1978','1986','1930','1994'], 'Trên sân nhà, thắng Hà Lan 3–1 sau hiệp phụ.'],
 ['Ai là huấn luyện viên Argentina khi vô địch World Cup 2022?', ['Lionel Scaloni','Jorge Sampaoli','Alejandro Sabella','Diego Simeone'], 'Ông cũng đưa đội tới Copa América 2021 và 2024.'],
 ['Thủ môn nào bắt chính cho Argentina ở chung kết 2022?', ['Emiliano Martínez','Sergio Romero','Franco Armani','Gerónimo Rulli'], 'Anh cản cú sút của Kolo Muani ở phút bù giờ cuối.'],
 ['Barça thắng PSG 6–1 năm 2017, ai ghi bàn thứ sáu?', ['Sergi Roberto','Neymar','Luis Suárez','Gerard Piqué'], 'Phút 90+5, từ đường chuyền của Neymar.'],
 ['“Més que un club” nghĩa là gì?', ['Hơn cả một câu lạc bộ','Mãi mãi một tình yêu','Xanh và đỏ mãi mãi','Cùng nhau chiến thắng'], 'Tiếng Catalan, ghi trên khán đài Camp Nou.'],
 ['Bàn thắng “Bàn tay của Chúa” của Maradona ghi vào lưới đội nào?', ['Anh','Tây Đức','Bỉ','Brazil'], 'Tứ kết World Cup 1986, bốn phút trước một siêu phẩm solo.'],
 ['Chung kết Champions League 2009, Barça thắng đội nào?', ['Manchester United','Chelsea','Arsenal','Bayern Munich'], 'Thắng 2–0 tại Roma, Messi ghi bàn bằng đầu.'],
 ['Tỉ số chung kết World Cup 2022 sau 120 phút là bao nhiêu?', ['3–3','2–2','4–2','1–1'], 'Argentina thắng luân lưu 4–2.'],
 ['Messi chọn số áo nào khi khoác áo PSG?', ['30','10','19','7'], 'Số 30 là số áo đầu tiên của anh ở đội một Barça.'],
 ['Lò đào tạo trẻ của Barça tên là gì?', ['La Masia','La Fábrica','Lezama','Cobham'], 'Messi, Xavi và Iniesta đều lớn lên từ đây.'] ];
const tron = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
let ds, i, d; const batDau = () => { ds = tron(Q).slice(0, 8); i = d = 0; hoi() };
function hoi() { const [q, a, g] = ds[i]; o.innerHTML = `<div class="thong"><span>Câu ${i + 1}/8</span><span>${d} đúng</span></div><p class="dv-q">${E(q)}</p><div class="dap dv-d" style="margin-top:0">${tron(a).map(t => `<button type="button">${E(t)}</button>`).join('')}</div><p id="dv-g" role="status" style="min-height:52px"></p>`;
  const B = $$('.dv-d button', o); B.forEach(b => b.onclick = () => { if (B[0].disabled) return; const ok = b.textContent === a[0]; if (ok) d++; else b.className = 'sai'; B.forEach(e => { if (e.textContent === a[0]) e.className = 'dung'; e.disabled = true }); $('dv-g').innerHTML = `<b>${ok ? 'Đúng rồi.' : `Đáp án: ${E(a[0])}.`}</b> ${E(g)}`; const n = document.createElement('button'); n.type = 'button'; n.className = 'nut'; n.textContent = i < 7 ? 'Câu tiếp theo' : 'Xem kết quả'; n.onclick = () => { ++i < 8 ? hoi() : xong(); o.querySelector('button')?.focus({ preventScroll: true }) }; o.append(n); n.focus({ preventScroll: true }) }) }
function xong() { const k = kho.doc('tht-dv') || 0; if (d > k) kho.ghi('tht-dv', d); if (d === 8) thuong('cule'); o.innerHTML = `<div class="kqua" role="status"><strong>${d}/8</strong><p>${d === 8 ? 'Culé chính hiệu, không sai câu nào.' : d > 4 ? 'Xem bóng đá cũng lâu rồi đấy.' : 'Thử lại nhé, mỗi lượt là 8 câu khác nhau.'}</p></div><button type="button" class="nut" id="dv-lai">Chơi lại</button>`; $('dv-lai').onclick = batDau }
o.innerHTML = `<p>8 câu về Messi, Barça và Argentina. Trả lời đúng hết để nhận huy hiệu.</p><button type="button" class="nut" id="dv-bd">Bắt đầu</button>`; $('dv-bd').onclick = batDau;
}

/* ───── Hai tam giác bằng nhau: chỉ tin kí hiệu, không tin mắt ───── */
function tamGiac({ $, $$, kho, it, thuong }) {
const o = $('ttg'), R = (a, b) => a + Math.random() * (b - a), D = Math.PI / 180, hyp = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const NHAN = { ccc: 'c.c.c', cgc: 'c.g.c', gcg: 'g.c.g', khong: 'Chưa đủ' }, TENC = ['ABC','MNP'];
/* Đỉnh 0, 1, 2 là A, B, C; cạnh i đối diện đỉnh i. c: số gạch trên cạnh, g: số cung ở góc */
const dung = (gA, c, b) => [[0, 0], [c, 0], [b * Math.cos(gA * D), -b * Math.sin(gA * D)]];
function de(k) {
  for (;;) {
    const gA = R(38, 88), c = R(130, 180), b = R(100, 165), T = dung(gA, c, b), a = hyp(T[1], T[2]), gB = Math.acos((a*a + c*c - b*b) / (2*a*c)) / D, gC = 180 - gA - gB;
    if (Math.min(gB, gC) < 36 || Math.max(gA, gB, gC) > 96 || Math.abs(a - b) < 14 || Math.abs(a - c) < 14 || Math.abs(b - c) < 14) continue;
    if (k === 'ccc') return { T, dung: k, c: [1,2,3], g: [0,0,0], vi: 'ba cặp cạnh bằng nhau' };
    if (k === 'cgc') return { T, dung: k, c: [0,1,2], g: [1,0,0], vi: 'hai cặp cạnh bằng nhau và cặp góc xen giữa bằng nhau' };
    if (k === 'gcg') return { T, dung: k, c: [0,0,1], g: [1,2,0], vi: 'một cặp cạnh bằng nhau và hai cặp góc kề cạnh đó bằng nhau' };
    if (k === 'ggg') return { T, dung: 'khong', c: [0,0,0], g: [1,2,3], X: T.map(p => p.map(v => v * .66)), vi: 'Ba cặp góc bằng nhau chỉ cho biết hình giống nhau, còn kích thước có thể khác.' };
    if (k === 'cc') { const n = gA > 62 ? gA - 26 : gA + 30; return { T, dung: 'khong', c: [0,1,2], g: [0,0,0], X: dung(n, c, b), vi: 'Mới có hai cặp cạnh. Góc xen giữa vẫn mở rộng hoặc khép lại được.' } }
    const g = R(34, 46), r = c * (Math.sin(g * D) + R(.12, .2)), m = Math.sqrt(r * r - (c * Math.sin(g * D)) ** 2), d = c * Math.cos(g * D); if (d - m < 45 || d + m > 190) continue;
    return { T: dung(g, c, d + m), dung: 'khong', c: [1,0,2], g: [1,0,0], X: dung(g, c, d - m), vi: 'Góc bằng nhau không nằm xen giữa hai cạnh, nên vẽ được hai tam giác khác nhau.' };
  }
}
const tam = P => { const x = P.map(p => p[0]), y = P.map(p => p[1]); return [(Math.min(...x) + Math.max(...x)) / 2, (Math.min(...y) + Math.max(...y)) / 2] };
const dat = (T, goc, lat, X, Y, tamT = T) => { const t = tam(tamT), xoay = p => { const x = (p[0] - t[0]) * (lat ? -1 : 1), y = p[1] - t[1], c = Math.cos(goc), s = Math.sin(goc); return [x * c - y * s, x * s + y * c] }, m = tam(tamT.map(xoay)); return T.map(p => { const q = xoay(p); return [q[0] - m[0] + X, q[1] - m[1] + Y] }) };
function hinh(P, q, ten, mau, mo) {
  const G = [(P[0][0]+P[1][0]+P[2][0])/3, (P[0][1]+P[1][1]+P[2][1])/3]; let s = `<path d="M${P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="${mau}" fill-opacity="${mo}" stroke="${mau}" stroke-width="4" stroke-linejoin="round"/>`;
  P.forEach((p, i) => {
    const [u, v] = [P[(i+1)%3], P[(i+2)%3]], a = Math.atan2(u[1]-p[1], u[0]-p[0]); let b = Math.atan2(v[1]-p[1], v[0]-p[0]) - a; b = (b + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
    for (let k = 0; k < q.g[i]; k++) { const r = 22 + k * 6; s += `<path d="M${(p[0] + r*Math.cos(a)).toFixed(1)} ${(p[1] + r*Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 ${b > 0 ? 1 : 0} ${(p[0] + r*Math.cos(a+b)).toFixed(1)} ${(p[1] + r*Math.sin(a+b)).toFixed(1)}" fill="none" stroke="var(--s)" stroke-width="3"/>` }
    const M = [(u[0]+v[0])/2, (u[1]+v[1])/2], l = hyp(u, v) || 1, e = [(v[0]-u[0])/l, (v[1]-u[1])/l]; for (let k = 0; k < q.c[i]; k++) { const z = (k - (q.c[i]-1)/2) * 8, x = M[0] + e[0]*z, y = M[1] + e[1]*z; s += `<path d="M${(x - e[1]*9).toFixed(1)} ${(y + e[0]*9).toFixed(1)}L${(x + e[1]*9).toFixed(1)} ${(y - e[0]*9).toFixed(1)}" stroke="var(--dam)" stroke-width="3.5"/>` }
    if (ten) { const w = hyp(p, G) || 1; s += `<text x="${(p[0] + (p[0]-G[0])/w*20).toFixed(1)}" y="${(p[1] + (p[1]-G[1])/w*20 + 7).toFixed(1)}" text-anchor="middle" font-family="BVP,sans-serif" font-weight="600" font-size="21" fill="var(--dam)">${ten[i]}</text>` }
  }); return s;
}
let ds, n, d, q, P1, P2, raf;
function cho() { const k = kho.doc('tht-tg'); o.innerHTML = `<p>Nhìn kí hiệu trên hình rồi chọn trường hợp bằng nhau. Coi chừng: có cặp trông giống hệt nhưng chưa đủ điều kiện.</p><p class="mo">${k ? `Kỷ lục trên máy này: ${k}/8` : 'Mỗi lượt 8 cặp tam giác.'}</p><div style="margin-top:auto"><button type="button" class="nut" id="bdtg" style="width:100%">Bắt đầu</button></div>`; $('bdtg').onclick = bat }
function bat() { const T = ['ccc','cgc','gcg','ggg','cgc','gcg','cc','cca']; for (let i = 7; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [T[i], T[j]] = [T[j], T[i]] } ds = T; n = d = 0; hoi() }
function hoi() {
  q = de(ds[n]); q.T = q.T.map(p => p.map(v => v * 1.18)); if (q.X) q.X = q.X.map(p => p.map(v => v * 1.18)); const lat = Math.random() < .5; P1 = dat(q.T, R(-.3, .3), false, 152, 150); q.goc2 = R(-1, 1); q.lat = lat; P2 = dat(q.T, q.goc2, lat, 452, 150);
  o.innerHTML = `<div class="thong"><span>Cặp ${n + 1}/8</span><span id="tg-d">${d} đúng</span></div><svg id="tg-h" viewBox="0 0 604 300" role="img" aria-label="${moTa()}"></svg><p id="tg-g" role="status" style="min-height:52px">Hai tam giác bằng nhau theo trường hợp nào?</p><div class="dap can-n">${Object.entries(NHAN).map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`;
  ve(P1, P2, q); $$('.dap button', o).forEach(b => b.onclick = () => dap(b));
}
const moTa = () => { const S = [['BC','NP'],['CA','PM'],['AB','MN']], G = [['A','M'],['B','N'],['C','P']]; return 'Kí hiệu trên hình: ' + [...q.c.map((v, i) => v && `${S[i][0]} = ${S[i][1]}`), ...q.g.map((v, i) => v && `góc ${G[i][0]} = góc ${G[i][1]}`)].filter(Boolean).join(', ') };
const ve = (a, b, q) => { const khit = a.every((p, i) => hyp(p, b[i]) < .5); $('tg-h').innerHTML = hinh(a, q, khit ? ['A≡M','B≡N','C≡P'] : 'ABC', '#4B9BFF', .16) + hinh(b, q, khit ? '' : 'MNP', '#E2476B', .16) };
function bay(tu, den, dai) { cancelAnimationFrame(raf); if (it.matches) return ve(P1, den, q); const t0 = performance.now(), b = t => { if (!$('tg-h')) return; const p = Math.min(1, Math.max(0, (t - t0) / dai)), e = 1 - (1 - p) ** 3; ve(P1, tu.map((v, i) => v.map((x, j) => x + (den[i][j] - x) * e)), q); if (p < 1) raf = requestAnimationFrame(b) }; raf = requestAnimationFrame(b) }
function dap(b) {
  const B = $$('.dap button', o); if (B[0].disabled) return; const ok = b.dataset.k === q.dung; if (ok) d++; else b.className = 'sai'; B.forEach(x => { if (x.dataset.k === q.dung) x.className = 'dung'; x.disabled = true }); $('tg-d').textContent = `${d} đúng`;
  $('tg-g').innerHTML = `<b>${ok ? 'Đúng.' : 'Chưa đúng.'}</b> ` + (q.dung === 'khong' ? q.vi : `△ABC = △MNP (${NHAN[q.dung]}): ${q.vi}.`);
  if (q.dung === 'khong') bay(P2, dat(q.X, q.goc2, q.lat, 452, 150), 900); else bay(P2, P1, 1000);
  const t = document.createElement('button'); t.type = 'button'; t.className = 'nut'; t.textContent = n < 7 ? 'Cặp tiếp theo' : 'Xem kết quả'; t.onclick = () => { cancelAnimationFrame(raf); if (++n < 8) { hoi(); o.querySelector('.dap button').focus({ preventScroll: true }) } else xong() }; o.append(t); t.focus({ preventScroll: true });
}
function xong() { const k = kho.doc('tht-tg') || 0; if (d > k) kho.ghi('tht-tg', d); if (d === 8) thuong('tam-giac'); o.innerHTML = `<div class="kqua" role="status"><strong>${d}/8</strong><p>${d === 8 ? 'Không cặp nào lừa được bạn.' : 'Nhớ nhé: góc phải xen giữa hai cạnh, cạnh phải kề hai góc.'}</p></div><button type="button" class="nut" id="laitg">Chơi lại</button>`; $('laitg').onclick = bat }
cho();
}
})();
