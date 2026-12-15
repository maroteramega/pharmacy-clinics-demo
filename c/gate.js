/* Nobody orders, adds to cart, checks out or books without a profile first.
   Browsing stays open. When the profile is missing the form opens and the action resumes after saving. */
(function(){
  var valid = function(){ return window.PROFILE && window.PROFILE.valid && window.PROFILE.valid(); };
  function resume(el){ document.addEventListener('profile:saved', function(){ if (valid()) el.click(); }, { once:true }); }
  function gate(e){
    var el = e.target.closest('[data-add], a[href="checkout.html"], a[href="cart.html"]');
    if (!el || valid()) return;
    e.preventDefault(); e.stopPropagation();
    if (window.PROFILE && window.PROFILE.open) window.PROFILE.open();
    resume(el);
  }
  document.addEventListener('click', gate, true);
})();

/* «اشتري الآن»: add to the cart, then go straight to checkout. */
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-buy]');
  if (!b) return;
  setTimeout(function(){ location.href = 'checkout.html'; }, 150);
}, true);
