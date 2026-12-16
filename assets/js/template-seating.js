/* ============================================================
   3D seating plan — adds a "find your seat" section before the
   footer of each template. Drag to turn the room, pick a table.
   ============================================================ */
(function(){
  "use strict";
  var body = document.body;
  var key = body.getAttribute("data-t3d");
  if(!key) return;
  var footer = document.querySelector("footer");
  if(!footer) return;
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var ROOMS = {
    saffron:{
      kicker:"The dining room", title:"Choose your table by the fire.",
      intro:"Turn the room around. Pick a table to see where you will sit.",
      hint:"Pick a table to see it. Drag the room to look around.",
      cta:{href:"#reserve", label:"Reserve this table"},
      tables:[
        {name:"Hearth for two", seats:2, x:320, y:92, w:68, h:68, shape:"round", note:"Closest to the open fire. Made for a long, slow dinner."},
        {name:"Window table", seats:4, x:120, y:160, w:90, h:90, shape:"round", note:"Watches Ember Lane from the quiet corner."},
        {name:"Corner banquette", seats:4, x:520, y:160, w:90, h:90, shape:"round", note:"A curved seat for four with a view of the pass."},
        {name:"Chef's counter", seats:2, x:520, y:340, w:64, h:64, shape:"round", note:"Faces the kitchen. Watch every plate leave the hearth."},
        {name:"Long table", seats:6, x:300, y:340, w:210, h:78, shape:"rect", note:"The big table for six. Celebrations welcome."},
        {name:"Snug table", seats:2, x:120, y:340, w:64, h:64, shape:"round", note:"A small candle-lit table by the wall."}
      ]
    },
    mellow:{
      kicker:"The café", title:"Find your corner.",
      intro:"Turn the room around. Pick a table and see where you can settle in.",
      hint:"Pick a table to see it. Drag the room to look around.",
      cta:{href:"#visit", label:"Plan your visit"},
      tables:[
        {name:"Window bar", seats:2, x:500, y:100, w:64, h:64, shape:"round", note:"Perch by the glass. Morning light until noon."},
        {name:"Sofa nook", seats:4, x:110, y:130, w:90, h:90, shape:"round", note:"Soft seats by the plants. Laptops welcome on weekdays."},
        {name:"Sharing table", seats:8, x:280, y:320, w:230, h:84, shape:"rect", note:"Share with neighbours and their dogs."},
        {name:"Quiet table for two", seats:2, x:100, y:330, w:64, h:64, shape:"round", note:"Tucked by the shelves. Good for a quiet chat."},
        {name:"Brew bar", seats:3, x:520, y:330, w:160, h:54, shape:"rect", front:true, note:"Near the grinder. Watch your flat white get made."}
      ]
    },
    forno:{
      kicker:"The dining room", title:"Grab a booth or a table.",
      intro:"Turn the room around. Pick a spot near the oven.",
      hint:"Pick a table to see it. Drag the room to look around.",
      cta:{href:"#order", label:"Order for pickup"},
      tables:[
        {name:"Oven-side counter", seats:4, x:430, y:100, w:190, h:56, shape:"rect", front:true, note:"Watch the pizzaiolo work. Close enough to feel the heat."},
        {name:"Red booth", seats:4, x:110, y:120, w:90, h:90, shape:"round", note:"Booth against the wall. Kids love it."},
        {name:"Family table", seats:6, x:320, y:320, w:220, h:80, shape:"rect", note:"Room for six and a pizza each."},
        {name:"Quick table for two", seats:2, x:100, y:340, w:64, h:64, shape:"round", note:"Near the door for a fast slice."},
        {name:"Date-night booth", seats:2, x:540, y:330, w:64, h:64, shape:"round", note:"Corner booth for two."}
      ]
    },
    butter:{
      kicker:"The shop", title:"Pick where you will sit.",
      intro:"Turn the room around. Pick a table for your pastry and coffee.",
      hint:"Pick a table to see it. Drag the room to look around.",
      cta:{href:"#visit", label:"Plan your visit"},
      tables:[
        {name:"Window stools", seats:3, x:320, y:96, w:190, h:54, shape:"rect", front:true, note:"Three stools facing Dollop Lane. Best light in the shop."},
        {name:"Bistro table", seats:2, x:110, y:210, w:64, h:64, shape:"round", note:"A little round table for a pastry and a coffee."},
        {name:"Corner bistro", seats:2, x:530, y:210, w:64, h:64, shape:"round", note:"Tucked by the flower shop window."},
        {name:"Sharing table", seats:6, x:320, y:350, w:230, h:84, shape:"rect", note:"One long table for six. Families and cake clubs welcome."},
        {name:"Corner bench", seats:4, x:110, y:360, w:88, h:88, shape:"round", note:"Cushioned bench by the front window."}
      ]
    },
    sora:{
      kicker:"The counter", title:"Eight seats. Pick yours.",
      intro:"Turn the room around. Pick a seat at the counter, or a quiet table after dinner.",
      hint:"Pick a table to see it. Drag the room to look around.",
      cta:{href:"#reserve", label:"Book the counter"},
      tables:[
        {name:"The hinoki counter", seats:8, x:320, y:120, w:380, h:64, shape:"rect", front:true, note:"Eight seats face the chef. Every piece is made in front of you."},
        {name:"Window seat", seats:2, x:110, y:330, w:64, h:64, shape:"round", note:"Quiet corner by the river-side window."},
        {name:"Sake table", seats:2, x:530, y:330, w:64, h:64, shape:"round", note:"A low table for two for an after-dinner pour."}
      ]
    },
    brasa:{
      kicker:"The pitch", title:"Pick a table near the truck.",
      intro:"Turn the spot around. Pick a picnic table and grab a seat.",
      hint:"Pick a table to see it. Drag the room to look around.",
      cta:{href:"#find", label:"Find the truck"},
      tables:[
        {name:"Picnic table one", seats:6, x:200, y:130, w:210, h:78, shape:"rect", note:"Long benches by the truck window. Pass the salsa."},
        {name:"Picnic table two", seats:6, x:440, y:130, w:210, h:78, shape:"rect", note:"Closest to the grill. Best smell in the park."},
        {name:"Barrel table", seats:4, x:110, y:330, w:84, h:84, shape:"round", note:"Stand-up barrel with four stools."},
        {name:"Crate table", seats:4, x:540, y:330, w:84, h:84, shape:"round", note:"Pallet crate table near the salsa bar."}
      ]
    }
  };
  var room = ROOMS[key];
  if(!room) return;

  /* ---------- build table markup ---------- */
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
  function num(n){ return Math.round(n * 10) / 10; }

  var totalSeats = 0;
  var tablesHtml = "";
  room.tables.forEach(function(t, i){
    totalSeats += t.seats;
    var round = t.shape === "round";
    var h = '<div class="t3d-t ' + t.shape + '" role="button" tabindex="0" data-i="' + i + '" aria-label="' + esc(t.name) + ', seats ' + t.seats + '" style="left:' + t.x + 'px;top:' + t.y + 'px;width:' + t.w + 'px;height:' + t.h + 'px">';
    for(var z = 0; z <= 30; z += 6){
      h += '<span class="t3d-t-layer" style="transform:translateZ(' + z + 'px)"></span>';
    }
    h += '<span class="t3d-t-shadow" aria-hidden="true"></span><span class="t3d-t-top"></span>';
    /* chairs / stools */
    var pts = [];
    if(round){
      var rad = t.w / 2 + 22;
      for(var a = 0; a < t.seats; a++){
        var ang = (Math.PI * 2 * a) / t.seats;
        pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
      }
    } else if(t.front){
      var span = t.w / 2 - 26;
      for(var b = 0; b < t.seats; b++){
        var fx = t.seats === 1 ? 0 : -span + (2 * span * b) / (t.seats - 1);
        pts.push([fx, t.h / 2 + 21]);
      }
    } else {
      var top = Math.ceil(t.seats / 2), bot = t.seats - top;
      var ts = t.w / 2 - 26;
      for(var c = 0; c < top; c++){
        pts.push([top === 1 ? 0 : -ts + (2 * ts * c) / (top - 1), -(t.h / 2 + 21)]);
      }
      for(var d = 0; d < bot; d++){
        pts.push([bot === 1 ? 0 : -ts + (2 * ts * d) / (bot - 1), t.h / 2 + 21]);
      }
    }
    pts.forEach(function(p){
      h += '<span class="t3d-c" aria-hidden="true" style="left:' + num(t.w / 2 + p[0]) + 'px;top:' + num(t.h / 2 + p[1]) + 'px"></span>';
    });
    h += '</div>';
    tablesHtml += h;
  });

  var sec = document.createElement("section");
  sec.className = "t3d-room";
  sec.id = "seating";
  sec.setAttribute("aria-labelledby", "t3d-room-title");
  sec.innerHTML =
    '<div class="t3d-room-inner">' +
      '<div class="t3d-room-head">' +
        '<span class="t3d-room-kicker">' + esc(room.kicker) + '</span>' +
        '<h2 id="t3d-room-title">' + esc(room.title) + '</h2>' +
        '<p>' + esc(room.intro) + '</p>' +
      '</div>' +
      '<div class="t3d-room-body">' +
        '<div class="t3d-stage" tabindex="0" role="application" aria-label="3D seating plan. Drag to look around, or use the arrow keys. Pick a table to see it.">' +
          '<div class="t3d-fit"><div class="t3d-world">' +
            '<div class="t3d-floor" aria-hidden="true"></div>' + tablesHtml +
          '</div></div>' +
          '<span class="t3d-room-hint" aria-hidden="true">Drag to look around</span>' +
        '</div>' +
        '<aside class="t3d-info" aria-live="polite">' +
          '<span class="t3d-info-kicker" id="t3d-ik">The room</span>' +
          '<b class="t3d-info-name" id="t3d-in">Pick a table</b>' +
          '<span class="t3d-info-seats" id="t3d-is">' + room.tables.length + ' tables · ' + totalSeats + ' seats</span>' +
          '<p class="t3d-info-note" id="t3d-ip">' + esc(room.hint) + '</p>' +
          '<a class="t3d-info-cta" id="t3d-ic" href="' + room.cta.href + '">' + esc(room.cta.label) + '</a>' +
          '<button type="button" class="t3d-info-reset" id="t3d-reset">Reset view</button>' +
        '</aside>' +
      '</div>' +
    '</div>';
  footer.parentNode.insertBefore(sec, footer);

  /* ---------- behaviour ---------- */
  var stage = sec.querySelector(".t3d-stage");
  var fitEl = sec.querySelector(".t3d-fit");
  var world = sec.querySelector(".t3d-world");
  var nodes = [].slice.call(sec.querySelectorAll(".t3d-t"));
  var ik = sec.querySelector("#t3d-ik"), iname = sec.querySelector("#t3d-in"),
      iseats = sec.querySelector("#t3d-is"), inote = sec.querySelector("#t3d-ip"),
      reset = sec.querySelector("#t3d-reset");

  var BASE_RZ = -16, RX0 = 58;
  var rz = BASE_RZ, rx = RX0, userTurned = false, lastTouch = 0;

  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function apply(){
    world.style.setProperty("--rz", rz.toFixed(2) + "deg");
    world.style.setProperty("--rx", rx.toFixed(2) + "deg");
  }
  function fit(){
    var w = stage.clientWidth, h = stage.clientHeight;
    if(!w || !h) return;
    fitEl.style.setProperty("--fit", Math.min(w / 700, h / 480).toFixed(4));
  }
  apply();
  if(window.ResizeObserver){ new ResizeObserver(fit).observe(stage); }
  window.addEventListener("resize", fit);
  fit();

  function select(i){
    var t = room.tables[i];
    if(!t) return;
    nodes.forEach(function(n, j){ n.classList.toggle("is-sel", j === i); n.setAttribute("aria-pressed", j === i ? "true" : "false"); });
    ik.textContent = "Selected table";
    iname.textContent = t.name;
    iseats.textContent = "Seats " + t.seats;
    inote.textContent = t.note;
    stage.classList.add("is-used");
    lastTouch = performance.now();
  }
  function clear(){
    nodes.forEach(function(n){ n.classList.remove("is-sel"); n.setAttribute("aria-pressed", "false"); });
    ik.textContent = "The room";
    iname.textContent = "Pick a table";
    iseats.textContent = room.tables.length + " tables · " + totalSeats + " seats";
    inote.textContent = room.hint;
  }
  reset.addEventListener("click", function(){
    rz = BASE_RZ; rx = RX0; userTurned = true; apply(); clear();
    stage.classList.remove("is-used");
  });

  /* convert a screen point to the table under it (math, so 3D hit-test quirks do not matter) */
  function pick(cx, cy){
    var r = stage.getBoundingClientRect();
    var s = parseFloat(getComputedStyle(fitEl).getPropertyValue("--fit")) || 1;
    var SX = (cx - (r.left + r.width / 2)) / s;
    var SY = (cy - (r.top + r.height / 2)) / s;
    var d = 1100;
    var tr = rx * Math.PI / 180, tz = rz * Math.PI / 180;
    var Y1 = SY * d / (d * Math.cos(tr) + SY * Math.sin(tr));
    var f = d / (d - Y1 * Math.sin(tr));
    var X1 = SX / f;
    var u = X1 * Math.cos(tz) + Y1 * Math.sin(tz) + 320;
    var v = -X1 * Math.sin(tz) + Y1 * Math.cos(tz) + 220;
    var best = -1, bestD = 1e9;
    room.tables.forEach(function(t, i){
      var dx = u - t.x, dy = v - t.y, hit, dd;
      if(t.shape === "round"){
        var rr = t.w / 2 + 26;
        hit = dx * dx + dy * dy <= rr * rr;
      } else {
        hit = Math.abs(dx) <= t.w / 2 + 20 && Math.abs(dy) <= t.h / 2 + 26;
      }
      if(hit){
        dd = Math.abs(dx) / (t.w / 2) + Math.abs(dy) / (t.h / 2);
        if(dd < bestD){ bestD = dd; best = i; }
      }
    });
    return best;
  }

  /* drag to turn the room */
  var drag = null;
  stage.addEventListener("pointerdown", function(e){
    if(e.button !== undefined && e.button !== 0) return;
    drag = {x:e.clientX, y:e.clientY, rz:rz, rx:rx, moved:false};
    try{ stage.setPointerCapture(e.pointerId); }catch(err){}
    stage.classList.add("is-drag");
    lastTouch = performance.now();
  });
  stage.addEventListener("pointermove", function(e){
    if(!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if(!drag.moved && Math.abs(dx) + Math.abs(dy) > 6){
      drag.moved = true; userTurned = true; stage.classList.add("is-used");
    }
    if(!drag.moved) return;
    rz = clamp(drag.rz + dx * 0.4, BASE_RZ - 70, BASE_RZ + 70);
    rx = clamp(drag.rx - dy * 0.22, 42, 72);
    lastTouch = performance.now();
    apply();
  });
  function endDrag(e){
    if(!drag) return;
    var moved = drag.moved;
    drag = null;
    stage.classList.remove("is-drag");
    if(!moved && e.type === "pointerup"){
      var i = pick(e.clientX, e.clientY);
      if(i > -1) select(i);
    }
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  /* keyboard: arrows turn the room; Enter/space picks a table */
  stage.addEventListener("keydown", function(e){
    if(e.target !== stage) return;
    var step = 0, tilt = 0;
    if(e.key === "ArrowLeft") step = -12;
    if(e.key === "ArrowRight") step = 12;
    if(e.key === "ArrowUp") tilt = -6;
    if(e.key === "ArrowDown") tilt = 6;
    if(!step && !tilt) return;
    e.preventDefault();
    rz = clamp(rz + step, BASE_RZ - 70, BASE_RZ + 70);
    rx = clamp(rx + tilt, 42, 72);
    userTurned = true; lastTouch = performance.now();
    stage.classList.add("is-used");
    apply();
  });
  nodes.forEach(function(n){
    n.setAttribute("aria-pressed", "false");
    n.addEventListener("keydown", function(e){
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        select(+n.getAttribute("data-i"));
      }
    });
  });

  /* gentle idle sway until the visitor takes over */
  if(!reduce){
    var sway = function(t){
      if(!drag && !userTurned && t - lastTouch > 900){
        rz = BASE_RZ + Math.sin(t / 4200) * 7;
        apply();
      }
      requestAnimationFrame(sway);
    };
    requestAnimationFrame(sway);
  }
})();
