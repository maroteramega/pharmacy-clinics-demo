/* Cart shared by the shop pages: localStorage, a count on the header cart icon,
   and a short toast at the top. The checkout page reads the same storage. */
(function(){
  var KEY='cart';
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)||'[]'); }catch(e){ return []; } }
  function write(c){ try{ localStorage.setItem(KEY, JSON.stringify(c)); }catch(e){} paint(); }
  function money(n){ return Number(n||0).toLocaleString('en-US')+' ج.م'; }
  function count(c){ return c.reduce(function(s,i){ return s+(i.qty||1); },0); }
  function total(c){ return c.reduce(function(s,i){ return s+(Number(i.price)||0)*(i.qty||1); },0); }

  /* the header cart icon carries the count; no bar parked over the page */
  function paint(){
    var n=count(read());
    var links=document.querySelectorAll('a[href$="cart.html"]');
    for(var i=0;i<links.length;i++){
      var a=links[i];
      var b=a.querySelector('.cart-n');
      if(!n){ if(b) b.remove(); continue; }
      if(!b){ b=document.createElement('span'); b.className='cart-n'; a.appendChild(b); }
      b.textContent = n;
      a.setAttribute('aria-label','السلة — '+n+' عنصر');
    }
  }
  function toast(msg){
    var t=document.getElementById('carttoast');
    if(!t){ t=document.createElement('div'); t.id='carttoast'; t.className='carttoast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.textContent=msg; t.classList.add('on');
    clearTimeout(window.__tt); window.__tt=setTimeout(function(){ t.classList.remove('on'); }, 1600);
  }
  document.addEventListener('click', function(e){
    var b=e.target.closest('[data-add]');
    if(!b) return;
    e.preventDefault();
    var id=b.getAttribute('data-add'), c=read(), found=null;
    for(var i=0;i<c.length;i++){ if(c[i].id===id){ found=c[i]; break; } }
    if(found){ found.qty=(found.qty||1)+1; }
    else { c.push({id:id, name:b.getAttribute('data-name')||'', price:Number(b.getAttribute('data-price'))||0, rx:b.getAttribute('data-rx')==='1', image:'../assets/products/'+id+'.webp', qty:1}); }
    write(c);
    toast('اتضاف للسلة');
  });
  document.addEventListener('DOMContentLoaded', paint);
  if(document.readyState!=='loading') paint();
  window.CART={read:read, write:write, total:total, count:count, money:money, clear:function(){ write([]); }};
})();
