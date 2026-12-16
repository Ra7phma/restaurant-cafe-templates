/* ============================================================
   Mise Studio — 3D interactive layer for the six template demos
   - Pointer-driven 3D tilt and depth parallax on the hero
   - One draggable, spinnable 3D disc per template (Drag / arrows)
   - Respects prefers-reduced-motion: no auto motion, no tilt
   ============================================================ */
(function(){
  "use strict";

  var body = document.body;
  var key = body.getAttribute("data-t3d");
  if(!key) return;
  var hero = document.querySelector(".hero");
  if(!hero) return;

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  document.documentElement.classList.add("t3d");

  var DISC = {
    saffron:{front:"../../assets/img/saffron-side.jpg", back:"S&E", sub:"Fire & spice",
             alt:"Seasonal dish from Saffron and Ember", hint:"Drag to spin"},
    mellow:{front:"../../assets/img/mellow-side.jpg", back:"MG", sub:"Slow coffee",
            alt:"Coffee and cake at Mellow Ground", hint:"Drag to spin"},
    forno:{front:"../../assets/img/forno-side.jpg", back:"FN", sub:"Wood fired",
           alt:"Wood-fired pizza from Forno Nero", hint:"Drag to spin"},
    butter:{front:"../../assets/img/butter-side.jpg", back:"B&C", sub:"Baked today",
            alt:"Fresh bakes from Butter and Crumb", hint:"Drag to spin"},
    sora:{front:"../../assets/img/sora-side.jpg", back:"空", sub:"Sora",
          alt:"Sushi plate at Sora Omakase", hint:"Spin me"},
    brasa:{front:"../../assets/img/brasa-side.jpg", back:"LB", sub:"¡Vamos!",
           alt:"Street tacos from La Brasa", hint:"Drag to spin"}
  };
  var meta = DISC[key];
  if(!meta) return;

  /* ---------- Hero tilt: pointer sets a target, a slow lerp follows it ---------- */
  var MAX = (key === "saffron" || key === "forno") ? 7 : 9;
  var cur = {x:0, y:0, tx:0, ty:0};

  function onMove(e){
    if(e.pointerType === "touch") return;
    var r = hero.getBoundingClientRect();
    var nx = (e.clientX - r.left) / r.width - 0.5;
    var ny = (e.clientY - r.top) / r.height - 0.5;
    cur.tx = Math.max(-1, Math.min(1, nx * 1.6));
    cur.ty = Math.max(-1, Math.min(1, ny * 1.6));
  }
  function onLeave(){ cur.tx = 0; cur.ty = 0; }
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  hero.addEventListener("pointercancel", onLeave);

  if(!reduce){
    var frame = function(t){
      var dx = cur.tx + Math.sin(t / 2300) * 0.16;
      var dy = cur.ty + Math.cos(t / 3100) * 0.12;
      cur.x += (dx - cur.x) * 0.08;
      cur.y += (dy - cur.y) * 0.08;
      hero.style.setProperty("--t3d-x", cur.x.toFixed(4));
      hero.style.setProperty("--t3d-y", cur.y.toFixed(4));
      hero.style.setProperty("--t3d-ry", (cur.x * MAX).toFixed(3) + "deg");
      hero.style.setProperty("--t3d-rx", (-cur.y * MAX * 0.8).toFixed(3) + "deg");
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- Spinnable disc ---------- */
  var host = (key === "saffron" || key === "forno") ? hero : (hero.querySelector(".hero-visual") || hero);

  var wrap = document.createElement("div");
  wrap.className = "t3d-spin";
  wrap.setAttribute("tabindex", "0");
  wrap.setAttribute("role", "group");
  wrap.setAttribute("aria-label", meta.alt + ". Drag me, or use the left and right arrow keys, to spin.");

  var inner = document.createElement("div");
  inner.className = "t3d-spin-inner";

  var ring = document.createElement("span");
  ring.className = "t3d-ring";
  ring.setAttribute("aria-hidden", "true");

  var front = document.createElement("div");
  front.className = "t3d-face t3d-front";
  var img = document.createElement("img");
  img.src = meta.front;
  img.alt = "";
  img.draggable = false;
  img.loading = "lazy";
  front.appendChild(img);

  var back = document.createElement("div");
  back.className = "t3d-face t3d-back";
  var bEl = document.createElement("b");
  bEl.textContent = meta.back;
  var sEl = document.createElement("span");
  sEl.textContent = meta.sub;
  back.appendChild(bEl);
  back.appendChild(sEl);

  inner.appendChild(ring);
  inner.appendChild(front);
  inner.appendChild(back);

  var shadow = document.createElement("span");
  shadow.className = "t3d-shadow";
  shadow.setAttribute("aria-hidden", "true");

  var hint = document.createElement("span");
  hint.className = "t3d-hint";
  hint.setAttribute("aria-hidden", "true");
  hint.textContent = meta.hint;

  wrap.appendChild(shadow);
  wrap.appendChild(inner);
  wrap.appendChild(hint);
  host.appendChild(wrap);

  var st = {angle:0, spinX:0, vx:0, dragging:false, lastX:0, lastY:0, lastT:0};
  function apply(){
    inner.style.transform = "rotateX(" + st.spinX.toFixed(2) + "deg) rotateY(" + st.angle.toFixed(2) + "deg)";
  }
  apply();

  wrap.addEventListener("pointerdown", function(e){
    st.dragging = true;
    st.lastX = e.clientX; st.lastY = e.clientY;
    st.lastT = performance.now(); st.vx = 0;
    try{ wrap.setPointerCapture(e.pointerId); }catch(err){}
    wrap.classList.add("is-touched");
    e.preventDefault();
  });
  wrap.addEventListener("pointermove", function(e){
    if(!st.dragging) return;
    var now = performance.now();
    var dx = e.clientX - st.lastX;
    var dy = e.clientY - st.lastY;
    var dt = Math.max(1, now - st.lastT);
    var turn = dx * 0.55;
    st.angle += turn;
    st.spinX = Math.max(-38, Math.min(38, st.spinX - dy * 0.35));
    st.vx = (turn / dt) * 16;
    st.lastX = e.clientX; st.lastY = e.clientY; st.lastT = now;
    apply();
  });
  function endDrag(){ if(!st.dragging) return; st.dragging = false; }
  wrap.addEventListener("pointerup", endDrag);
  wrap.addEventListener("pointercancel", endDrag);
  wrap.addEventListener("lostpointercapture", endDrag);
  wrap.addEventListener("keydown", function(e){
    if(e.key === "ArrowLeft" || e.key === "ArrowRight"){
      e.preventDefault();
      wrap.classList.add("is-touched");
      st.angle += (e.key === "ArrowRight" ? 1 : -1) * 24;
      st.spinX *= 0.5;
      apply();
    }
  });

  if(!reduce){
    var last = performance.now();
    var tick = function(t){
      var f = Math.min(2, Math.max(0.2, (t - last) / 16.67));
      last = t;
      if(!st.dragging){
        if(Math.abs(st.vx) > 0.05){
          st.angle += st.vx * f;
          st.vx *= Math.pow(0.94, f);
        } else {
          st.vx = 0;
          st.angle += 0.16 * f;
          st.spinX += (0 - st.spinX) * 0.06 * f;
        }
        apply();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();

/* Load the 3D seating plan layer (styles + script) next to this file */
(function(){
  var s = document.currentScript || document.querySelector('script[src*="template-3d.js"]');
  if(!s) return;
  var base = s.src.replace(/js\/template-3d\.js.*$/, '');
  var l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = base + 'css/template-seating.css?v=2';
  document.head.appendChild(l);
  var j = document.createElement('script');
  j.src = base + 'js/template-seating.js?v=2';
  document.body.appendChild(j);
})();
