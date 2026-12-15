/* Contact block, footer slots and the floating shortcut menu. Built once, injected on every page. */
(function(){
  var C = window.SITE_CONTACT || {};
  var has = function(v){ return v && String(v).trim().length > 2; };
  var digits = function(v){ return String(v||'').replace(/[^\d]/g,''); };
  var wa  = has(C.whatsapp) ? 'https://wa.me/' + digits(C.whatsapp) : null;
  var fb  = has(C.facebook) ? C.facebook : null;
  var tel = has(C.phone) ? 'tel:' + digits(C.phone) : null;
  var map = has(C.mapUrl) ? C.mapUrl : null;
  var addr = has(C.address) ? C.address : null;

  var css = ''
  + '.ct-row{display:flex;gap:10px;margin:12px 0 0;flex-wrap:wrap}'
  + '.ct-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--surf2);color:var(--txt);font-weight:600;font-size:13px;text-decoration:none}'
  + '.ct-btn svg{width:18px;height:18px}'
  + '.ct-btn.wa{color:#25D366;border-color:#1f5f3f}'
  + '.ct-btn.fb{color:#8AB4F8;border-color:#26456b}'
  + '.ct-btn.pin{color:var(--accent-line-4);border-color:var(--accent-line-3)}'
  + '.ct-btn[aria-disabled="true"]{opacity:.55;color:var(--mut);border-style:dashed}'
  + '.ct-soon{font-size:11.5px;color:var(--mut)}'
  + '.ct-qr{display:flex;align-items:center;gap:12px;margin-top:14px}'
  + '.ct-qr img{width:96px;height:96px;display:block;background:#fff;border-radius:10px;padding:6px;flex:none}'
  + '.ct-qr span{font-size:12px;line-height:1.55;color:var(--mut);max-width:130px}'
  + '.ct-fab{transition:opacity .16s ease,transform .16s ease}'
  + '.ct-fab.ct-hide{opacity:0;transform:translateY(6px);pointer-events:none}'
  + '.ct-fab{position:fixed;inset-inline-start:14px;bottom:calc(104px + env(safe-area-inset-bottom));z-index:60;width:48px;height:48px;border-radius:16px;border:1px solid var(--accent-line-3);background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;box-shadow:0 10px 24px rgba(0,0,0,.45);cursor:pointer}'
  + '.ct-fab svg{width:22px;height:22px}'
  + '.ct-menu{position:fixed;inset-inline-start:14px;bottom:calc(160px + env(safe-area-inset-bottom));z-index:60;width:min(240px,calc(100vw - 28px));background:var(--surf);border:1px solid var(--line);border-radius:16px;box-shadow:0 18px 40px rgba(0,0,0,.5);padding:8px;display:none}'
  + '.ct-menu.on{display:block}'
  + '.ct-menu a,.ct-menu span.off{display:flex;align-items:center;gap:10px;min-height:44px;padding:0 10px;border-radius:11px;font-size:13.5px;text-decoration:none;color:var(--txt)}'
  + '.ct-menu a svg,.ct-menu span.off svg{width:18px;height:18px;flex:none}'
  + '.ct-menu a span,.ct-menu span.off span{white-space:nowrap}'
  + '.ct-menu a:active{background:var(--accent-soft)}'
  + '.ct-menu span.off{color:var(--mut)}'
  + '.ct-menu .ct-hd{font-size:11.5px;color:var(--mut);padding:4px 10px 8px}'
  + '@media(min-width:861px){.ct-fab{bottom:20px}.ct-menu{bottom:76px}}';

  function el(html){ var d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstChild; }
  function ico(name){
    if (name==='wa') return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.1 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1a12 12 0 0 1-5.9-5.2c-.4-.7-.6-1.4-.4-2 .1-.5.7-1.2 1-1.3.3-.1.7-.1.9.1.2.1.9 1.4 1 1.6.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4-.1.6.5.9 1.4 1.7 2.4 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.9c.2.1.3.3.3.5s0 .7-.1.9Z"/></svg>';
    if (name==='fb') return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3h-3.1V9.2c0-.9.3-1.5 1.6-1.5h1.6V5.1C16.4 5 15.5 5 14.5 5c-2.3 0-3.9 1.4-3.9 4v2H8v3h2.6v8h2.9Z"/></svg>';
    if (name==='pin') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
    if (name==='tel') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>';
  }
  function btn(kind, label, href){
    if (href) return '<a class="ct-btn '+kind+'" href="'+href+'" target="_blank" rel="noopener">'+ico(kind)+'<span>'+label+'</span></a>';
    return '<div class="ct-btn '+kind+'" aria-disabled="true" title="يُضاف قريبًا">'+ico(kind)+'<span>'+label+'</span><span class="ct-soon">قريبًا</span></div>';
  }

  function mount(){
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

    var foot = document.querySelector('footer');
    if (foot && !foot.querySelector('.ct-row')){
      var row = el('<div class="ct-row">'+btn('wa','واتساب',wa)+btn('fb','فيسبوك',fb)+btn('pin','الموقع',map)+'</div>');
      foot.appendChild(row);
    }

    if (addr){
      var col = document.querySelector('footer .foot-grid > div') || document.querySelector('footer');
      if (col && !col.querySelector('.ct-addr')){
        var h4 = col.querySelector('h4');
        var p = el('<p class="ct-addr" style="margin:6px 0 0">العنوان: '+addr+'</p>');
        if (h4 && h4.nextSibling) col.insertBefore(p, h4.nextSibling); else col.appendChild(p);
      }
    }



    var page = (location.pathname.split('/').pop()||'').toLowerCase();
    var formPage = (page==='cart.html' || page==='checkout.html' || page==='clinics.html' || page==='orders.html');
    if (formPage) return;

    var fab = el('<button class="ct-fab" type="button" aria-label="تواصل وموقع الصيدلية" aria-expanded="false">'+ico('more')+'</button>');
    var items = ''
      + (map ? '<a href="'+map+'" target="_blank" rel="noopener">'+ico('pin')+'<span>الموقع على الخريطة</span></a>' : '<span class="off">'+ico('pin')+'<span>الموقع — يُضاف قريبًا</span></span>')
      + (fb  ? '<a href="'+fb+'" target="_blank" rel="noopener">'+ico('fb')+'<span>صفحة الفيسبوك</span></a>' : '<span class="off">'+ico('fb')+'<span>فيسبوك — يُضاف قريبًا</span></span>')
      + (wa  ? '<a href="'+wa+'" target="_blank" rel="noopener">'+ico('wa')+'<span>واتساب</span></a>' : '<span class="off">'+ico('wa')+'<span>واتساب — يُضاف قريبًا</span></span>')
      + (tel ? '<a href="'+tel+'">'+ico('tel')+'<span>اتصال</span></a>' : '<span class="off">'+ico('tel')+'<span>اتصال — يُضاف قريبًا</span></span>');
    var menu = el('<div class="ct-menu" role="dialog" aria-label="تواصل سريع"><div class="ct-hd">تواصل مع الصيدلية</div>'+items+'</div>');
    document.body.appendChild(fab); document.body.appendChild(menu);

    function close(){ menu.classList.remove('on'); fab.setAttribute('aria-expanded','false'); }
    function open(){ menu.classList.add('on'); fab.setAttribute('aria-expanded','true'); }
    fab.addEventListener('click', function(e){ e.stopPropagation(); menu.classList.contains('on') ? close() : open(); });
    document.addEventListener('click', function(e){ if (menu.classList.contains('on') && !menu.contains(e.target) && e.target!==fab) close(); });
    document.addEventListener('keydown', function(e){ if (e.key==='Escape') close(); });
    menu.addEventListener('click', function(e){ if (e.target.closest('a')) close(); });

    var host = null;
    var cols = document.querySelectorAll('footer .foot-grid > div');
    for (var i=0;i<cols.length;i++){
      var hh = cols[i].querySelector('h4');
      if (hh && /تواصل/.test(hh.textContent)) { host = cols[i]; break; }
    }
    if (!host) host = document.querySelector('footer .foot-grid > div') || document.querySelector('footer');
    if (host && !host.querySelector('.ct-qr')){
      host.appendChild(el('<div class="ct-qr"><img src="../assets/qr-site.png" width="96" height="96" alt="كود QR لفتح موقع الصيدلية على التليفون" loading="lazy"><span>امسح الكود لفتح الموقع على تليفونك</span></div>'));
    }

    if (foot && 'IntersectionObserver' in window){
      new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          var on = en.isIntersecting;
          fab.classList.toggle('ct-hide', on);
          if (on) close();
        });
      }, {threshold: 0.12}).observe(foot);
    }
  }

  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
