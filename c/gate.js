/* Nobody orders, adds to cart, checks out or books without a profile first.
   Browsing stays open. When the profile is missing the form opens and the action resumes after saving. */
(function(){
  var valid = function(){ return window.PROFILE && window.PROFILE.valid && window.PROFILE.valid(); };
  function resume(el){ document.addEventListener('profile:saved', function(){ if (valid()) el.click(); }, { once:true }); }
  function gate(e){
    var el = e.target.closest('[data-add], a[href="checkout.html"], a[href="cart.html"]');
    if (!el) return;
    if (!valid()){
      e.preventDefault(); e.stopPropagation();
      if (window.PROFILE && window.PROFILE.open) window.PROFILE.open();
      resume(el);
      return;
    }
    /* the cart handler cancels the click, so a buy-now link navigates from here */
    if (el.matches('a[data-buy]')){
      var href = el.getAttribute('href');
      setTimeout(function(){ location.href = href; }, 150);
    }
  }
  document.addEventListener('click', gate, true);
})();
