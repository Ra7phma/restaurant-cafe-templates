(function(){
  "use strict";
  /* ---------- Premium motion ---------- */
  document.documentElement.classList.add("js");

  /* Scroll reveals: each group settles in order, visible once, then stays put */
  var revealEls = [];
  function revealGroup(selector, step, mod){
    document.querySelectorAll(selector).forEach(function(el, i){
      el.setAttribute("data-reveal","");
      el.style.setProperty("--d", ((i % mod) * step) + "ms");
      revealEls.push(el);
    });
  }
  revealGroup(".section-head", 60, 2);
  revealGroup(".card", 70, 3);
  revealGroup(".step", 60, 5);
  revealGroup(".plan", 80, 4);
  revealGroup(".order-card, .summary-card", 80, 2);
  revealGroup(".faq-list details", 50, 5);
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {rootMargin:"0px 0px -8% 0px", threshold:0.08});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* Nav tightens once the page moves */
  var navBar = document.querySelector(".nav");
  function onScroll(){ navBar.classList.toggle("is-scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();
})();
