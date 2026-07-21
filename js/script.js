/* ==========================================================================
   PINKMOVE - JAVASCRIPT
   Ce fichier contient uniquement 3 petites interactions simples :
   1) Ouvrir/fermer le menu sur mobile
   2) Afficher/cacher le bouton "Retour en haut"
   3) Afficher une petite notification quand on clique sur un bouton
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. MENU MOBILE
   Quand on clique sur le bouton "hamburger", on ajoute ou on enlève
   la classe "ouvert" sur le menu, ce qui le fait apparaître/disparaître
   (voir la règle .nav-liens.ouvert dans style.css).
   -------------------------------------------------------------------------- */
const boutonMenu = document.querySelector(".menu-toggle");
const menuLiens = document.querySelector(".nav-liens");

if (boutonMenu && menuLiens) {
  boutonMenu.addEventListener("click", () => {
    menuLiens.classList.toggle("ouvert");
  });

  // On referme le menu automatiquement quand on clique sur un lien
  menuLiens.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      menuLiens.classList.remove("ouvert");
    });
  });
}

/* --------------------------------------------------------------------------
   2. BOUTON "RETOUR EN HAUT"
   On affiche le bouton seulement quand la page est suffisamment
   descendue, et un clic dessus ramène en haut de la page.
   -------------------------------------------------------------------------- */
const boutonRetourHaut = document.querySelector(".retour-haut");

if (boutonRetourHaut) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      boutonRetourHaut.classList.add("visible");
    } else {
      boutonRetourHaut.classList.remove("visible");
    }
  });

  boutonRetourHaut.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   3. PETITE NOTIFICATION
   Fonction réutilisable qui affiche un message en haut de l'écran
   pendant 3 secondes, puis le fait disparaître.
   -------------------------------------------------------------------------- */
function afficherNotification(message) {
  const notification = document.querySelector(".notification");
  if (!notification) return;

  notification.textContent = message;
  notification.classList.add("visible");

  setTimeout(() => {
    notification.classList.remove("visible");
  }, 3000);
}

// Le formulaire de contact ne peut pas vraiment envoyer de message
// (il n'y a pas de serveur derrière ce site), donc on affiche simplement
// une notification de confirmation pour la démonstration.
const formulaireContact = document.querySelector(".formulaire");

if (formulaireContact) {
  formulaireContact.addEventListener("submit", (evenement) => {
    evenement.preventDefault(); // empêche le rechargement de la page
    formulaireContact.reset();
    afficherNotification("Merci ! Votre message a bien été envoyé (démonstration).");
  });
}
