/* Carnet Tropikal — interactions du site vitrine (sans dépendance) */
(function () {
  document.documentElement.classList.add("js");

  /* ---- En-tête : fond plein après le hero ---- */
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("is-solid", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Menu mobile ---- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---- Apparition au défilement ---- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Vidéo d'accueil : pause si l'utilisateur préfère moins d'animations ---- */
  var video = document.querySelector(".hero__video");
  /* La vidéo ne se charge qu'après la page : le texte et l'image d'attente s'affichent tout de suite (meilleur pour Google). */
  if (video && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var loadVideo = function () {
      var mobile = window.matchMedia("(max-width: 860px)").matches;
      video.src = mobile ? video.dataset.srcMobile : video.dataset.src;
      video.play().catch(function () {});
    };
    if (document.readyState === "complete") { loadVideo(); } else { window.addEventListener("load", loadVideo); }
  }

  /* ---- Quiz « Quel voyageur es-tu ? » ---- */
  var CARNETS = {
    aventure:   { nom: "Aventure",          img: "assets/theme-aventure.webp",   txt: "Cascades, volcan et sentiers secrets : tu vas repousser tes limites." },
    bienetre:   { nom: "Bien-être",         img: "assets/theme-bienetre.webp",   txt: "Bains chauds, plages calmes et douceur tropicale pour te ressourcer." },
    feminin:    { nom: "100 % Féminin",     img: "assets/theme-feminin.webp",    txt: "Un voyage pensé par et pour les femmes, entre copines ou en solo." },
    famille:    { nom: "Famille",           img: "assets/theme-famille.webp",    txt: "Des activités adaptées aux enfants et un budget maîtrisé." },
    romantique: { nom: "Romantique",        img: "assets/theme-romantique.webp", txt: "Plages désertes, couchers de soleil et tables pour deux." },
    immersion:  { nom: "Immersion locale",  img: "assets/theme-immersion.webp",  txt: "Marchés, saveurs créoles et rencontres : vis l'île comme un·e local·e." },
    solo:       { nom: "Solo",              img: "assets/theme-solo.webp",       txt: "Ta liberté, ton rythme : un itinéraire sûr et plein de rencontres." },
    eco:        { nom: "Éco-responsable",   img: "assets/theme-eco.webp",        txt: "Mangroves, réserves et adresses engagées, pour voyager en conscience." }
  };

  function recommander(a) {
    var score = {};
    function add(k, n) { score[k] = (score[k] || 0) + n; }
    // Avec qui
    if (a.q1 === "solo") { add("solo", 3); add("aventure", 1); }
    if (a.q1 === "couple") { add("romantique", 3); add("bienetre", 1); }
    if (a.q1 === "famille") { add("famille", 4); }
    if (a.q1 === "amies") { add("feminin", 3); add("immersion", 1); }
    // Journée idéale
    add(a.q2, 2);
    // Rythme
    if (a.q3 === "intense") { add("aventure", 2); add("solo", 1); }
    if (a.q3 === "equilibre") { add("immersion", 1); add("eco", 1); add("famille", 1); }
    if (a.q3 === "slow") { add("bienetre", 2); add("romantique", 1); }
    return Object.keys(score).sort(function (x, y) { return score[y] - score[x]; })[0];
  }

  var form = document.getElementById("quizForm");
  if (form) {
    var steps = form.querySelectorAll(".quiz__step");
    var prev = document.getElementById("quizPrev");
    var next = document.getElementById("quizNext");
    var result = document.getElementById("quizResult");
    var current = 0;

    function answered(i) { return !!steps[i].querySelector("input:checked"); }
    function show(i) {
      current = i;
      steps.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
      prev.hidden = i === 0;
      next.textContent = i === steps.length - 1 ? "Voir mon carnet" : "Suivant";
      next.disabled = !answered(i);
    }
    form.addEventListener("change", function () {
      next.disabled = !answered(current);
      // passe automatiquement à la question suivante
      if (current < steps.length - 1) setTimeout(function () { show(current + 1); }, 260);
    });
    prev.addEventListener("click", function () {
      if (!result.hidden) { result.hidden = true; next.hidden = false; show(steps.length - 1); return; }
      if (current > 0) show(current - 1);
    });
    next.addEventListener("click", function () {
      if (!answered(current)) return;
      if (current < steps.length - 1) { show(current + 1); return; }
      var data = new FormData(form);
      var cle = recommander({ q1: data.get("q1"), q2: data.get("q2"), q3: data.get("q3") });
      var c = CARNETS[cle];
      steps.forEach(function (s) { s.classList.remove("is-active"); });
      next.hidden = true;
      result.hidden = false;
      result.innerHTML =
        '<div class="res"><img src="' + c.img + '" alt=""><div>' +
        "<small>Ton ambiance</small><h3>" + c.nom + "</h3><p>" + c.txt + "</p>" +
        '<a class="btn btn--primary btn--sm" href="https://locations.tropikalconciergerie.com/contact-us" data-goto="' + cle + '">Créer mon carnet →</a>' + '<p class="quiz__note">Ton carnet sera construit sur mesure à partir de ton questionnaire.</p>' +
        "</div></div>";
    });
    result.addEventListener("click", function (e) {
      var a = e.target.closest("[data-goto]");
      if (!a) return;
      document.querySelectorAll(".theme").forEach(function (t) {
        t.classList.toggle("is-match", t.dataset.theme === a.dataset.goto);
      });
    });
  }

  /* ---- Newsletter ----
     À brancher sur votre outil d'e-mailing (Brevo, Mailchimp, Tally…) :
     renseignez l'adresse du formulaire dans NEWSLETTER_URL. Sans adresse, le message de confirmation s'affiche seulement. */
  var NEWSLETTER_URL = "";
  var CONTACT_EMAIL = "carnettropikal@gmail.com";
  var news = document.getElementById("newsForm");
  if (news) {
    news.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("newsMsg");
      var email = news.email.value.trim();
      if (!news.email.checkValidity()) { msg.hidden = false; msg.style.color = "#b4574a"; msg.textContent = "Vérifie ton adresse e-mail 🙂"; return; }
      function ok() { msg.hidden = false; msg.style.color = ""; msg.textContent = "Merci ! Tes premiers bons plans arrivent bientôt 🌴"; news.reset(); }
      if (!NEWSLETTER_URL) {
        // En attendant un outil d'e-mailing : la demande d'inscription part par e-mail.
        window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Inscription aux bons plans Guadeloupe") +
          "&body=" + encodeURIComponent("Bonjour,\n\nJe souhaite recevoir les bons plans Carnet Tropikal à cette adresse : " + email + "\n\nMerci !");
        msg.hidden = false; msg.style.color = ""; msg.textContent = "Ta messagerie s'ouvre : il ne reste plus qu'à envoyer l'e-mail 🌴";
        return;
      }
      fetch(NEWSLETTER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email }) })
        .then(ok).catch(function () { msg.hidden = false; msg.textContent = "Oups, réessaie dans un instant."; });
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
