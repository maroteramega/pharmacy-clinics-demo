/* Customer profile: collected once per device, prefills orders and bookings, saved as the customer record. */
import { db, doc, setDoc, serverTimestamp } from './app-live.js';

const KEY = window.__PROFILE_KEY = "profileB";
const $ = id => document.getElementById(id);

const CSS = `
.pf-ov{position:fixed;inset:0;background:rgba(0,0,0,.66);z-index:120;display:none;place-items:center;padding:16px}
.pf-ov.on{display:grid}
.pf{background:var(--surf);border:1px solid var(--line);border-radius:20px;padding:20px;width:min(430px,100%);max-height:92vh;overflow:auto;color:var(--txt);font-family:inherit}
.pf h3{margin:0 0 4px;font-size:18px}
.pf p.sub{color:var(--mut);font-size:12.5px;margin:0 0 14px}
.pf label{display:block;font-size:12.5px;color:var(--mut);margin:10px 0 5px}
.pf input,.pf select{width:100%;min-height:46px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--surf2);color:var(--txt);font:inherit;outline:none}
.pf input:focus,.pf select:focus{border-color:var(--accent-line)}
.pf .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pf .seg{display:flex;gap:8px}
.pf .seg button{flex:1;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surf2);color:var(--txt-2);font-weight:600;font-size:13.5px}
.pf .seg button.on{border-color:var(--accent);background:var(--accent-soft);color:var(--accent);font-weight:700}
.pf .row{display:flex;gap:8px;margin-top:16px}
.pf .save{flex:1;min-height:50px;border-radius:14px;background:var(--accent);color:var(--accent-ink);font-weight:800;font-size:15px}
.pf .later{min-height:50px;padding:0 16px;border-radius:14px;border:1px solid var(--line);color:var(--mut);font-size:13.5px}
.pf .err{color:var(--st-cancel);font-size:12px;margin:6px 0 0;display:none}
.pf .err.on{display:block}
.pf-btn{width:44px;height:44px;border-radius:14px;border:1px solid var(--line);background:var(--surf);display:grid;place-items:center;color:var(--accent);cursor:pointer}
`;

function normPhone(v){
  let d=(v||'').replace(/\D/g,'');
  if(d.startsWith('002')) d=d.slice(2);
  if(d.startsWith('20')) d='0'+d.slice(2);
  return d;
}
function read(){
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){ return null; }
}
function write(p){
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch(e){}
}
function valid(p){
  return p && (p.name||'').trim().length >= 2
    && /^01[0125]\d{8}$/.test(normPhone(p.phone))
    && Number(p.age) >= 1 && Number(p.age) <= 120
    && (p.gender === 'ذكر' || p.gender === 'أنثى')
    && (p.area||'').trim().length >= 2;
}

let GENDER = '';

