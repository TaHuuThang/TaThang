/* THANG – My Digital Universe. Nội dung nằm ở du-lieu.js, trò chơi và phòng thí nghiệm ở tro-choi.js */
{
const C = DATA_CONFIG, $ = id => document.getElementById(id), $$ = (q, g = document) => [...g.querySelectorAll(q)];
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`, HTinh = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#ht-${n}"/></svg>`;
const lk = l => l ? `href="${E(l)}" target="_blank" rel="noopener"` : 'href="#" data-trong';
const kho = { doc(k){ try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, ghi(k,v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } };
const khoaNgay = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const luiNgay = n => { const d = new Date(); d.setDate(d.getDate() - n); return d };
const it = matchMedia('(prefers-reduced-motion:reduce)');
const khongDau = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
const tronDs = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
const chonNut = (g, b) => $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
let hen; const toast = t => { $('toast').textContent = t; $('toast').classList.add('bat'); clearTimeout(hen); hen = setTimeout(() => $('toast').classList.remove('bat'), 2600) };
const chep = async s => { try { await navigator.clipboard.writeText(s); return true } catch { const t = document.createElement('textarea'); t.value = s; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy') } catch {} t.remove(); return ok } };
const mau = n => getComputedStyle(document.body).getPropertyValue(n).trim();

const KG = [
 { k:'ho-so', ten:'My Profile', mota:'Mình là ai', nhom:'work' }, { k:'xuong', ten:'My Workspace', mota:'Code, AI và dự án', nhom:'work' },
 { k:'thang-sensei', ten:'Thang Sensei', mota:'Bài giảng và học liệu Toán', nhom:'work' }, { k:'am-nhac', ten:'My Music', mota:'Nghe nhạc', nhom:'play' },
 { k:'bong-da', ten:'Football Universe', mota:'Messi, Argentina, Barça', nhom:'play' }, { k:'dau-truong', ten:'Thang Arena', mota:'Trò chơi Toán tự làm', nhom:'play' },
 { k:'bo-suu-tap', ten:'My Collection', mota:'Huy hiệu và sở thích', nhom:'play' }, { k:'hanh-trinh', ten:'My Journey', mota:'Học tập và công việc', nhom:'work' }, { k:'lien-he', ten:'Contact', mota:'Nhắn cho mình', nhom:'work' } ];

/* ───── Huy hiệu ───── */
const HH = [
 { k:'du-hanh', ten:'Nhà du hành', cach:'Ghé đủ 9 không gian', h:'#F4D35E', i:'vt', toi:'' }, { k:'ban-thang', ten:'Vua sút phạt', cach:'Ghi một bàn bằng parabol', h:'#86BCEB', i:'phat', toi:'sut-phat' },
 { k:'hat-trick', ten:'Hat-trick', cach:'Ghi 3 bàn liên tiếp với 3 đường bóng khác nhau', h:'#74D3AE', i:'tro', toi:'sut-phat' }, { k:'nhanh', ten:'Tia chớp', cach:'Đúng 15 câu trong 60 giây', h:'#FF9F68', i:'dhho', toi:'tro-60' },
 { k:'toa-do', ten:'Thợ săn tọa độ', cach:'Trúng đủ 10 điểm', h:'#A5DB72', i:'tim', toi:'tro-td' }, { k:'may-hoc', ten:'Người dạy máy', cach:'Dạy máy chia đúng mọi điểm', h:'#7FB2FF', i:'toan', toi:'ai' },
 { k:'nghe', ten:'Tai thính', cach:'Nghe trọn một bài', h:'#FF7C98', i:'nhac', toi:'am-nhac' }, { k:'cham', ten:'Chăm chỉ', cach:'Đánh dấu một ngày học tiếng Anh', h:'#F2B9D5', i:'anh', toi:'k-ta' },
 { k:'ve-do-thi', ten:'Họa sĩ hàm số', cach:'Vẽ một đồ thị của riêng bạn', h:'#C9D36A', i:'toan', toi:'k-dt' }, { k:'can', ten:'Tay cân vàng', cach:'Cân xong 5 phương trình', h:'#EDBB00', i:'dau', toi:'tro-can' }, { k:'cule', ten:'Culé chính hiệu', cach:'Đúng cả 8 câu đố bóng đá', h:'#F0708F', i:'dau', toi:'do-vui' },
 { k:'tam-giac', ten:'Bậc thầy tam giác', cach:'Đúng cả 8 cặp tam giác', h:'#8FC1FF', i:'trai', toi:'tro-tg' }, { k:'tu-vung', ten:'Từ điển sống', cach:'Đúng 8 trên 10 từ khi ôn', h:'#E3B7FF', i:'anh', toi:'k-ta' }, { k:'may-chieu', ten:'Lên bảng', cach:'Mở chế độ trình chiếu', h:'#FFC48A', i:'lop', toi:'k-dt' },
 { k:'lan-toa', ten:'Lan tỏa', cach:'Chia sẻ trang này', h:'#66D5E8', i:'chia', toi:'qr' } ];
const coHH = kho.doc('tht-hh') || {};
function veHH() {
  const n = HH.filter(h => coHH[h.k]).length; $('hh-dem').textContent = `${n}/${HH.length} huy hiệu`;
  $('hh').innerHTML = HH.map(h => `<a class="hh p ${coHH[h.k] ? 'co' : ''}" style="--h:${h.h}" href="#${h.toi}"><svg class="hv" viewBox="0 0 100 100" aria-hidden="true"><path class="vong" d="M50 4 63 15l17-1 5 17 14 10-7 15 3 17-16 6-9 15-16-5-17 5-9-15-16-6 3-17L1 41l14-10 5-17 17 1z" transform="translate(4 2) scale(.92)"/><svg class="i net" x="32" y="32" width="36" height="36" viewBox="0 0 24 24"><use href="#i-${h.i}"/></svg></svg><h3>${E(h.ten)}</h3><p class="nho mo">${E(h.cach)}</p>${coHH[h.k] ? `<p class="nho"><b>Đã có</b></p>` : ''}</a>`).join('');
}
const thuong = k => { if (coHH[k]) return; coHH[k] = khoaNgay(new Date()); kho.ghi('tht-hh', coHH); veHH(); toast(`Huy hiệu mới: ${HH.find(h => h.k === k).ten}`) };
veHH();

/* ───── Điều hướng ───── */
const CU = { 'lam-viec':'thang-sensei', 'giai-tri':'bong-da', top:'sut-phat' };
let dang = null, viTri = {}, vuaBam = null, dangLui = false;
const dich = h => { h = CU[h] || h; if (h?.startsWith('bai-')) return ['am-nhac', null]; if (!h || h === 'vu-tru') return ['', null]; if (KG.some(x => x.k === h)) return [h, null]; const e = $(h), v = e?.closest('[data-kg]'); return e && v && v !== document.body ? [v.dataset.kg, e] : null };
function mo(k, neo) {
  thoatChieu();
  const doi = k !== dang, ap = () => {
    if (doi) { $$('main>[data-kg]').forEach(s => s.hidden = s.dataset.kg !== k); document.body.dataset.kg = k; dang = k;
      $$('#nav a,#dock a').forEach(a => a.hash.slice(1) === k && (a.dataset.k !== undefined || k) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
      const x = KG.find(x => x.k === k); document.title = x ? `${x.ten} | THANG – My Digital Universe` : 'THANG – My Digital Universe | Tạ Hữu Thắng';
      vaoKG(k) }
    if (neo) neo.scrollIntoView({ block:'start' }); else scrollTo(0, dangLui ? viTri[k] || 0 : 0);
    dangLui = false;
  };
  if (dang === null) return ap();
  if (doi) viTri[dang] = cuonCu;
  const xong = () => { if (!doi) return; const h = neo ? null : document.querySelector(`#v-${k || 'vu-tru'} h1`); h?.focus({ preventScroll: true }) };
  if (doi && document.startViewTransition && !it.matches) {
    const a = vuaBam?.isConnected ? vuaBam : null; let b;
    if (a) a.style.viewTransitionName = 'hanh-tinh';
    const t = document.startViewTransition(() => { if (a) a.style.viewTransitionName = ''; ap(); b = a && !neo && document.querySelector(`#v-${k} .lon-ht`); if (b) b.style.viewTransitionName = 'hanh-tinh' });
    t.updateCallbackDone.then(xong).catch(() => {}); t.ready.catch(() => {}); t.finished.catch(() => {}).then(() => { if (b) b.style.viewTransitionName = '' });
  } else { ap(); xong() }
  vuaBam = null;
}
let cuonCu = 0; addEventListener('scroll', () => { cuonCu = scrollY }, { passive: true });
try { history.scrollRestoration = 'manual' } catch {}
const theoHash = () => { const d = dich(decodeURIComponent(location.hash.slice(1))) || ['', null]; mo(...d) };
addEventListener('popstate', () => { dangLui = !daBam; daBam = false; theoHash() });
let daBam = false;
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  if (a.dataset.trong !== undefined) { e.preventDefault(); return toast('Mục này chưa gắn link') }
  const h = a.getAttribute('href'); if (!h?.startsWith('#') || a.classList.contains('qua')) return;
  e.preventDefault(); vuaBam = [...a.querySelectorAll('svg')].find(s => s.querySelector('use')?.getAttribute('href')?.startsWith('#ht-')) || null; if ($('tn').open) { $('tn').close(); vuaBam = null }
  const d = dich(h.slice(1)); if (!d) return;
  if (location.hash.slice(1) !== h.slice(1)) history.pushState(null, '', h === '#' ? location.pathname + location.search : h);
  mo(...d);
});
let tro = null; const taiTro = () => tro ||= new Promise((ok, loi) => { const s = document.createElement('script'); s.src = 'tro-choi.js?v=6143c6f7'; s.onload = () => ok(window.TRO_CHOI); s.onerror = () => { tro = null; s.remove(); loi() }; document.head.append(s) });
const KHO = { $, $$, E, kho, it, toast, thuong, mau, chonNut };
const daGhe = kho.doc('tht-ghe') || [];
function vaoKG(k) {
  if (k && !daGhe.includes(k)) { daGhe.push(k); kho.ghi('tht-ghe', daGhe); if (daGhe.length === 9) setTimeout(() => thuong('du-hanh'), 900) }
  if (['dau-truong','xuong','thang-sensei','bong-da'].includes(k)) taiTro().then(t => t(k, KHO)).catch(() => toast('Mất mạng, phần tương tác chưa tải được. Tải lại trang để thử lại.'));
  if (k === 'xuong') layGit(); if (k === 'am-nhac') { chonBia(); veDS(); veSongAm() } if (k === '') { veSong(); datMT() }
  chayMT(); chayHinh();
}

/* ───── Sáng, tối ───── */
$('nutm').onclick = () => {
  const s = document.documentElement.dataset.mau !== 'sang'; if (s) document.documentElement.dataset.mau = 'sang'; else delete document.documentElement.dataset.mau;
  try { localStorage.setItem('tht-mau', s ? 'sang' : 'toi') } catch {} document.querySelector('meta[name=theme-color]').content = s ? '#F5F8FD' : '#060913'; veSao(); dispatchEvent(new Event('doimau')); veSongAm();
  $('nutm').setAttribute('aria-label', s ? 'Đổi sang nền tối' : 'Đổi sang nền sáng');
};
$('nutm').setAttribute('aria-label', document.documentElement.dataset.mau ? 'Đổi sang nền tối' : 'Đổi sang nền sáng');

/* ───── Bầu trời: vẽ một lần, không chạy liên tục ───── */
function veSao() {
  const c = $('troi'), d = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight; c.width = w * d; c.height = h * d; const x = c.getContext('2d'); x.scale(d, d);
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, m = mau('--sao');
  for (let i = 0; i < w * h / 7000; i++) { const b = r(); x.fillStyle = `rgba(${m},${.12 + b * b * .6})`; x.beginPath(); x.arc(r() * w, r() * h, .5 + b * b * 1.1, 0, 7); x.fill() }
}
veSao(); let hS, rongCu = innerWidth; addEventListener('resize', () => { if (innerWidth !== rongCu) { rongCu = innerWidth; clearTimeout(hS); hS = setTimeout(() => { veSao(); datMT(); veSongAm() }, 120) } });

/* ───── Hệ hành tinh: tám không gian cùng quay một góc trên các elip nên không bao giờ chạm nhau ───── */
const MT = [ ['thang-sensei',1,205,1], ['am-nhac',2,250,.86], ['xuong',2,160,.92], ['bong-da',1,337,.98], ['dau-truong',2,25,1.04], ['lien-he',1,117,.72], ['hanh-trinh',2,71,.84], ['bo-suu-tap',2,296,.96] ];
MT.forEach(([k]) => { const d = document.createElement('div'), x = KG.find(x => x.k === k); d.className = 'mt'; d.dataset.k = k; d.innerHTML = `<a href="#${k}" draggable="false">${HTinh(k)}<span>${E(x.ten)}</span></a>`; $('he-mt').append(d) });
const oMT = $$('.mt'); let goc = 0, rafMT = 0, giuMT = false, dungMT = it.matches, tMT = 0, R = null;
function doMT() {
  const w = $('he-mt').clientWidth, h = $('he-mt').clientHeight; if (!w) return false; const nho = w < 560, r = nho ? [[.315,.25],[.415,.415]] : [[.27,.235],[.43,.405]];
  R = { w, h, r: r.map(([a,b]) => [a * w, b * h]) };
  $('quy').setAttribute('viewBox', `0 0 ${w} ${h}`); $('quy').innerHTML = `<path d="M0 ${h/2}H${w}M${w/2} 0V${h}"/>` + R.r.map(([a,b]) => `<ellipse cx="${w/2}" cy="${h/2}" rx="${a}" ry="${b}"/>`).join('');
  oMT.forEach((e,i) => e.style.setProperty('--c', (nho ? 58 : Math.max(76, w * .125)) * MT[i][3] + 'px')); return true;
}
function veMT() { if (!R) return; MT.forEach(([k,v,g],i) => { const [a,b] = R.r[v-1], t = (g + goc) * Math.PI / 180; oMT[i].style.transform = `translate3d(${(R.w/2 + a * Math.cos(t)).toFixed(1)}px,${(R.h/2 + b * Math.sin(t)).toFixed(1)}px,0)` }) }
const datMT = () => { if (doMT()) veMT() };
function buocMT(t) { rafMT = 0; if (dungMT || dang !== '' || document.hidden) return; if (!giuMT && tMT) { goc += Math.min(60, t - tMT) * .0016; veMT() } tMT = t; rafMT = requestAnimationFrame(buocMT) }
const chayMT = () => { tMT = 0; if (!rafMT) rafMT = requestAnimationFrame(buocMT) };
const nutQuay = () => { $('quay-nut').innerHTML = I(dungMT ? 'phat' : 'dung'); $('quay-nut').setAttribute('aria-label', dungMT ? 'Cho quỹ đạo chạy' : 'Dừng quỹ đạo') };
$('quay-nut').onclick = () => { dungMT = !dungMT; nutQuay(); chayMT() }; nutQuay();
{ const h = $('he-mt'); let g0 = null, luc = 0, dx = 0;
  const gocTro = e => { const r = h.getBoundingClientRect(); return Math.atan2((e.clientY - r.top - R.h/2) / R.r[1][1], (e.clientX - r.left - R.w/2) / R.r[1][0]) * 180 / Math.PI };
  h.onpointerenter = e => { if (e.pointerType === 'mouse') giuMT = true }; h.onpointerleave = () => { if (g0 === null) giuMT = false };
  h.addEventListener('focusin', () => { giuMT = true }); h.addEventListener('focusout', () => { giuMT = false });
  h.onpointerdown = e => { g0 = gocTro(e); luc = 0; dx = e.clientX; giuMT = true };
  addEventListener('pointermove', e => { if (g0 === null || !R) return; if (Math.abs(e.clientX - dx) > 6) luc = 1; if (!luc) return; const g = gocTro(e); goc += ((g - g0 + 540) % 360) - 180; g0 = g; veMT(); h.classList.add('keo') });
  const tha = e => { if (g0 === null) return; g0 = null; h.classList.remove('keo'); giuMT = e.pointerType === 'mouse' && h.matches(':hover'); };
  addEventListener('pointerup', tha); addEventListener('pointercancel', tha);
  h.addEventListener('click', e => { if (luc) { e.preventDefault(); e.stopPropagation(); luc = 0 } }, true);
}
document.addEventListener('visibilitychange', () => { chayMT(); chayHinh() });
$$('#chuyen button').forEach(b => b.onclick = () => { chonNut($('chuyen'), b); oMT.forEach(e => { const t = b.dataset.m !== 'all' && KG.find(x => x.k === e.dataset.k).nhom !== b.dataset.m; e.classList.toggle('tat', t); e.firstChild.tabIndex = t ? -1 : 0; e.firstChild.toggleAttribute('aria-hidden', false); if (t) e.setAttribute('aria-hidden', 'true'); else e.removeAttribute('aria-hidden') }) });
$('bay').innerHTML = KG.map(x => `<a href="#${x.k}">${HTinh(x.k)}<span><b>${E(x.ten)}</b><small class="mo nho">${E(x.mota)}</small></span>${I('phai')}</a>`).join('');

/* ───── Lịch đấu ───── */
const THU = ['Chủ nhật','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'], lucT = x => new Date(x.luc + ':00+07:00');
const sapToi = d => C.lichDau.filter(x => (!d || x.doi === d) && lucT(x) > new Date()).sort((a,b) => lucT(a) - lucT(b));
const ngayT = t => { const [nam,th,n] = t.luc.slice(0,10).split('-'); return `${THU[new Date(+nam, th - 1, +n).getDay()]} ${+n}/${+th}` };
function veTran() {
  $('tran').innerHTML = ['Barça','Messi'].map((d,i) => {
    const ds = sapToi(d), t = ds[0], lop = i ? 'ke' : '';
    if (!t) return `<div class="${lop}"><p class="mo">${d}</p><p class="cap">Chưa có lịch mới</p><p class="mo nho">Mình sẽ cập nhật khi có trận tiếp theo.</p></div>`;
    const p = Math.floor((lucT(t) - Date.now()) / 6e4), o = (s, c) => `<span><b>${s}</b>${c}</span>`;
    return `<div class="${lop}"><p class="mo nho">${d} đá ${E(t.giai)}</p><p class="cap">${E(t.nha)} – ${E(t.khach)}</p><p>${t.chuaChotGio ? 'Giờ chưa chốt, dự kiến' : t.luc.slice(11) + ','} ${ngayT(t)}</p><div class="dem">${o(Math.floor(p / 1440), 'ngày')}${t.chuaChotGio ? '' : o(Math.floor(p % 1440 / 60), 'giờ') + o(p % 60, 'phút')}</div>${ds.length > 1 ? `<ul class="sau">${ds.slice(1, 4).map(x => `<li><span>${E(x.nha)} – ${E(x.khach)}</span><b>${+x.luc.slice(8,10)}/${+x.luc.slice(5,7)}</b></li>`).join('')}</ul>` : ''}</div>`;
  }).join('');
}
veTran(); setInterval(veTran, 6e4);
$('td-cau').textContent = `“${C.trichDan.cau}”`; $('td-ng').textContent = C.trichDan.nguoi;
const lan = h => $('moc').scrollBy({ left: h * 300, behavior: it.matches ? 'auto' : 'smooth' });
$('moc-truoc').onclick = () => lan(-1); $('moc-sau').onclick = () => lan(1);
$('moc').onkeydown = e => { const h = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (h) { e.preventDefault(); lan(h) } };
$$('#moc-loc button').forEach(b => b.onclick = () => { chonNut($('moc-loc'), b); $$('#moc li').forEach(l => l.hidden = b.dataset.l && l.dataset.l !== b.dataset.l); $('moc').scrollLeft = 0 });

/* ───── Đang diễn ra ───── */
const D = new Date(), bo = C.tiengAnh.tuVung, tuNay = bo[Math.floor(Date.UTC(D.getFullYear(), D.getMonth(), D.getDate()) / 864e5) % bo.length];
function veSong() {
  const t = sapToi()[0], n = NH.bai, m = C.hanhTrinh.find(x => x.loai === 'san-pham');
  const o = [ t && ['bong-da','Trận tới',`${t.nha} – ${t.khach}`, t.chuaChotGio ? ngayT(t) : `${t.luc.slice(11)}, ${ngayT(t)}`], ['am-nhac', NH.chay ? 'Đang phát' : n ? 'Nghe tiếp' : 'Nghe thử', (n || C.nhac[0]).ten, (n || C.nhac[0]).nguoi], ['k-ta','Từ hôm nay', tuNay[0].tu, tuNay[0].nghia], m && ['hanh-trinh','Mới làm', m.ten, m.luc] ];
  $('song').innerHTML = o.filter(Boolean).map(x => `<a href="#${x[0]}"><span class="nho mo">${E(x[1])}</span><b>${E(x[2])}</b><span class="nho mo">${E(x[3])}</span></a>`).join('');
}

/* ───── My Profile ───── */
if (C.anhDaiDien) $('avt').querySelector('img').src = C.anhDaiDien;
$('soao').textContent = C.soAo; $('vaitro').innerHTML = C.vaiTro.map(v => `<li>${E(v)}</li>`).join('');
{ const L = n => (C.taiLieu[n] || []).length; $('so-lieu').innerHTML = [ ['1.622','câu hỏi luyện tập Toán 8','k-tl'], ['74','bài học trên web','web'], ['8','trò chơi cho lớp học','vao'], [L('KHBG'),'kế hoạch bài giảng','k-tl'], [L('Phiếu bài tập') + L('Đề ôn tập (6–9)'),'phiếu và đề ôn tập','k-tl'] ].map(x => `<a href="#${x[2]}"><b>${x[0]}</b><span class="mo">${x[1]}</span></a>`).join('') }
$('o-thanh').hidden = !C.thanhTuu.length; $('thanh-tuu').innerHTML = C.thanhTuu.map(t => `<li class="da"><h3>${E(t.ten)}</h3><p class="mo">${E(t.nam)}<br>${E(t.mota)}</p></li>`).join('');

/* ───── My Workspace ───── */
$('du-an').innerHTML = C.duAn.map(d => `<article class="da"><div><h3>${E(d.ten)}</h3><p>${E(d.mota)}</p><div class="goi">${d.link ? `<a class="nut" ${lk(d.link)}>Mở web${I('ra')}</a>` : ''}<a class="nut v" ${lk(d.ma)}>Xem mã nguồn</a></div></div><div><div class="so">${d.so.map(s => `<p><b>${E(s[0])}</b>${E(s[1])}</p>`).join('')}</div><ul class="ky">${d.ky.map(k => `<li>${E(k)}</li>`).join('')}</ul></div></article>`).join('');
$('gh-link').href = 'https://github.com/' + C.khoGitHub;
let daGit = false;
async function layGit() {
  if (daGit) return; daGit = true; const u = 'https://github.com/' + C.khoGitHub + '/commit/';
  const ve = (ds, g) => { $('gh').innerHTML = ds.map(x => `<li><time class="mo nho">${E(x.luc)}</time>${x.sha ? `<a ${lk(u + x.sha)}>${E(x.ten)}</a>` : `<span>${E(x.ten)}</span>`}</li>`).join(''); $('gh-tt').textContent = g };
  const cu = kho.doc('tht-git'); if (cu && Date.now() - cu.t < 18e5) return ve(cu.ds, 'Lấy trực tiếp từ GitHub.');
  $('gh-tt').textContent = 'Đang lấy từ GitHub…';
  try {
    const r = await fetch(`https://api.github.com/repos/${C.khoGitHub}/commits?per_page=8`, { signal: AbortSignal.timeout?.(8000) }); if (!r.ok) throw 0;
    const ds = (await r.json()).map(c => ({ sha: c.sha, luc: new Date(c.commit.author.date).toLocaleDateString('vi-VN'), ten: c.commit.message.split('\n')[0] })); kho.ghi('tht-git', { t: Date.now(), ds }); ve(ds, 'Lấy trực tiếp từ GitHub.');
  } catch { daGit = false; ve(cu?.ds || C.hanhTrinh.filter(x => x.loai === 'san-pham').map(x => ({ luc: x.luc, ten: `${x.ten}: ${x.mota}` })), 'Chưa kết nối được GitHub nên đây là các mốc đã lưu.') }
}

/* ───── Thang Sensei ───── */
const WEB = {
 hoc:`<g fill="none" stroke="#C9DBF3" stroke-width="1.500"><path d="M20 24H200V204H20zM136 24V204M20 140H200"/></g><path d="M20 24H136V140H20z" fill="#FFD54A" fill-opacity=".16" stroke="#FFD54A" stroke-width="2.500"/><path d="M136 140H200V204H136z" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-width="2.500"/><g font-family="BVP,sans-serif" font-weight="600" text-anchor="middle" fill="#EAF1FC"><text x="78" y="94" font-size="34">a²</text><text x="168" y="90" font-size="22">ab</text><text x="78" y="179" font-size="22">ab</text><text x="168" y="181" font-size="26">b²</text></g><g font-family="BVP,sans-serif" font-size="16" text-anchor="middle" fill="#DCE8F8"><text x="78" y="14">a</text><text x="168" y="14">b</text></g>`,
 game:`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M66 74h88c34 0 48 34 52 74 3 32-26 42-46 18l-12-14H72l-12 14c-20 24-49 14-46-18 4-40 18-74 52-74z" fill="#FFD54A" fill-opacity=".12" stroke="#FFD54A" stroke-width="2.500"/><path d="M58 112h28M72 98v28" stroke="#fff" stroke-width="7"/><circle cx="142" cy="122" r="8" stroke="#fff" stroke-width="2.500"/><circle cx="162" cy="102" r="8" fill="#fff"/><path d="M110 74V52q0-14 16-14h22" stroke="#C9DBF3" stroke-width="1.500"/></g><g font-family="BVP,sans-serif" font-weight="600" fill="#EAF1FC" text-anchor="middle"><text x="170" y="46" font-size="26">π</text><text x="34" y="54" font-size="26" fill="#C9DBF3">√</text></g>` };

$('web').innerHTML = C.webCuaMinh.map(w => `<a class="web p" ${lk(w.link)}><div><strong>${E(w.ten)}</strong><p>${E(w.mota)}</p><span class="mo-ra">${E(w.nut)}${I('ra')}</span></div><svg class="ve" viewBox="0 0 220 214" aria-hidden="true">${WEB[w.hinh] || WEB.hoc}</svg></a>`).join('');
const TOI_DA = 6; let moHet = false;
const nhom = Object.keys(C.taiLieu).filter(n => C.taiLieu[n].length); let tab = nhom[1] || nhom[0], lop = 0;
$('tabs').innerHTML = nhom.map((n,i) => `<button type="button" class="tab" role="tab" id="tab-${i}" aria-controls="ds">${E(n)}<span>${C.taiLieu[n].length}</span></button>`).join('');
$('loc').innerHTML = [0,6,7,8,9].map(l => `<button type="button" id="loc-${l}">${l ? 'Lớp ' + l : 'Tất cả'}</button>`).join('');
function veTL() {
  nhom.forEach((n,i) => { $('tab-' + i).setAttribute('aria-selected', n === tab); $('tab-' + i).tabIndex = n === tab ? 0 : -1 });
  [0,6,7,8,9].forEach(l => $('loc-' + l).setAttribute('aria-pressed', l === lop));
  const q = khongDau($('tim').value.trim()); $('tabs').hidden = !!q;
  const ds = (q ? nhom.flatMap(n => C.taiLieu[n].map(t => ({ ...t, mota: `${n}: ${t.mota}` }))).filter(t => khongDau(t.ten + ' ' + t.mota).includes(q)) : C.taiLieu[tab] || []).filter(t => !lop || t.lop === lop);
  $('ds-them').hidden = moHet || ds.length <= TOI_DA; $('ds-them').textContent = `Xem tất cả ${ds.length} mục`;
  $('khoa').hidden = !ds.some(t => /claude\.ai|drive\.google/.test(t.link));
  $('ds').innerHTML = (moHet ? ds : ds.slice(0, TOI_DA)).map(t => `<a class="tl" ${lk(t.link)}><i>${E(t.lop)}</i><span><b><span class="an">Lớp ${E(t.lop)}: </span>${E(t.ten)}</b><small class="mo nho">${E(t.mota)}${/\.pdf$/.test(t.link) ? ', PDF' : ''}</small></span>${I('ra')}</a>`).join('') || `<p class="mo" style="padding:28px 0">${q ? 'Không tìm thấy. Thử từ khóa ngắn hơn hoặc chọn lại lớp.' : `Chưa có mục nào cho lớp ${lop}. Thử chọn lớp khác hoặc tab khác.`}</p>`;
}
const chonTab = n => { tab = n; moHet = false; veTL() };
nhom.forEach((n,i) => { $('tab-' + i).onclick = () => chonTab(n); $('tab-' + i).onkeydown = e => { const h = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (h) { const j = (i + h + nhom.length) % nhom.length; chonTab(nhom[j]); $('tab-' + j).focus() } } });
[0,6,7,8,9].forEach(l => $('loc-' + l).onclick = () => { lop = l; moHet = false; veTL() });
$('tim').oninput = () => { moHet = false; veTL() }; $('ds-them').onclick = () => { moHet = true; veTL() }; veTL();
/* Lịch dạy trong tuần: tiết liền nhau của cùng một lớp gộp thành một dòng */
const L8 = C.lop8A2, hetTuan = khoaNgay(new Date()) > C.lichDay.den, thuNay = 'Thứ ' + (new Date().getDay() + 1);
const gop = ds => { const o = []; (ds || []).forEach((l, i) => { if (!l) return; const c = o.at(-1); if (c && c.l === l && c.b === i) c.b = i + 1; else o.push({ l, a: i + 1, b: i + 1 }) }); return o };
function veLich(LD) {
const ngayD = Object.entries(LD.lich), tietD = ngayD.flatMap(([, d]) => [...(d.sang || []), ...(d.chieu || [])]).filter(Boolean);
$('b-trong').hidden = !!ngayD.length; $('tkb').hidden = !ngayD.length; { const day = tietD.filter(l => /^\d/.test(l) && !/coi/i.test(l)), coi = tietD.filter(l => /coi/i.test(l)).length, phach = tietD.filter(l => l === 'LP').length; $('ld-tuan').textContent = [LD.tuan, day.length && `${day.length} tiết dạy, ${new Set(day).size} lớp${coi ? `, ${coi} tiết coi kiểm tra` : ''}${phach ? `, ${phach} tiết làm phách` : ''}`].filter(Boolean).join('. ') || 'Trường THCS Bạch Đằng'; }
$('ld-cu').hidden = !ngayD.length || !LD.den || khoaNgay(new Date()) <= LD.den;
const conHan = LD === (hetTuan && C.lichTuanSau || C.lichDay) && (!LD.den || khoaNgay(new Date()) <= LD.den);
$('tkb').innerHTML = ngayD.map(([t, d]) => `<section class="${conHan && t === thuNay ? 'nay' : ''}"><h3>${E(t)}${conHan && t === thuNay ? ', hôm nay' : ''}</h3>${d.nghi ? `<p class="nho">${E(d.nghi)}</p>` : ''}${[['Sáng', d.sang], ['Chiều', d.chieu]].map(([b, x]) => { const g = gop(x); return g.length ? `<p class="nho">${b}</p><ul>${g.map(c => `<li${/coi/i.test(c.l) ? ' class="coi"' : ''}><b>${E(c.l === 'LP' ? 'Làm phách' : c.l.replace(/ ?coi.*/i, ''))}${/coi/i.test(c.l) ? `<small>${E(/coi KT/i.test(c.l) ? 'Coi kiểm tra' : c.l.match(/coi.*/i)[0].replace(/^coi/i, 'Coi').replace(/ \d+h\d+$/, ''))}</small>` : ''}</b><span>${/ \d+h\d+$/.test(c.l) ? c.l.match(/\d+h\d+$/)[0] : `tiết ${c.a}${c.b > c.a ? '–' + c.b : ''}`}</span></li>`).join('')}</ul>` : '' }).join('')}</section>`).join('');
}
veLich(hetTuan && C.lichTuanSau || C.lichDay);
/* Xem trước lịch tuần sau */
{ const co = C.lichTuanSau && !hetTuan; $('ld-chon').hidden = !co; [['ld-nay', C.lichDay], ['ld-sau', C.lichTuanSau]].forEach(([id, d]) => $(id).onclick = () => { ['ld-nay', 'ld-sau'].forEach(x => $(x).setAttribute('aria-pressed', x === id)); veLich(d) }) }
$('b-lop').hidden = !(L8.nhacViec.length || L8.vinhDanh.length); $('o-nhac').hidden = !L8.nhacViec.length; $('o-vinh').hidden = !L8.vinhDanh.length;
$('nhac').innerHTML = L8.nhacViec.map(n => `<li><b>${E(n.han)}</b><br><span class="mo">${E(n.viec)}</span></li>`).join('');
$('vinh').innerHTML = L8.vinhDanh.map(n => `<li><b>${E(n.ten)}</b><br><span class="mo">${E(n.lydo)}</span></li>`).join('');
/* Chuỗi ngày học: nhớ trên trình duyệt này */
const KS = 'tht-streak', nay = () => khoaNgay(new Date());
function layChuoi() {
  const s = kho.doc(KS); if (!s || s.goc !== C.tiengAnh.chuoiNgay) return { goc: C.tiengAnh.chuoiNgay, so: C.tiengAnh.chuoiNgay, cuoi: khoaNgay(luiNgay(1)) };
  if (s.cuoi !== nay() && s.cuoi !== khoaNgay(luiNgay(1))) s.so = 0; return s;
}
let S = layChuoi();
function veChuoi() {
  const xong = S.cuoi === nay(); $('st-so').textContent = S.so; $('st-nut').textContent = xong ? 'Đã học, hoàn tác' : 'Hôm nay đã học';
  $('tuan').innerHTML = [6,5,4,3,2,1,0].map(n => { const d = luiNgay(n), co = xong ? n < S.so : n > 0 && n <= S.so; return `<span class="${co ? 'co' : ''}">${['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]}</span>` }).join('');
}
$('st-nut').onclick = () => { S = layChuoi(); if (S.cuoi === nay()) { S.so--; S.cuoi = khoaNgay(luiNgay(1)) } else { S.so++; S.cuoi = nay(); toast(`Giữ lửa ${S.so} ngày liên tiếp!`); setTimeout(() => thuong('cham'), 1200) } kho.ghi(KS, S); veChuoi() };
veChuoi();
let boDang = bo.indexOf(tuNay); const noi = window.speechSynthesis && window.SpeechSynthesisUtterance ? s => { const u = new SpeechSynthesisUtterance(s), g = speechSynthesis.getVoices(); u.lang = 'en-GB'; u.rate = .9; u.voice = g.find(v => /en[-_]GB/i.test(v.lang)) || g.find(v => /^en/i.test(v.lang)) || null; speechSynthesis.cancel(); speechSynthesis.speak(u) } : null;
function veTu() {
  const nayBo = bo.indexOf(tuNay); $('tu-ten').textContent = boDang === nayBo ? '10 từ hôm nay' : `Bộ ${boDang + 1} trên ${bo.length}`;
  $('tu').innerHTML = bo[boDang].map((t,i) => `<details ${i ? '' : 'open'}><summary><span><b lang="en">${E(t.tu)}</b> <span class="mo nho">${E(t.am)}</span></span>${I('xuong')}</summary><div><p class="nghia">${E(t.nghia)}</p><p lang="en">${E(t.vidu)}</p><p class="mo">${E(t.dich)}</p>${noi ? `<div class="chon" style="margin-top:12px"><button type="button" data-n="${E(t.tu)}">Nghe từ</button><button type="button" data-n="${E(t.vidu)}">Nghe câu</button></div>` : ''}</div></details>`).join('');
}
veTu(); $('tu').onclick = e => { const b = e.target.closest('[data-n]'); if (b) noi(b.dataset.n) };
$('tu-truoc').onclick = () => { boDang = (boDang + bo.length - 1) % bo.length; veTu() }; $('tu-sau').onclick = () => { boDang = (boDang + 1) % bo.length; veTu() };
/* Ôn 10 từ của bộ đang xem, thêm tối đa 3 từ đã sai lần trước */
function onTu() {
  const all = bo.flat(), sai0 = kho.doc('tht-tusai') || [], kho0 = all.filter(t => sai0.includes(t.tu)), ds = tronDs([...bo[boDang], ...tronDs(kho0.filter(t => !bo[boDang].includes(t))).slice(0, 3)]); let i = 0, d = 0, sai = new Set(sai0);
  const dong = () => { $('on').hidden = true; $('tu-hop').hidden = false; $('on-nut').focus() };
  const hoi = () => { const t = ds[i], nguoc = i % 2, S = x => nguoc ? x.tu : x.nghia, kieu = /\s/.test(t.tu) && !t.am, L = tronDs(all.filter(x => x !== t && x.nghia !== t.nghia && (/\s/.test(x.tu) && !x.am) === kieu)).slice(0, 3);
    $('on').innerHTML = `<div class="dau2" style="margin-bottom:10px"><p class="mo nho">Từ ${i + 1}/${ds.length}, đúng ${d}</p><button type="button" class="vuong" id="on-dong" aria-label="Thoát ôn từ">${I('dong')}</button></div><p class="dv-q" ${nguoc ? '' : 'lang="en"'}>${E(nguoc ? t.nghia : t.tu)}</p><div class="dap dv-d on-d">${tronDs([t, ...L]).map(x => `<button type="button" ${nguoc ? 'lang="en"' : ''}>${E(S(x))}</button>`).join('')}</div>`; $('on-dong').onclick = dong; if (!nguoc && noi) noi(t.tu);
    const B = $$('.on-d button', $('on')); B[0].focus({ preventScroll: true }); B.forEach(b => b.onclick = () => { if (B[0].disabled) return; const ok = b.textContent === S(t); if (ok) { d++; sai.delete(t.tu) } else { b.className = 'sai'; sai.add(t.tu) } B.forEach(x => { if (x.textContent === S(t)) x.className = 'dung'; x.disabled = true }); setTimeout(() => { if ($('on').hidden) return; ++i < ds.length ? hoi() : xong() }, ok ? 550 : 1700) }) };
  const xong = () => { kho.ghi('tht-tusai', [...sai].slice(-40)); if (d >= 8) thuong('tu-vung'); $('on').innerHTML = `<div class="kqua" role="status" style="margin:18px 0"><strong>${d}/${ds.length}</strong><p>${sai.size ? 'Những từ sai sẽ được hỏi lại ở lượt sau.' : 'Không còn từ nào cần ôn lại.'}</p></div><div class="goi"><button type="button" class="nut" id="on-lai">Ôn tiếp</button><button type="button" class="nut v" id="on-dong">Về 10 từ hôm nay</button></div>`; $('on-lai').onclick = onTu; $('on-dong').onclick = dong };
  $('tu-hop').hidden = true; $('on').hidden = false; hoi();
}
$('on-nut').onclick = onTu;
/* Trình chiếu: phóng một khối ra kín màn hình; iPhone không có toàn màn hình thật nên vẫn phủ kín trang */
let dangChieu = null, cuonC = 0;
function thoatChieu() {
  if (!dangChieu) return; const e = dangChieu; dangChieu = null; e.classList.remove('chieu'); $$('[data-tro]').forEach(x => { x.inert = false; delete x.dataset.tro }); document.documentElement.classList.remove('co-chieu');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); scrollTo(0, cuonC); const b = e.querySelector('[data-chieu]'); b.textContent = 'Trình chiếu'; b.focus({ preventScroll: true });
}
$$('[data-chieu]').forEach(b => b.onclick = () => {
  const e = $(b.dataset.chieu); if (dangChieu) return thoatChieu(); cuonC = scrollY; dangChieu = e; for (let n = e; n !== document.body; n = n.parentElement) [...n.parentElement.children].forEach(x => { if (x !== n && !x.inert && x.id !== 'toast' && x.tagName !== 'SCRIPT') { x.inert = true; x.dataset.tro = '' } });
  e.classList.add('chieu'); document.documentElement.classList.add('co-chieu'); b.textContent = 'Thoát'; e.scrollTop = 0; thuong('may-chieu');
  document.documentElement.requestFullscreen?.().catch(() => {});
});
addEventListener('keydown', e => { if (e.key === 'Escape' && dangChieu) thoatChieu() }); document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) thoatChieu() });
/* Công cụ trên lớp */
$$('#cc-chon button').forEach(b => b.onclick = () => { chonNut($('cc-chon'), b); ['cc-gio','cc-ten','cc-nhom','cc-diem'].forEach(x => $(x).hidden = x !== b.dataset.c); if (b.dataset.c === 'cc-nhom') ttNhom() });
let gTong = 300, gCon = 300e3, gHet = 0, gId = 0, amCtx = null;
const veGio = () => { const s = Math.ceil(gCon / 1000); $('gio').textContent = `${String(Math.floor(s / 60)).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`; $('gio').classList.toggle('het', s <= 10 && s < gTong) };
const dungGio = () => { clearInterval(gId); gId = 0; $('gio-chay').textContent = gCon > 0 && gCon < gTong * 1000 ? 'Tiếp tục' : 'Bắt đầu' };
const datGio = p => { gTong = p * 60; gCon = gTong * 1000; dungGio(); veGio() };
function chuong() { try { for (let i = 0; i < 3; i++) { const o = amCtx.createOscillator(), g = amCtx.createGain(), t = amCtx.currentTime + i * .45; o.frequency.value = 880; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .4); o.connect(g).connect(amCtx.destination); o.start(t); o.stop(t + .42) } } catch {} }
$$('#gio-chon button').forEach(b => b.onclick = () => { chonNut($('gio-chon'), b); datGio(+b.dataset.p) });
$('gio-lai').onclick = () => datGio(gTong / 60);
$('gio-chay').onclick = () => {
  if (gId) return dungGio(); if (gCon <= 0) gCon = gTong * 1000;
  try { amCtx ||= new (window.AudioContext || window.webkitAudioContext)(); amCtx.resume() } catch {}
  gHet = Date.now() + gCon; $('gio-chay').textContent = 'Tạm dừng';
  gId = setInterval(() => { gCon = Math.max(0, gHet - Date.now()); veGio(); if (!gCon) { dungGio(); chuong(); toast('Hết giờ!') } }, 200);
};
$('ten-ds').value = kho.doc('tht-ten') || ''; let daGoi = [];
$('ten-ds').oninput = () => { kho.ghi('tht-ten', $('ten-ds').value); daGoi = [] };
$('ten-lai').onclick = () => { daGoi = []; $('ten-ra').textContent = '' };
$('ten-goi').onclick = () => {
  const ds = $('ten-ds').value.split('\n').map(x => x.trim()).filter(Boolean).map((t,i) => [t,i]); if (!ds.length) { $('ten-ds').focus(); return toast('Nhập vài cái tên trước đã') }
  let con = ds.filter(x => !daGoi.includes(x[1])); if (!con.length) { daGoi = []; con = ds; toast('Đã gọi hết, bắt đầu lượt mới') }
  const ai = con[Math.floor(Math.random() * con.length)]; daGoi.push(ai[1]); let n = it.matches ? 0 : 12; $('ten-goi').disabled = true;
  const q = () => { if (n-- > 0) { $('ten-ra').textContent = ds[Math.floor(Math.random() * ds.length)][0]; setTimeout(q, 40 + (12 - n) * 9) } else { $('ten-ra').textContent = ai[0]; $('ten-goi').disabled = false } }; q();
};
/* Chia nhóm: dùng chung danh sách tên với mục Gọi tên */
const dsTen = () => $('ten-ds').value.split('\n').map(x => x.trim()).filter(Boolean); let soNhom = 4, nhomRa = [];
const ttNhom = () => { const n = dsTen().length; $('nh-so').textContent = soNhom; $('nh-tt').textContent = n ? `Có ${n} tên, mỗi nhóm ${n % soNhom ? `${Math.floor(n / soNhom)} đến ${Math.ceil(n / soNhom)}` : n / soNhom} bạn.` : 'Chưa có tên nào. Bấm Sửa danh sách tên để nhập.' };
const veNhom = () => { $('nh-ra').innerHTML = nhomRa.map((g, i) => `<section><h3>Nhóm ${i + 1}</h3><ul>${g.map(t => `<li>${E(t)}</li>`).join('')}</ul></section>`).join(''); $('nh-chep').hidden = !nhomRa.length };
const doiNhom = h => { soNhom = Math.min(12, Math.max(2, soNhom + h)); nhomRa = []; ttNhom(); veNhom() }; $('nh-bot').onclick = () => doiNhom(-1); $('nh-them').onclick = () => doiNhom(1);
$('nh-sua').onclick = () => { $('cc-chon').querySelector('[data-c=cc-ten]').click(); $('ten-ds').focus() };
$('nh-chia').onclick = () => { const d = tronDs(dsTen()); if (!d.length) return $('nh-sua').click(); if (d.length < soNhom) return toast(`Chỉ có ${d.length} tên, hãy bớt số nhóm`); nhomRa = Array.from({ length: soNhom }, (_, i) => d.filter((_, j) => j % soNhom === i)); veNhom() };
$('nh-chep').onclick = async () => toast(await chep(nhomRa.map((g, i) => `Nhóm ${i + 1}: ${g.join(', ')}`).join('\n')) ? 'Đã chép danh sách nhóm' : 'Chưa chép được');
/* Bảng điểm: lưu trên máy này nên tải lại trang vẫn còn */
const MD = ['#F5C542','#7FB2FF','#FF7C98','#4FD6A5','#FFA05F','#C9A6FF']; let BD = kho.doc('tht-diem') || [{ t: 'Đội 1', d: 0 }, { t: 'Đội 2', d: 0 }];
const luuBD = () => kho.ghi('tht-diem', BD), dauBD = () => { const m = Math.max(...BD.map(x => x.d)); $$('#bd-ds>div').forEach((e, i) => { e.classList.toggle('nhat', m > 0 && BD[i].d === m); e.querySelector('output').textContent = BD[i].d }) };
function veBD() {
  $('bd-ds').innerHTML = BD.map((x, i) => `<div style="--d:${MD[i]}"><input type="text" value="${E(x.t)}" maxlength="20" aria-label="Tên đội ${i + 1}" data-i="${i}"><output aria-label="Điểm ${E(x.t)}"></output><p>${[-1, 1, 5].map(n => `<button type="button" data-i="${i}" data-n="${n}" aria-label="${n < 0 ? 'Trừ 1' : 'Cộng ' + n} điểm cho đội ${i + 1}">${n < 0 ? '−1' : '+' + n}</button>`).join('')}</p></div>`).join(''); dauBD(); $('bd-them').disabled = BD.length > 5; $('bd-bot').disabled = BD.length < 3;
}
veBD(); $('bd-ds').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { BD[b.dataset.i].d += +b.dataset.n; luuBD(); dauBD() } }; $('bd-ds').oninput = e => { if (e.target.dataset.i) { BD[e.target.dataset.i].t = e.target.value; luuBD() } };
$('bd-them').onclick = () => { BD.push({ t: `Đội ${BD.length + 1}`, d: 0 }); luuBD(); veBD() }; $('bd-bot').onclick = () => { BD.pop(); luuBD(); veBD() };
let diemCu = null; $('bd-lai').onclick = e => { if (diemCu) { BD.forEach((x, i) => x.d = diemCu[i] || 0); diemCu = null } else { if (!BD.some(x => x.d)) return; diemCu = BD.map(x => x.d); BD.forEach(x => x.d = 0); setTimeout(() => { diemCu = null; $('bd-lai').textContent = 'Đặt về 0' }, 6000) } e.currentTarget.textContent = diemCu ? 'Hoàn tác' : 'Đặt về 0'; luuBD(); dauBD() };
/* TikTok, kệ gợi ý */
if (C.mangXaHoi.tiktok) { $('kenh').href = C.mangXaHoi.tiktok; $('kenh').target = '_blank'; $('kenh').rel = 'noopener' } else $('kenh').hidden = true;
const NEN = [
 `<path d="M18 168Q70 6 132 116" stroke="#FFD54A" stroke-width="3" stroke-dasharray="2 9"/><circle cx="132" cy="116" r="15" stroke="#fff" stroke-width="2.500"/><path d="m132 109 6 4.500-2.300 7h-7.400l-2.300-7z" fill="#fff" stroke="none"/><path d="M0 168H160" stroke="#E3D3E6" stroke-width="1.500"/>`,
 `<rect x="22" y="52" width="116" height="76" rx="4" stroke="#fff" stroke-width="2.500"/><path d="M36 74h34M36 88h22" stroke="#E3D3E6" stroke-width="2.500"/><path d="M84 112l16-34 20 34z" stroke="#FFD54A" stroke-width="2.500"/><path d="M52 128l-10 40M108 128l10 40" stroke="#E3D3E6" stroke-width="1.500"/>`,
 `<path d="M48 42 28 56l-10 30 20 8v70h84V94l20-8-10-30-20-14q-32 24-64 0z" stroke="#fff" stroke-width="2.500"/><path d="M58 50v114M80 56v108M102 50v114" stroke="#FFD54A" stroke-width="2.500"/>`,
 `<path d="M18 168V88l62-38 62 38v80zM64 168v-38h32v38M36 104h18v18H36zM106 104h18v18h-18z" stroke="#fff" stroke-width="2.500"/><path d="M80 50V24h24l-6 7 6 7H80" stroke="#FFD54A" stroke-width="2.500"/>`];

