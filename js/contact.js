const formulaire = document.getElementById("formulaire-contact");
const messageInfo = document.getElementById("message-info");
const statutEnvoi = document.getElementById("statut-envoi");
const ID_FORMSPREE_A_REMPLACER = "VOTRE_ID_FORMSPREE";
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const regles = {
  nom: function (valeur) {
    if (valeur.length < 2) {
      return "Veuillez saisir votre nom (2 caractères minimum).";
    }
    return "";
  },
  email: function (valeur) {
    if (!REGEX_EMAIL.test(valeur)) {
      return "Veuillez saisir une adresse email valide (ex. : nom@exemple.com).";
    }
    return "";
  },
  sujet: function (valeur) {
    if (valeur.length < 3) {
      return "Veuillez préciser le sujet (3 caractères minimum).";
    }
    return "";
  },
  message: function (valeur) {
    if (valeur.length < 10) {
      return "Votre message doit contenir au moins 10 caractères.";
    }
    return "";
  }
};
function afficherErreur(idChamp, message) {
  const champ = document.getElementById(idChamp);
  const zoneErreur = document.getElementById("erreur-" + idChamp);
  zoneErreur.textContent = message;
  const conteneur = champ.closest(".champ");
  if (message === "") {
    conteneur.classList.remove("invalide");
  } else {
    conteneur.classList.add("invalide");
  }
}
function verifierChamp(idChamp) {
  const champ = document.getElementById(idChamp);
  const valeur = champ.value.trim();
  const messageErreur = regles[idChamp](valeur);
  afficherErreur(idChamp, messageErreur);
  return messageErreur === "";
}
function verifierFormulaire() {
  let formulaireValide = true;
  for (const idChamp in regles) {
    if (!verifierChamp(idChamp)) {
      formulaireValide = false;
    }
  }
  return formulaireValide;
}
function afficherStatut(texte, type) {
  statutEnvoi.textContent = texte;
  statutEnvoi.className = "feedback " + type;
}
if (formulaire) {
  if (formulaire.action.includes(ID_FORMSPREE_A_REMPLACER)) {
    messageInfo.classList.remove("cache");
  }
  formulaire.noValidate = true;
  for (const idChamp in regles) {
    const champ = document.getElementById(idChamp);
    champ.addEventListener("blur", function () {
      verifierChamp(idChamp);
    });
    champ.addEventListener("input", function () {
      if (champ.closest(".champ").classList.contains("invalide")) {
        verifierChamp(idChamp);
      }
    });
  }
  formulaire.addEventListener("submit", function (evenement) {
    if (!verifierFormulaire()) {
      evenement.preventDefault();
      afficherStatut("Le message n'a pas été envoyé : merci de corriger les champs signalés en rouge.", "ko");
      const premierChampInvalide = formulaire.querySelector(".champ.invalide input, .champ.invalide textarea");
      if (premierChampInvalide) {
        premierChampInvalide.focus();
      }
      return;
    }
    if (formulaire.action.includes(ID_FORMSPREE_A_REMPLACER)) {
      evenement.preventDefault();
      afficherStatut("Message non envoyé : le formulaire n'est pas encore relié à Formspree (voir README.md).", "oublie");
      return;
    }
    afficherStatut("Envoi du message en cours...", "ok");
  });
  formulaire.addEventListener("reset", function () {
    for (const idChamp in regles) {
      afficherErreur(idChamp, "");
    }
    statutEnvoi.className = "cache";
    statutEnvoi.textContent = "";
  });
}
