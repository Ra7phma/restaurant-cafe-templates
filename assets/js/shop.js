(function(){
  "use strict";

  /* ---------- Data ---------- */
  var PRODUCTS = {
    template:{name:"Template only", price:79,  time:"Files by email after payment"},
    starter: {name:"Starter site",  price:399, time:"About 5 working days"},
    standard:{name:"Standard site", price:749, time:"About 7 working days"},
    premium: {name:"Premium site",  price:1490,time:"About 10 working days"}
  };
  var DESIGNS = {
    none:  "Not sure yet",
    saffron:"Saffron & Ember",
    mellow:"Mellow Ground",
    forno: "Forno Nero",
    butter:"Butter & Crumb",
    sora:  "Sora Omakase",
    brasa: "La Brasa"
  };

  var form = document.getElementById("orderForm");
  var confirmBox = document.getElementById("confirm");
  var productSel = document.getElementById("fProduct");
  var designSel = document.getElementById("fDesign");
  var sumProduct = document.getElementById("sumProduct");
  var sumDesign = document.getElementById("sumDesign");
  var sumTime = document.getElementById("sumTime");
  var sumTotal = document.getElementById("sumTotal");

  function money(n){ return "£" + n.toLocaleString("en-GB"); }

  function updateSummary(){
    var p = PRODUCTS[productSel.value] || PRODUCTS.starter;
    sumProduct.textContent = p.name;
    sumDesign.textContent = DESIGNS[designSel.value] || DESIGNS.none;
    sumTime.textContent = p.time;
    sumTotal.textContent = money(p.price);
  }
  productSel.addEventListener("change", updateSummary);
  designSel.addEventListener("change", updateSummary);
  updateSummary();

  /* ---------- Choices from cards and packages ---------- */
  function goToOrder(product, design){
    if(product) productSel.value = product;
    if(design) designSel.value = design;
    updateSummary();
    document.getElementById("order").scrollIntoView({behavior:"smooth", block:"start"});
    setTimeout(function(){ document.getElementById("fName").focus({preventScroll:true}); }, 500);
  }
  document.querySelectorAll("[data-action]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var design = btn.getAttribute("data-design");
      if(btn.getAttribute("data-action") === "template") goToOrder("template", design);
      else goToOrder("starter", design);
    });
  });
  document.querySelectorAll("[data-product]").forEach(function(btn){
    btn.addEventListener("click", function(){ goToOrder(btn.getAttribute("data-product"), null); });
  });

  /* ---------- Filters ---------- */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".card");
  var statusEl = document.getElementById("filterStatus");
  filters.forEach(function(f){
    f.addEventListener("click", function(){
      filters.forEach(function(x){ x.classList.remove("is-active"); x.setAttribute("aria-pressed","false"); });
      f.classList.add("is-active");
      f.setAttribute("aria-pressed","true");
      var cat = f.getAttribute("data-filter");
      var shown = 0;
      cards.forEach(function(c){
        var show = (cat === "all" || c.getAttribute("data-cat") === cat);
        c.classList.toggle("is-hidden", !show);
        if(show) shown++;
      });
      statusEl.textContent = "Showing " + shown + " design" + (shown === 1 ? "" : "s") + ".";
    });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobileMenu");
  function closeMenu(){ menu.classList.remove("open"); toggle.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }
  toggle.addEventListener("click", function(){
    var open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", closeMenu); });

  /* ---------- Validation helpers ---------- */
  function setError(input, show){
    var err = document.querySelector('.err[data-for="' + input.id + '"]');
    if(err) err.classList.toggle("show", show);
    if(input.type !== "checkbox") input.setAttribute("aria-invalid", show ? "true" : "false");
  }
  function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("fName");
    var email = document.getElementById("fEmail");
    var consent = document.getElementById("fConsent");
    var firstBad = null;

    var nameOk = name.value.trim().length >= 2;
    var emailOk = validEmail(email.value.trim());
    var consentOk = consent.checked;

    setError(name, !nameOk);
    setError(email, !emailOk);
    setError(consent, !consentOk);

    if(!nameOk) firstBad = name;
    else if(!emailOk) firstBad = email;
    else if(!consentOk) firstBad = consent;

    var formError = document.getElementById("formError");
    if(firstBad){
      formError.textContent = "Please check the fields marked in red.";
      formError.classList.add("show");
      firstBad.focus();
      return;
    }
    formError.classList.remove("show");

    /* Build order reference and show the confirmation */
    var p = PRODUCTS[productSel.value] || PRODUCTS.starter;
    var d = DESIGNS[designSel.value] || DESIGNS.none;
    var year = new Date().getFullYear();
    var num = String(Math.floor(100 + Math.random() * 900));
    var ref = "MS-" + year + "-" + num;

    document.getElementById("confirmRef").textContent = ref;

    var rows = [
      ["Order", ref],
      ["Product", p.name],
      ["Design", d],
      ["Total", money(p.price)],
      ["Name", name.value.trim()],
      ["Email", email.value.trim()]
    ];
    var html = "";
    rows.forEach(function(r){
      html += '<div class="summary-row"><span>' + r[0] + '</span><span>' + r[1].replace(/</g,"&lt;") + '</span></div>';
    });
    document.getElementById("confirmSummary").innerHTML = html;

    form.style.display = "none";
    confirmBox.classList.add("show");
    confirmBox.focus();
    document.getElementById("order").scrollIntoView({behavior:"smooth", block:"start"});
  });

  document.getElementById("resetOrder").addEventListener("click", function(){
    form.reset();
    productSel.value = "starter";
    designSel.value = "none";
    updateSummary();
    ["fName","fEmail","fConsent"].forEach(function(id){ setError(document.getElementById(id), false); });
    confirmBox.classList.remove("show");
    form.style.display = "";
    document.getElementById("fName").focus();
  });

})();