$('tt').innerHTML = C.tiktok.map((v,i) => `<a class="bia" ${lk(v.link || C.mangXaHoi.tiktok)}><div class="art">${v.anh ? `<img src="${E(v.anh)}" alt="" loading="lazy">` : `<svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NEN[i % 4]}</svg>`}</div><b>${E(v.ten)}</b><span class="mo nho">${E(v.chuDe)}</span></a>`).join('');
const HINH = {
 sach:`<rect width="160" height="120" fill="#cfe0f5"/><ellipse cx="82" cy="104" rx="50" ry="6" fill="#93add0"/><path d="M48 18h60q6 0 6 6v76H54q-6 0-6-6z" fill="#004D98"/><path d="M48 94q0-8 8-8h58v14H56q-8 0-8-6z" fill="#fff"/><path d="M48 18h9v68q-9 0-9 8z" fill="#00376d"/><path d="M70 66l14-28 14 28z" fill="none" stroke="#EDBB00" stroke-width="4" stroke-linejoin="round"/>`,
 thuoc:`<rect width="160" height="120" fill="#fbe7b0"/><path d="M24 100V30l70 70zM42 84h16L42 68z" fill="#A50044" fill-rule="evenodd"/><path d="M108 22l-18 76M108 22l22 76" stroke="#33486f" stroke-width="7" stroke-linecap="round"/><path d="M97 70q12 7 25 0" fill="none" stroke="#33486f" stroke-width="4"/><circle cx="108" cy="22" r="8" fill="#EDBB00" stroke="#33486f" stroke-width="3"/>`,
 giay:`<rect width="160" height="120" fill="#f5d3df"/><ellipse cx="82" cy="98" rx="58" ry="6" fill="#d9a3b6"/><path d="M28 38q14 10 30 2l28 24q14 8 38 10 14 3 12 16H30q-8-26-2-52z" fill="#A50044"/><path d="M28 80h108q2 10-4 10H32q-4-2-4-10z" fill="#fff"/><path d="m62 50 10-8M71 58l10-8M81 65l9-8" stroke="#EDBB00" stroke-width="4" stroke-linecap="round"/><path d="M38 90h9v7h-9zM58 90h9v7h-9zM102 90h9v7h-9zM120 90h9v7h-9z" fill="#33486f"/>`,
 bong:`<rect width="160" height="120" fill="#cdebd9"/><ellipse cx="80" cy="104" rx="40" ry="6" fill="#92c4a8"/><circle cx="80" cy="60" r="42" fill="#fff"/><path d="M80 18a42 42 0 0 1 0 84q30-14 30-44T80 18z" fill="#d7dfec"/><path d="m80 44 16 11-6 19H70l-6-19z" fill="#004D98"/><path d="M80 44V19M96 55l24-9M90 74l14 21M70 74 56 95M64 55l-24-9" stroke="#A50044" stroke-width="4"/>`};
