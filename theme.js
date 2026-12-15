/* Carries the chosen palette through every page: ?theme= wins, then the stored choice, then green. */
(function(){
  var q=null; try{q=new URLSearchParams(location.search).get('theme')}catch(e){}
  var own=document.documentElement.getAttribute('data-palette');
  var stored=null; try{stored=localStorage.getItem('palette')}catch(e){}
  var p=q||own||stored||'green';
  try{localStorage.setItem('palette',p)}catch(e){}
  if(p&&p!=='green'){document.documentElement.setAttribute('data-palette',p)}
  else{document.documentElement.removeAttribute('data-palette')}
  window.__palette=p;
  function carry(){
    var keep=['app.html','index.html','checkout.html','orders.html','cart.html','clinics.html'];
    var as=document.querySelectorAll('a[href]');
    for(var i=0;i<as.length;i++){
      var h=as[i].getAttribute('href');
      if(!h||h.charAt(0)==='#'||h.indexOf('://')>-1){continue}
      var base=h.split('?')[0];
      if(keep.indexOf(base)===-1){continue}
      if(p&&p!=='green'){as[i].setAttribute('href',base+'?theme='+p)}
    }
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',carry)}else{carry()}
})();