function build(){
  if ($('pfOverlay')) return;
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  const ov = document.createElement('div');
  ov.className = 'pf-ov'; ov.id = 'pfOverlay';
  ov.innerHTML = `
    <div class="pf" role="dialog" aria-modal="true">
      <h3 id="pfTitle">بياناتك</h3>
      <p class="sub" id="pfSub">بنحتاجها مرة واحدة بس، وبعدها بتتكتب تلقائي في طلباتك وحجوزاتك.</p>
      <label for="pfName">الاسم</label>
      <input id="pfName" type="text" autocomplete="name" placeholder="الاسم">
      <label for="pfPhone">الموبايل</label>
      <input id="pfPhone" type="tel" inputmode="numeric" maxlength="11" placeholder="01xxxxxxxxx">
      <div class="two">
        <div><label for="pfAge">السن</label><input id="pfAge" type="number" inputmode="numeric" min="1" max="120" placeholder="مثال: 24"></div>
        <div><label>النوع</label>
          <div class="seg" id="pfGender"><button data-g="ذكر">ذكر</button><button data-g="أنثى">أنثى</button></div>
        </div>
      </div>
      <label for="pfArea">ساكن فين</label>
      <input id="pfArea" type="text" placeholder="المنطقة أو العنوان">
      <p class="err" id="pfErr">كمّل البيانات كلها بشكل صحيح.</p>
      <div class="row">
        <button class="later" id="pfLater">بعدين</button>
        <button class="save" id="pfSave">حفظ</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  $('pfGender').onclick = e => {
    const b = e.target.closest('button[data-g]'); if (!b) return;
    GENDER = b.dataset.g;
    [...$('pfGender').children].forEach(x => x.classList.toggle('on', x === b));
  };
  $('pfSave').onclick = async () => {
    const p = {
      name: $('pfName').value.trim(), phone: normPhone($('pfPhone').value),
      age: Number($('pfAge').value) || 0, gender: GENDER, area: $('pfArea').value.trim()
    };
    if (!valid(p)) { $('pfErr').classList.add('on'); return; }
    $('pfErr').classList.remove('on');
    write(p);
    close();
    try {
      await setDoc(doc(db, 'customers', p.phone), {
        name: p.name, phone: p.phone, age: p.age, gender: p.gender, area: p.area,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch(e) { /* the record is best-effort; the device copy is what the customer sees */ }
    document.dispatchEvent(new CustomEvent('profile:saved', {detail: p}));
  };
  $('pfLater').onclick = close;
}

function open(edit){
  build();
  const p = read() || {};
  $('pfTitle').textContent = edit ? 'بياناتك' : 'أهلاً بيك';
  $('pfSub').textContent = edit ? 'عدّل بياناتك في أي وقت.' : 'بنحتاجها مرة واحدة بس، وبعدها بتتكتب تلقائي في طلباتك وحجوزاتك.';
  $('pfName').value = p.name || '';
  $('pfPhone').value = p.phone || '';
  $('pfAge').value = p.age || '';
  $('pfArea').value = p.area || '';
  GENDER = p.gender || '';
  [...$('pfGender').children].forEach(x => x.classList.toggle('on', x.dataset.g === GENDER));
  $('pfLater').style.display = edit ? 'none' : '';
  $('pfOverlay').classList.add('on');
}
function close(){ const ov = $('pfOverlay'); if (ov) ov.classList.remove('on'); }

function headerButton(){
  const actions = document.querySelector('.hdr-actions');
  if (!actions || document.getElementById('pfBtn')) return;
  const b = document.createElement('button');
  b.id = 'pfBtn'; b.className = 'pf-btn'; b.type = 'button';
  b.setAttribute('aria-label', 'بياناتي');
  b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-3.6 3.9-5.4 7.5-5.4s6.6 1.8 7.5 5.4"/></svg>';
  b.onclick = () => open(true);
  actions.insertBefore(b, actions.firstChild);
}

/* prefill and enforcement on the order and booking forms */
function wireForms(){
  const nameEl = document.getElementById('name');
  const phoneEl = document.getElementById('phone');
  if (!nameEl || !phoneEl) return;
  const p = read();
  if (p) {
    if (!nameEl.value) nameEl.value = p.name || '';
    if (!phoneEl.value) phoneEl.value = p.phone || '';
  }
  /* a submit without a profile asks for it first, once */
  document.querySelectorAll('button.send, #send').forEach(btn => {
    btn.addEventListener('click', e => {
      if (valid(read())) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      open(false);
      document.addEventListener('profile:saved', () => {
        const q = read();
        if (q) { nameEl.value = q.name; phoneEl.value = q.phone; btn.click(); }
      }, { once: true });
    }, true);
  });
}

function boot(){
  headerButton();
  wireForms();
  if (!valid(read()) && !sessionStorage.getItem('pfAsked')) {
    sessionStorage.setItem('pfAsked', '1');
    setTimeout(() => open(false), 600);
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
window.PROFILE = { open: () => open(true), get: read, valid: () => valid(read()) };
