/* Nobody orders, adds to cart, checks out or books without a profile first.
   Browsing stays open. When the profile is missing the form opens and the action resumes after saving. */
(function(){
  var valid = function(){ return window.PROFILE && window.PROFILE.valid && window.PROFILE.valid(); };
  function openForm(){ if (window.PROFILE && window.PROFILE.open) window.PROFILE.open(); }
  function resume(el){ document.addEventListener('profile:saved', function(){ if (valid()) el.click(); }, { once:true }); }

  function gate(e){
    var el = e.target.closest('[data-add], [data-buynow], a[href="checkout.html"], a[href="cart.html"]');
    if (!el) return;
    if (!valid()){
      e.preventDefault(); e.stopPropagation();
      openForm();
      resume(el);
      return;
    }
    /* «اشتري الآن»: add the item here, then let the link go to checkout on its own.
       It carries no data-add, so the cart handler never cancels this click. */
    var id = el.getAttribute('data-buynow');
    if (id && window.CART){
      var cart = window.CART.read();
      var hit = null;
      for (var i=0;i<cart.length;i++){ if (cart[i].id===id){ hit=cart[i]; break; } }
      if (hit) { hit.qty = (hit.qty||1)+1; }
      else { cart.push({ id:id, name: el.getAttribute('data-name')||'', price: Number(el.getAttribute('data-price'))||0, rx: el.getAttribute('data-rx')==='1', qty:1 }); }
      window.CART.write(cart);
    }
  }
  document.addEventListener('click', gate, true);
})();
