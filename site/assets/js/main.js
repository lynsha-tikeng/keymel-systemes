/* Keymel Systems — petit script du site.
   1) Menu sur téléphone   2) Animations au défilement   3) Formulaire qui ouvre WhatsApp.
   Aucune donnée n'est envoyée ni enregistrée par ce script. */
// Ce fichier est chargé dans <head> (sans « defer ») pour poser la classe « js » avant l'affichage :
// les animations d'apparition ne s'appliquent donc que si JavaScript fonctionne.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // Numéro WhatsApp au format international, sans + ni espaces.
  var NUMERO_WHATSAPP = "237692806021";

  /* ---------- 1) Menu sur téléphone ---------- */
  var bouton = document.querySelector(".menu-bouton");
  var menu = document.getElementById("menu");

  function fermerMenu() {
    if (!bouton || !menu) return;
    bouton.setAttribute("aria-expanded", "false");
    bouton.setAttribute("aria-label", "Ouvrir le menu");
    menu.classList.remove("est-ouvert");
  }

  if (bouton && menu) {
    bouton.addEventListener("click", function () {
      var ouvert = bouton.getAttribute("aria-expanded") === "true";
      if (ouvert) {
        fermerMenu();
      } else {
        bouton.setAttribute("aria-expanded", "true");
        bouton.setAttribute("aria-label", "Fermer le menu");
        menu.classList.add("est-ouvert");
      }
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) fermerMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
        fermerMenu();
        bouton.focus();
      }
    });
  }

  /* ---------- 2) Animations au défilement ---------- */
  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // a) Les blocs apparaissent en glissant vers le haut quand ils entrent à l'écran.
  var aReveler = document.querySelectorAll(
    ".intro, .atout, .pole, .diagnostic, .liste-verif li, .etape, .apropos__photo, .apropos__texte, " +
    ".conseil, .bandeau-douala .conteneur > *, .principal, .aussi, .recoit li, .faq details, .methode, " +
    ".autres-poles li, .coordonnees li, .formulaire"
  );
  if (!mouvementReduit && "IntersectionObserver" in window) {
    var observateur = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.add("est-visible");
          observateur.unobserve(entree.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    aReveler.forEach(function (el) {
      // Léger décalage entre les éléments voisins (effet « en cascade »).
      var rang = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(rang, 5) * 90 + "ms";
      el.classList.add("revele");
      observateur.observe(el);
    });
  }

  // b) Effet de profondeur : les photos de fond défilent plus lentement que la page,
  //    et le texte de l'accueil avance et s'estompe doucement.
  var fonds = document.querySelectorAll(".fond-photo img");
  var texteAccueil = document.querySelector("[data-profondeur]");
  if (!mouvementReduit && fonds.length) {
    var enAttente = false;
    var animer = function () {
      enAttente = false;
      var hauteurEcran = window.innerHeight;
      fonds.forEach(function (img) {
        var bloc = img.parentNode.getBoundingClientRect();
        if (bloc.bottom < 0 || bloc.top > hauteurEcran) return;
        var decalage = (bloc.top + bloc.height / 2 - hauteurEcran / 2) * -0.15;
        var limite = bloc.height * 0.09;
        decalage = Math.max(-limite, Math.min(limite, decalage));
        img.style.transform = "translate3d(0," + decalage.toFixed(1) + "px,0)";
      });
      if (texteAccueil) {
        var y = window.scrollY;
        if (y < hauteurEcran) {
          texteAccueil.style.transform = "translate3d(0," + (y * 0.22).toFixed(1) + "px,0)";
          texteAccueil.style.opacity = Math.max(0, 1 - y / (hauteurEcran * 0.85)).toFixed(3);
        }
      }
    };
    window.addEventListener("scroll", function () {
      if (!enAttente) { enAttente = true; window.requestAnimationFrame(animer); }
    }, { passive: true });
    animer();
  }

  /* ---------- 3) Formulaire vers WhatsApp ---------- */
  var formulaire = document.getElementById("formulaire");
  if (!formulaire) return;

  var champs = {
    nom: { el: formulaire.elements.nom, msg: "Indiquez votre nom." },
    service: { el: formulaire.elements.service, msg: "Choisissez un service." },
    message: { el: formulaire.elements.message, msg: "Écrivez votre message." }
  };

  function afficherErreur(cle, texte) {
    var c = champs[cle];
    var zone = document.getElementById("erreur-" + cle);
    if (texte) {
      c.el.setAttribute("aria-invalid", "true");
    } else {
      c.el.removeAttribute("aria-invalid");
    }
    if (zone) zone.textContent = texte || "";
  }

  // Préselectionne le pôle si l'adresse contient ?pole=audit (ou infra, web, info, diagnostic).
  var poleDemande = new URLSearchParams(window.location.search).get("pole");
  if (poleDemande && champs.service.el.querySelector('option[value="' + poleDemande.replace(/[^a-z]/g, "") + '"]')) {
    champs.service.el.value = poleDemande.replace(/[^a-z]/g, "");
  }

  Object.keys(champs).forEach(function (cle) {
    champs[cle].el.addEventListener("input", function () {
      if (champs[cle].el.value.trim()) afficherErreur(cle, "");
    });
  });

  formulaire.addEventListener("submit", function (e) {
    e.preventDefault();

    var premierProbleme = null;
    Object.keys(champs).forEach(function (cle) {
      var vide = !champs[cle].el.value.trim();
      afficherErreur(cle, vide ? champs[cle].msg : "");
      if (vide && !premierProbleme) premierProbleme = champs[cle].el;
    });
    if (premierProbleme) {
      premierProbleme.focus();
      return;
    }

    var nom = champs.nom.el.value.trim();
    var entreprise = formulaire.elements.entreprise.value.trim();
    var choix = champs.service.el;
    var service = choix.options[choix.selectedIndex].text;
    var message = champs.message.el.value.trim();

    var texte =
      "Bonjour Keymel Systems,\n" +
      "Je m'appelle " + nom + (entreprise ? " (" + entreprise + ")" : "") + ".\n" +
      "Pôle concerné : " + service + "\n\n" +
      message;

    // Ouvre WhatsApp (application sur téléphone, WhatsApp Web sur ordinateur).
    window.location.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(texte);
  });
});
