/* Cart shared by the shop pages: localStorage, a floating bar, and the checkout page reads it. */
(function(){
  var KEY='cart';
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)||'[]'); }catch(e){ return []; } }
  function write(c){ try{ localStorage.setItem(KEY, JSON.stringify(c)); }catch(e){} paint(); }
  function money(n){ return Number(n||0).toLocaleString('en-US')+' ج.م'; }
  function count(c){ return c.reduce(function(s,i){ return s+(i.qty||1); },0); }
  function total(c){ return c.reduce(function(s,i){ return s+(Number(i.price)||0)*(i.qty||1); },0); }

  function bar(){
    var el=document.getElementById('cartbar');
    if(!el){
      el=document.createElement('div'); el.id='cartbar'; el.className='cartbar';
      el.innerHTML='<div class="cb-in"><span class="cb-n"></span><span class="cb-t"></span><a class="cb-go" href="cart.html">السلة</a></div>';
      document.body.appendChild(el);
    }
    return el;
  }
  function paint(){
    var c=read(), el=bar(), n=count(c);
    if(!n){ el.style.display='none'; return; }
    el.style.display='block';
    el.querySelector('.cb-n').textContent = n+' عنصر';
    el.querySelector('.cb-t').textContent = money(total(c));
  }
  function toast(msg){
    var t=document.getElementById('carttoast');
    if(!t){ t=document.createElement('div'); t.id='carttoast'; t.className='carttoast'; document.body.appendChild(t); }
    t.textContent=msg; t.classList.add('on');
    clearTimeout(window.__tt); window.__tt=setTimeout(function(){ t.classList.remove('on'); }, 1800);
  }
  document.addEventListener('click', function(e){
    var b=e.target.closest('[data-add]');
    if(!b) return;
    e.preventDefault();
    var id=b.getAttribute('data-add'), c=read(), found=null;
    for(var i=0;i<c.length;i++){ if(c[i].id===id){ found=c[i]; break; } }
    if(found){ found.qty=(found.qty||1)+1; }
    else { c.push({id:id, name:b.getAttribute('data-name')||'', price:Number(b.getAttribute('data-price'))||0, rx:b.getAttribute('data-rx')==='1', qty:1}); }
    write(c);
    toast('اتضاف للسلة');
  });
  document.addEventListener('DOMContentLoaded', paint);
  if(document.readyState!=='loading') paint();
  window.CART={read:read, write:write, total:total, count:count, money:money, clear:function(){ write([]); }};
})();