const hang = C.affiliate.filter(p => p.link); $('k-ke').hidden = !hang.length; $('k-tt').classList.toggle('hep', !!hang.length);
$('ke').innerHTML = hang.map(p => `<div class="sp"><div class="hinh">${p.anh ? `<img src="${E(p.anh)}" alt="" loading="lazy">` : `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${HINH[p.hinh] || HINH.sach}</svg>`}</div><p><b>${E(p.ten)}</b><br><span class="mo nho">${E(p.nhom)}</span></p><a class="nut v" ${lk(p.link)} aria-label="Xem ngay ${E(p.ten)}">Xem ngay</a></div>`).join('');

/* ───── My Music ───── */
const A = new Audio(); A.preload = 'none';
const NH = { ds: C.nhac.map(b => ({ ...b, src: `nhac/${b.ma}.mp3` })), may: [], bai: null, chay: false, pl: kho.doc('tht-pl') || 'tat', tron: false, lap: false, tim: kho.doc('tht-tim') || [], song: null, pcm: null, so: 0 };
const PL = { tat: ['Tất cả', () => NH.ds, ''], em: ['Tập trung', () => NH.ds.filter(b => b.loai === 'em'), 'Nhịp vừa, hợp lúc soạn bài và chấm bài.'], soi: ['Vào trận', () => NH.ds.filter(b => b.loai === 'soi'), 'Nhịp nhanh, hợp lúc chơi và thi đấu.'], tim: ['Bài đã thích', () => [...NH.ds, ...NH.may].filter(b => NH.tim.includes(b.ma)), 'Lưu trên máy của bạn.'], may: ['Trong máy', () => NH.may, 'Nhạc mở từ máy của bạn, không tải lên đâu cả.'] };
const phut = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2,'0')}` : '0:00';
/* Bìa: đường cong r = cos(p/q · θ) với ba số riêng của từng bài */
function veBia(c, b) {
  const x = c.getContext('2d'), w = c.width, [p,q,v] = b.hinh, r = w * .4; x.fillStyle = b.mau; x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(6,9,19,.82)'; if (v) { x.beginPath(); x.arc(w/2, w/2, w * .46, 0, 7); x.fill() } else x.fillRect(0, 0, w, w);
  x.beginPath(); for (let i = 0; i <= 900; i++) { const t = i / 900 * Math.PI * 2 * q, k = r * Math.cos(p / q * t); x.lineTo(w/2 + k * Math.cos(t), w/2 + k * Math.sin(t)) } x.strokeStyle = b.mau; x.lineWidth = Math.max(1, w / 80); x.stroke();
}
NH.bai = [...NH.ds].find(b => b.ma === kho.doc('tht-bai')) || null;
function chonBia() { const b = NH.bai || NH.ds[0]; $('dang-ten').textContent = b.ten; $('dang-ng').textContent = b.nguoi; $('dang-ab').textContent = b.album + (b.ghi ? `, ${b.ghi.toLowerCase()}` : ''); $('t-het').textContent = phut(A.duration || b.dai) }
/* Giải mã một bản tần số thấp để vẽ sóng và phổ; tiếng vẫn phát qua thẻ audio nên khóa màn hình iPhone nhạc không tắt */
async function docSong(b) {
  const l = ++NH.so; NH.song = NH.pcm = null; veSongAm();
  try {
    const bf = await (await fetch(b.src)).arrayBuffer(), O = window.OfflineAudioContext || window.webkitOfflineAudioContext, d = await new O(1, 1, 22050).decodeAudioData(bf); if (l !== NH.so) return;
    const p = d.getChannelData(0), n = 120, s = Math.floor(p.length / n), g = []; for (let i = 0; i < n; i++) { let m = 0; for (let j = i * s; j < (i + 1) * s; j += 7) m += p[j] * p[j]; g.push(Math.sqrt(m / (s / 7))) }
    const mx = Math.max(...g) || 1; NH.song = g.map(x => x / mx); NH.pcm = p; NH.hz = d.sampleRate; veSongAm(); chayHinh();
  } catch {}
}
let nghe = 0, mocNghe = 0;
function phat(b) {
  const moi = NH.bai !== b || !A.src; NH.bai = b;
  if (moi) { A.src = b.src; nghe = 0; if (!b.may) kho.ghi('tht-bai', b.ma); docSong(b); veBia($('mini').querySelector('canvas'), b); $('mini-ten').textContent = b.ten; $('mini-ng').textContent = b.nguoi; chonBia();
    if ('mediaSession' in navigator) { const c = document.createElement('canvas'); c.width = c.height = 512; veBia(c, b); try { navigator.mediaSession.metadata = new MediaMetadata({ title: b.ten, artist: b.nguoi, album: b.album, artwork: [{ src: c.toDataURL('image/png'), sizes: '512x512', type: 'image/png' }] }) } catch {} } }
  $('mini').hidden = false; document.body.classList.add('co-mini');
  A.play().catch(e => { if (e.name === 'AbortError') return; NH.chay = false; if (e.name === 'NotAllowedError') return veNut(); A.removeAttribute('src'); veNut(); toast(b.may ? 'Trình duyệt không đọc được định dạng này' : 'Chưa phát được bài này. Kiểm tra mạng rồi thử lại.') });
}
const hang0 = () => { const d = PL[NH.pl][1](); return d.length ? d : NH.ds };
function nhay(h, tuDong) { const d = hang0(), i = d.indexOf(NH.bai); let j; if (NH.tron && d.length > 1) do j = Math.floor(Math.random() * d.length); while (j === i); else j = (i + h + d.length) % d.length; if (i < 0) j = 0; if (d[j] === NH.bai) A.currentTime = 0; phat(d[j]) }
const phatDung = () => NH.chay ? A.pause() : phat(NH.bai || hang0()[0]);
const lui = () => { if (A.currentTime > 3) A.currentTime = 0; else nhay(-1) };
function veNut() { [['p-phat'],['mini-phat']].forEach(([k]) => { $(k).innerHTML = I(NH.chay ? 'dung' : 'phat'); $(k).setAttribute('aria-label', NH.chay ? 'Tạm dừng' : 'Phát') }); $$('.bai').forEach(e => e.classList.toggle('dang', e.dataset.ma === NH.bai?.ma)); if ('mediaSession' in navigator) navigator.mediaSession.playbackState = NH.chay ? 'playing' : 'paused' }
A.onplay = () => { NH.chay = true; mocNghe = A.currentTime; veNut(); chayHinh() }; A.onpause = () => { NH.chay = false; veNut() };
A.onended = () => { if (nghe > .85 * A.duration) thuong('nghe'); nghe = 0; if (NH.lap) { A.currentTime = 0; A.play() } else nhay(1, true) };
A.onloadedmetadata = () => { $('t-het').textContent = phut(A.duration) };
A.ontimeupdate = () => { const d = A.currentTime - mocNghe; if (d > 0 && d < 1.5) nghe += d; mocNghe = A.currentTime; const p = A.duration ? A.currentTime / A.duration : 0; $('mini').querySelector('i').style.transform = `scaleX(${p})`; if (dang === 'am-nhac') { $('t-nay').textContent = phut(A.currentTime); $('tua-c').setAttribute('aria-valuenow', Math.round(p * 100)); $('tua-c').setAttribute('aria-valuetext', `${phut(A.currentTime)} trên ${phut(A.duration)}`); veSongAm() } };
if ('mediaSession' in navigator) Object.entries({ play: () => phatDung(), pause: () => A.pause(), nexttrack: () => nhay(1), previoustrack: lui, seekto: e => { A.currentTime = e.seekTime } }).forEach(([k,f]) => { try { navigator.mediaSession.setActionHandler(k, f) } catch {} });
$('p-phat').onclick = $('mini-phat').onclick = phatDung; $('p-sau').onclick = $('mini-sau').onclick = () => nhay(1); $('p-truoc').onclick = lui;
$('p-tron').onclick = e => { NH.tron = !NH.tron; e.currentTarget.setAttribute('aria-pressed', NH.tron); toast(NH.tron ? 'Phát ngẫu nhiên' : 'Phát theo thứ tự') };
$('p-lap').onclick = e => { NH.lap = !NH.lap; e.currentTarget.setAttribute('aria-pressed', NH.lap); toast(NH.lap ? 'Lặp lại bài này' : 'Hết bài thì chuyển bài') };
$('mini-tat').onclick = () => { A.pause(); $('mini').hidden = true; document.body.classList.remove('co-mini') };
A.volume = .8; if (A.volume !== .8 || /iP(hone|ad|od)/.test(navigator.userAgent)) $('am').hidden = true; $('am-l').oninput = e => { A.volume = +e.target.value };
function veSongAm() {
  if (dang !== 'am-nhac') return; const c = $('tua-c'), x = c.getContext('2d'), w = c.width, h = c.height, n = 120, p = A.duration ? A.currentTime / A.duration : 0, s = mau('--s'), v = mau('--vien2'); x.clearRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const k = NH.song ? Math.max(.05, NH.song[i]) : .05; x.fillStyle = i / n < p ? s : v; x.fillRect(i * w / n + 1, h/2 - k * h * .46, w / n - 3, k * h * .92) }
}
const tua = e => { const r = $('tua-c').getBoundingClientRect(), p = Math.min(.999, Math.max(0, (e.clientX - r.left) / r.width)); if (!A.src) phat(NH.bai || NH.ds[0]); if (A.duration) A.currentTime = p * A.duration; else A.addEventListener('loadedmetadata', () => { A.currentTime = p * A.duration }, { once: true }) };
{ let k = false; const c = $('tua-c'); c.onpointerdown = e => { k = true; c.setPointerCapture(e.pointerId); tua(e) }; c.onpointermove = e => { if (k) tua(e) }; c.onpointerup = c.onpointercancel = () => { k = false }; c.onkeydown = e => { const h = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (h && A.duration) { e.preventDefault(); A.currentTime = Math.min(A.duration - .1, Math.max(0, A.currentTime + h)) } } }
/* Phổ âm vẽ trong tọa độ cực: góc là cao độ, bán kính là độ lớn */
const FN = 1024, fr = new Float32Array(FN), fi = new Float32Array(FN), cua = Float32Array.from({ length: FN }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / (FN - 1))), muc = new Float32Array(48);
function fft() {
  for (let i = 1, j = 0; i < FN; i++) { let b = FN >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const t = fr[i]; fr[i] = fr[j]; fr[j] = t } }
  for (let l = 2; l <= FN; l <<= 1) { const g = -2 * Math.PI / l, cr = Math.cos(g), ci = Math.sin(g); for (let i = 0; i < FN; i += l) { let a = 1, b = 0; for (let k = 0; k < l / 2; k++) { const u = i + k, v = u + l / 2, x = fr[v] * a - fi[v] * b, y = fr[v] * b + fi[v] * a; fr[v] = fr[u] - x; fi[v] = fi[u] - y; fr[u] += x; fi[u] += y; const t = a * cr - b * ci; b = a * ci + b * cr; a = t } } }
}
let rafH = 0, quayH = 0;
function hinh() {
  rafH = 0; if (dang !== 'am-nhac' || document.hidden) return; const c = $('song-hinh'), x = c.getContext('2d'), w = c.width, b = NH.bai || NH.ds[0], m = w / 2; x.clearRect(0, 0, w, w);
  if (NH.chay && NH.pcm) { const o = Math.floor(A.currentTime * NH.hz); for (let i = 0; i < FN; i++) { fr[i] = (NH.pcm[o + i] || 0) * cua[i]; fi[i] = 0 } fft() } else { fr.fill(0); fi.fill(0) }
  let song = 0; for (let i = 0; i < 48; i++) { const a = Math.floor(2 * 1.105 ** i), z = Math.max(a + 1, Math.floor(2 * 1.105 ** (i + 1))); let v = 0; for (let j = a; j < z; j++) v = Math.max(v, Math.hypot(fr[j], fi[j])); v = Math.min(1, Math.log10(1 + v * (.5 + i / 24)) / 1.9); muc[i] = Math.max(v, muc[i] * .9 - .004, 0); song += muc[i] }
  const nen = w * .235, dai = w * .235, P = i => { const k = i % 96, v = muc[k < 48 ? k : 95 - k], t = -Math.PI / 2 + i / 96 * Math.PI * 2, r = nen + 10 + v * dai; return [m + r * Math.cos(t), m + r * Math.sin(t)] };
  x.beginPath(); for (let i = 0; i <= 96; i++) { const a = P(i), z = P(i + 1); if (!i) x.moveTo((a[0]+z[0])/2, (a[1]+z[1])/2); else x.quadraticCurveTo(a[0], a[1], (a[0]+z[0])/2, (a[1]+z[1])/2) } x.closePath(); x.globalAlpha = .2; x.fillStyle = b.mau; x.fill(); x.globalAlpha = 1; x.strokeStyle = b.mau; x.lineWidth = 4; x.stroke();
  x.save(); x.translate(m, m); if (NH.chay && !it.matches) quayH += .004; x.rotate(quayH); x.beginPath(); x.arc(0, 0, nen, 0, 7); x.clip(); if (hinh.b !== b) { hinh.b = b; hinh.c ||= Object.assign(document.createElement('canvas'), { width: 360, height: 360 }); veBia(hinh.c, b) } x.drawImage(hinh.c, -nen, -nen, nen * 2, nen * 2); x.restore();
  if (NH.chay ? !it.matches : song > .02) rafH = requestAnimationFrame(hinh);
}
const chayHinh = () => { if (!rafH) rafH = requestAnimationFrame(hinh) };
function veDS() {
  $('pl').innerHTML = Object.entries(PL).filter(([k]) => k !== 'may' || NH.may.length).map(([k,v]) => `<button type="button" data-pl="${k}" aria-pressed="${k === NH.pl}">${v[0]}</button>`).join(''); const d = PL[NH.pl][1](); $('pl-ghi').textContent = PL[NH.pl][2];
  $('ds-nhac').innerHTML = d.map(b => `<div class="bai" data-ma="${E(b.ma)}"><button type="button" class="choi" aria-label="Phát ${E(b.ten)}"><canvas width="112" height="112"></canvas><span><b>${E(b.ten)}</b><span class="mo nho">${E(b.nguoi)}</span></span><span class="mo nho an-nho">${E(b.album)}${b.ghi ? `<br>${E(b.ghi)}` : ''}</span><span class="mo nho an-nho">${b.dai ? phut(b.dai) : ''}</span></button><button type="button" class="vuong tim" aria-label="Thích ${E(b.ten)}" aria-pressed="${NH.tim.includes(b.ma)}">${I('tim2')}</button></div>`).join('') || '<p class="trong">Chưa có bài nào. Chạm vào trái tim cạnh một bài để thêm vào đây.</p>';
  $$('#ds-nhac .bai').forEach((e,i) => veBia(e.querySelector('canvas'), d[i])); veNut();
}
$('pl').onclick = e => { const b = e.target.closest('button'); if (b) { NH.pl = b.dataset.pl; if (NH.pl !== 'may') kho.ghi('tht-pl', NH.pl); veDS(); document.querySelector(`[data-pl="${NH.pl}"]`).focus() } };
$('ds-nhac').onclick = e => { const r = e.target.closest('.bai'); if (!r) return; const b = [...NH.ds, ...NH.may].find(x => x.ma === r.dataset.ma), t = e.target.closest('.tim'); if (t) { NH.tim = NH.tim.includes(b.ma) ? NH.tim.filter(x => x !== b.ma) : [...NH.tim, b.ma]; kho.ghi('tht-tim', NH.tim.filter(x => !x.startsWith('may-'))); if (NH.pl === 'tim') veDS(); else t.setAttribute('aria-pressed', NH.tim.includes(b.ma)) } else if (b === NH.bai && A.src) phatDung(); else phat(b) };
$('pl-may').onclick = () => $('pl-file').click();
$('pl-file').onchange = e => { const f = [...e.target.files]; e.target.value = ''; if (!f.length) return; const moi = f.map((x,i) => ({ ma: `may-${Date.now()}-${i}`, ten: x.name.replace(/\.[^.]+$/, ''), nguoi: 'Nhạc trong máy', album: 'Trong máy', mau: ['#5B8DEF','#3FB6A8','#E2574C','#D9A520'][(NH.may.length + i) % 4], hinh: [3 + (NH.may.length + i) % 7, 2 + i % 3, i % 2], src: URL.createObjectURL(x), may: true })); NH.may.push(...moi); NH.pl = 'may'; veDS(); phat(moi[0]) };
$('album').innerHTML = [...new Set(NH.ds.map(b => b.album))].map(a => { const d = NH.ds.filter(b => b.album === a); return `<button type="button" class="p" data-a="${E(a)}"><span class="bon">${d.slice(0,4).map(() => '<canvas width="120" height="120"></canvas>').join('')}</span><span><h3>${E(a)}</h3><span class="mo nho">${d.length} bài, ${Math.round(d.reduce((t,b) => t + b.dai, 0) / 60)} phút</span></span></button>` }).join('');
$$('#album button').forEach(e => { const d = NH.ds.filter(b => b.album === e.dataset.a); $$('canvas', e).forEach((c,i) => veBia(c, d[i])); e.onclick = () => { const k = 'a:' + e.dataset.a; PL[k] = [e.dataset.a, () => d, `Album ${e.dataset.a}`]; NH.pl = k; veDS(); phat(d[0]); $('pl-ten').scrollIntoView({ behavior: it.matches ? 'auto' : 'smooth' }) } });
if (!PL[NH.pl]) NH.pl = 'tat';
$('o-ns').hidden = !C.ngheSi.length; $('ngs').innerHTML = C.ngheSi.map(n => `<li><a class="nut v" ${lk(n.link)}>${E(n.ten)}</a></li>`).join('');
$('o-sp').hidden = !C.spotify.length; $('spo').innerHTML = C.spotify.map(u => { const m = /open\.spotify\.com\/(?:intl-\w+\/)?(playlist|album|artist|track)\/(\w+)/.exec(u); return m ? `<iframe title="Spotify" loading="lazy" style="width:100%;height:352px;border:0;border-radius:14px" src="https://open.spotify.com/embed/${m[1]}/${m[2]}" allow="encrypted-media;fullscreen"></iframe>` : '' }).join('');

/* ───── Thang Arena ───── */
$('tam-tro').innerHTML = NH.ds.filter(b => b.album === 'Tám trò chơi').map(b => `<li>${E(b.ghi)}</li>`).join('');
$('pin').oninput = e => { e.target.value = e.target.value.replace(/\D/g, ''); $('pin-loi').textContent = '' };
$('f-pin').onsubmit = e => { e.preventDefault(); const p = $('pin').value; if (!/^\d{6}$/.test(p)) { $('pin-loi').textContent = 'Mã PIN gồm đúng 6 chữ số.'; $('pin').focus(); return } location.href = `https://tahuuthang.github.io/TaThang/#arena=${p}` };
const cham = [[50,75],[112,30],[104,58],[104,92],[112,120],[176,45],[166,75],[176,105],[248,34],[262,75],[248,116]];
const GAME = {
 efootball: { mau:'#FFE600', chu:'#0B1120', art:`<rect width="320" height="150" fill="#1423c8"/><path d="M190 0h130v150H110z" fill="#FFE600"/><path d="M0 118h140M0 98h100M0 78h70" stroke="#5f6cff" stroke-width="6" stroke-linecap="round"/><circle cx="196" cy="76" r="50" fill="#fff"/><path d="M196 26a50 50 0 0 1 0 100q34-18 34-52t-34-48z" fill="#d5dbea"/><path d="m196 56 19 14-7 23h-24l-7-23z" fill="#10173a"/><path d="M196 56V27M215 70l28-10M208 93l16 25M184 93l-16 25M177 70l-28-10" stroke="#10173a" stroke-width="5"/>` },
 fconline: { mau:'#19D68B', chu:'#06251a', art:`<rect width="320" height="150" fill="#0b7a4e"/><path d="M0 0h54v150H0zM107 0h53v150h-53zM213 0h54v150h-54z" fill="#0d8a58"/><path d="M20 12h280v126H20zM160 12v126M20 45h42v60H20zM300 45h-42v60h42z" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.500"/><circle cx="160" cy="75" r="24" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.500"/>${cham.map(([x,y],i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i ? '#A50044' : '#EDBB00'}" stroke="#fff" stroke-width="2.500"/>`).join('')}` },
 lienquan: { mau:'#FF8A3D', chu:'#2a0f00', art:`<rect width="320" height="150" fill="#3a1360"/><circle cx="160" cy="75" r="120" fill="#4f1c80"/><g transform="translate(160 75) scale(1 .56) rotate(45)"><rect x="-82" y="-82" width="164" height="164" rx="14" fill="#1f5a41" stroke="#FF8A3D" stroke-width="4"/><path d="M-62 62V-62H62M-62 62H62V-62M-62 62 62-62" fill="none" stroke="#e8cf9a" stroke-width="13" stroke-linejoin="round"/><path d="M-74 74 74-74" stroke="#4fb3ff" stroke-width="0"/><circle cx="-26" cy="-26" r="15" fill="#FF8A3D"/><circle cx="26" cy="26" r="15" fill="#FF8A3D"/><rect x="-76" y="48" width="28" height="28" rx="5" fill="#2f8dff"/><rect x="48" y="-76" width="28" height="28" rx="5" fill="#ff3d5e"/></g>` } };


$('game').innerHTML = C.game.map((g,i) => { const k = GAME[g.kieu] || GAME.efootball, dl = [[g.nhan1, g.gt1], [g.nhan2, g.gt2], ['ID', g.id]].filter(x => x[1]);
  return `<article class="game" style="--g:${k.mau}"><svg viewBox="0 0 320 150" aria-hidden="true">${k.art}</svg><div><div class="ten"><h3>${E(g.ten)}</h3>${g.rank ? `<span class="rank">${E(g.rank)}</span>` : ''}</div>${dl.length ? `<dl>${dl.map(x => `<dt>${E(x[0])}</dt><dd>${E(x[1])}</dd>`).join('')}</dl>` : '<p class="mo">Rank và ID đang được cập nhật.</p>'}${g.id ? `<button type="button" id="id-${i}" class="nut">${I('chep')}Copy ID In-game</button>` : ''}</div></article>` }).join('');
C.game.forEach((g,i) => $('id-' + i) && ($('id-' + i).onclick = async () => toast(await chep(g.id) ? 'Đã sao chép ID!' : 'Không sao chép được, hãy giữ vào ID để chép')));

/* ───── My Collection ───── */
const AO = (s, so, m) => `<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" fill="${m}"/><clipPath id="ao${so}${s.length}"><path d="M118 34 70 56l-24 52 34 14v76h160v-76l34-14-24-52-48-22q-42 34-84 0z"/></clipPath><g clip-path="url(#ao${so}${s.length})">${s}</g><text x="160" y="156" text-anchor="middle" font-family="BVP,sans-serif" font-weight="800" font-size="84" fill="${so === 'b' ? '#FFD54A' : '#0C1B3A'}">10</text></svg>`;
const doc = (a, b) => `<rect width="320" height="220" fill="${b}"/>` + [40,96,152,208,264].map(x => `<rect x="${x}" width="28" height="220" fill="${a}"/>`).join('');
const DT = `<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" fill="#F5C542"/><path d="M40 110h240M160 20v180" stroke="#0C1B3A" stroke-width="2" opacity=".35"/><path d="${Array.from({ length: 181 }, (_, i) => { const t = i / 180 * 2 * Math.PI; return (i ? 'L' : 'M') + (160 + 5.4 * 16 * Math.sin(t) ** 3).toFixed(1) + ' ' + (104 - 5.4 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))).toFixed(1) }).join('')}Z" fill="none" stroke="#A50044" stroke-width="7" stroke-linejoin="round"/></svg>`;
$('ao').innerHTML = [ [AO(doc('#74ACDF','#fff') + ' ', 'a', '#10264A'), 'Argentina', 'Ba ngôi sao và số 10.', 'bong-da'], [AO(doc('#A50044','#004D98'), 'b', '#EDBB00'), 'FC Barcelona', 'Culé từ những mùa giải của Messi.', 'bong-da'], [DT, 'Đường cong Toán học', 'Trái tim này là một phương trình tham số.', 'dau-truong'] ].map(x => `<a class="ao" href="#${x[3]}">${x[0]}<h3>${x[1]}</h3><p class="mo">${x[2]}</p></a>`).join('');
$('o-tb').hidden = !C.thietBi.length; $('tb').innerHTML = C.thietBi.map(t => `<article class="p">${t.anh ? `<img src="${E(t.anh)}" alt="" loading="lazy">` : ''}<h3>${E(t.ten)}</h3><p class="mo">${E(t.mota)}</p></article>`).join('');

/* ───── My Journey ───── */
const veHT = l => { $('ht-ds').innerHTML = C.hanhTrinh.filter(x => !l || x.loai === l).map(x => `<li><time>${E(x.luc)}</time><div><h2>${E(x.ten)}</h2><p>${E(x.mota)}</p></div></li>`).join('') }; veHT('');
$$('#ht-loc button').forEach(b => b.onclick = () => { chonNut($('ht-loc'), b); veHT(b.dataset.l) });
const H = C.caoHoc, coTd = H.phanTram != null; $('ch-ten').textContent = `${H.truong}. ${H.lop}`; $('ch-td').hidden = !coTd;
if (coTd) { $('ch-so').textContent = H.phanTram + '%'; $('ch-thanh').setAttribute('aria-valuenow', H.phanTram); $('ch-thanh').firstChild.style.width = H.phanTram + '%' }
$('ch-chang').innerHTML = H.chang.map((c,i) => { const d = coTd && !c.xong && (i === 0 || H.chang[i-1].xong); return `<li class="${c.xong ? 'xong' : d ? 'dang' : ''}">${E(c.ten)}${c.xong ? '<em>Xong</em>' : d ? '<em>Đang học</em>' : ''}</li>` }).join('');

/* ───── Contact ───── */
const TEN = { facebook:['Facebook','Nhắn tin nhanh nhất'], tiktok:['TikTok','@huuthanggg22'], youtube:['YouTube','Video bài giảng'], email:['Email', C.mangXaHoi.email] }, mx = Object.keys(TEN).filter(k => C.mangXaHoi[k]), dc = k => (k === 'email' ? 'mailto:' : '') + C.mangXaHoi[k];
$('mxh').innerHTML = mx.map(k => `<li><a ${lk(dc(k))}>${I(k)}<span><b>${TEN[k][0]}</b><small class="mo nho">${E(TEN[k][1])}</small></span>${I('ra')}</a></li>`).join('');
$('he').innerHTML = [...C.webCuaMinh.map(w => [w.ten, w.link]), ...mx.map(k => [TEN[k][0], dc(k)])].map(w => `<li><a ${lk(w[1])}>${E(w[0])}</a></li>`).join('');
let ai = ''; $$('#thu-ai button').forEach(b => b.onclick = () => { ai = ai === b.textContent ? '' : b.textContent; $$('#thu-ai button').forEach(x => x.setAttribute('aria-pressed', x.textContent === ai)) });
$('thu-gui').onclick = async () => {
  const nd = $('thu-nd').value.trim(); if (!nd) { $('thu-nd').focus(); return toast('Viết vài chữ trước khi gửi nhé') }
  const fb = C.mangXaHoi.facebook, u = fb.replace(/^https?:\/\/(www\.)?facebook\.com\//, '').replace(/\/$/, ''), c = open('', '_blank'); const ok = await chep(ai ? `Chào Thắng, mình là ${ai.toLowerCase()}. ${nd}` : nd);
  toast(ok ? 'Đã chép tin nhắn, dán vào khung chat nhé' : 'Chưa chép được, hãy chép tay nội dung'); const url = /^[\w.]+$/.test(u) ? 'https://m.me/' + u : fb; if (c) { c.opener = null; c.location = url } else location.href = url;
};
$('chia').onclick = async () => { const u = location.origin + location.pathname; try { if (navigator.share) { await navigator.share({ title: 'THANG – My Digital Universe', url: u }); thuong('lan-toa'); return } } catch (e) { if (e.name === 'AbortError') return } if (await chep(u)) { toast('Đã chép link trang'); setTimeout(() => thuong('lan-toa'), 1200) } else toast('Chưa chép được link') };

/* ───── Tìm nhanh ───── */
let oTN = 0;
const MUC = [ ...KG.map(x => ({ t: x.ten, m: x.mota, a: `href="#${x.k}"`, i: HTinh(x.k) })), ...[['Sút phạt parabol','sut-phat'],['60 giây tính nhanh','tro-60'],['Săn tọa độ','tro-td'],['Cân phương trình','tro-can'],['Hai tam giác bằng nhau','tro-tg'],['Vào phòng bằng mã PIN','vao']].map(x => ({ t: x[0], m: 'Thang Arena', a: `href="#${x[1]}"`, i: I('tro') })), ...[['Vẽ đồ thị hàm số','k-dt'],['Đếm ngược, gọi tên, chia nhóm, bảng điểm','k-cc'],['Từ tiếng Anh hôm nay','k-ta'],['Lịch dạy trong tuần','k-8a2']].map(x => ({ t: x[0], m: 'Thang Sensei', a: `href="#${x[1]}"`, i: I('lop') })), { t: 'Đố vui bóng đá', m: 'Football Universe', a: 'href="#do-vui"', i: I('dau') }, { t: 'Dạy máy vẽ đường thẳng', m: 'My Workspace, AI', a: 'href="#ai"', i: I('toan') },
 ...C.webCuaMinh.map(w => ({ t: w.ten, m: 'Mở web', a: lk(w.link), i: I('ra') })), ...nhom.flatMap(n => C.taiLieu[n].map(t => ({ t: t.ten, m: `${n}, lớp ${t.lop}. ${t.mota}`, a: lk(t.link), i: I('toan') }))), ...NH.ds.map(b => ({ t: b.ten, m: `Phát nhạc, ${b.nguoi}`, b, i: I('phat') })) ];
let loc = [];
function veTN() {
  const q = khongDau($('tn-o').value.trim()); loc = q ? MUC.filter(x => q.split(/\s+/).every(w => khongDau(x.t + ' ' + x.m).includes(w))).slice(0, 30) : MUC.slice(0, 9); oTN = 0;
  $('tn-ds').innerHTML = loc.map((x,i) => { const n = `${x.i}<span><b>${E(x.t)}</b><span class="mo nho">${E(x.m)}</span></span>`; return x.b ? `<button type="button" data-i="${i}">${n}</button>` : `<a ${x.a} data-i="${i}">${n}</a>` }).join('') || '<p class="mo" style="padding:24px 14px">Không thấy mục nào. Thử từ ngắn hơn, ví dụ: tứ giác.</p>'; oDang();
}
const oDang = () => $$('#tn-ds [data-i]').forEach((e,i) => { e.classList.toggle('on', i === oTN); if (i === oTN) e.scrollIntoView({ block: 'nearest' }) });
const moTN = () => { if ($('tn').open) return; $('tn-o').value = ''; $('tn').showModal(); veTN() };
$('nut-tim').onclick = moTN; $('dock-them').onclick = () => { moTN(); $('tn-o').blur() }; $('tn-dong').onclick = () => $('tn').close(); $('tn-o').oninput = veTN;
$('tn').onclick = e => { if (e.target === $('tn')) $('tn').close(); const b = e.target.closest('button[data-i]'); if (b) { $('tn').close(); phat(loc[b.dataset.i].b) } else if (e.target.closest('a[target]')) $('tn').close() };
$('tn').onkeydown = e => { const h = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (h && loc.length) { e.preventDefault(); oTN = (oTN + h + loc.length) % loc.length; oDang() } else if (e.key === 'Enter' && e.target === $('tn-o')) { e.preventDefault(); $$('#tn-ds [data-i]')[oTN]?.click() } };
addEventListener('keydown', e => { if (dangChieu) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); moTN() } else if (e.key === '/' && !e.target.closest('input,textarea,dialog')) { e.preventDefault(); moTN() } });

theoHash(); veNut();
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
/* Mở thẳng một bài từ widget: #bai-<ma>. Safari chặn tự phát thì bài vẫn chọn sẵn, chỉ cần bấm nút phát */
const baiHash = () => { const b = NH.ds.find(x => 'bai-' + x.ma === decodeURIComponent(location.hash.slice(1))); if (b && !(b === NH.bai && NH.chay)) phat(b) };
baiHash(); addEventListener('hashchange', baiHash);
}
