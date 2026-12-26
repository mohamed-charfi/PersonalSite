const questions = [
  {
    enonce: "Que signifie le sigle HTML ?",
    choix: [
      "HyperText Markup Language",
      "HyperText Modeling Language",
      "Home Tool Markup Language",
      "Hyperlink Text Management Language"
    ],
    bonne: 0,
    explication: "HTML signifie HyperText Markup Language (« langage de balisage hypertexte ») : c'est le langage qui structure le contenu d'une page web."
  },
  {
    enonce: "Quelle balise HTML définit le titre principal visible d'une page ?",
    choix: ["<title>", "<header>", "<h1>", "<head>"],
    bonne: 2,
    explication: "<h1> est le titre principal affiché dans la page. <title> définit le titre de l'onglet, et <head> contient les informations invisibles de la page."
  },
  {
    enonce: "Quelle balise permet de créer un lien vers une autre page ?",
    choix: [
      '<link href="page.html">',
      '<a href="page.html">',
      '<href="page.html">',
      '<url src="page.html">'
    ],
    bonne: 1,
    explication: "La balise <a> (ancre), avec l'attribut href, crée un lien hypertexte. La balise <link> sert plutôt à relier la page à une ressource externe, comme le fichier CSS."
  },
  {
    enonce: "Quel attribut donne un texte de remplacement à une image ?",
    choix: ["src", "title", "alt", "href"],
    bonne: 2,
    explication: "L'attribut alt contient le texte affiché si l'image ne se charge pas ; il est aussi lu par les lecteurs d'écran. Il est obligatoire pour l'accessibilité."
  },
  {
    enonce: "À quoi sert le CSS ?",
    choix: [
      "À structurer le contenu de la page",
      "À mettre en forme (styliser) la page",
      "À gérer les bases de données",
      "À créer un serveur web"
    ],
    bonne: 1,
    explication: "CSS signifie Cascading Style Sheets (« feuilles de style en cascade ») : il gère les couleurs, les polices, les marges et la disposition des éléments."
  },
  {
    enonce: "Quelle propriété CSS permet de changer la couleur du texte ?",
    choix: ["font-color", "text-color", "background-color", "color"],
    bonne: 3,
    explication: "La propriété color change la couleur du texte. background-color, elle, change la couleur de fond de l'élément."
  },
  {
    enonce: "Quel sélecteur CSS cible l'élément qui possède id=\"menu\" ?",
    choix: [".menu", "#menu", "menu", "*menu"],
    bonne: 1,
    explication: "Le dièse (#) cible un id (unique dans la page) et le point (.) cible une classe. Pour id=\"menu\", on écrit donc #menu."
  },
  {
    enonce: "Quelle déclaration CSS active la disposition en boîte flexible (flexbox) ?",
    choix: ["flex: display;", "position: flex;", "display: flex;", "layout: flexbox;"],
    bonne: 2,
    explication: "display: flex; transforme l'élément en conteneur flex : ses enfants sont alors alignés et répartis sur une ligne (ou une colonne)."
  },
  {
    enonce: "À quoi sert le JavaScript dans une page web ?",
    choix: [
      "À décrire l'apparence de la page",
      "À rendre la page interactive (réagir aux actions de l'utilisateur)",
      "À stocker les images du site",
      "À remplacer le HTML"
    ],
    bonne: 1,
    explication: "JavaScript est le langage de programmation du navigateur : il réagit aux clics, vérifie les formulaires, anime la page, etc."
  },
  {
    enonce: "Quelle ligne déclare correctement une variable en JavaScript ?",
    choix: ["variable age = 18;", "int age = 18;", "age := 18;", "let age = 18;"],
    bonne: 3,
    explication: "En JavaScript, on déclare une variable avec let (valeur modifiable) ou const (valeur constante)."
  },
  {
    enonce: "Quelle instruction JavaScript sélectionne l'élément dont l'id est \"menu\" ?",
    choix: [
      'document.getElementById("menu")',
      'document.getId("menu")',
      'document.selectId("menu")',
      'document.find("menu")'
    ],
    bonne: 0,
    explication: "document.getElementById(\"menu\") renvoie l'élément qui possède id=\"menu\". C'est cette méthode qui est utilisée dans js/quiz.js."
  },
  {
    enonce: "Que fait l'instruction console.log(\"Bonjour\") ?",
    choix: [
      "Elle affiche une boîte d'alerte",
      "Elle crée un paragraphe dans la page",
      "Elle écrit « Bonjour » dans la console du navigateur",
      "Elle envoie « Bonjour » par email"
    ],
    bonne: 2,
    explication: "console.log() affiche un message dans la console (touche F12 du navigateur), très utile pour vérifier un script. Une boîte d'alerte s'obtient avec alert()."
  }
];
const formulaire = document.getElementById("quiz-form");
const zoneQuestions = document.getElementById("zone-questions");
const boutonValider = document.getElementById("bouton-valider");
const boutonRecommencer = document.getElementById("bouton-recommencer");
const zoneResultat = document.getElementById("resultat");
const contenuResultat = document.getElementById("contenu-resultat");
const LETTRES = ["A", "B", "C", "D"];
function afficherQuestions() {
  questions.forEach(function (question, index) {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "question";
    fieldset.id = "question-" + index;
    const legend = document.createElement("legend");
    const numero = document.createElement("span");
    numero.className = "numero";
    numero.textContent = "Question " + (index + 1) + " : ";
    legend.appendChild(numero);
    legend.appendChild(document.createTextNode(question.enonce));
    const zoneChoix = document.createElement("div");
    zoneChoix.className = "choix";
    question.choix.forEach(function (texteChoix, indexChoix) {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "question-" + index;
      radio.value = indexChoix;
      radio.id = "q" + index + "-choix" + indexChoix;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(" " + LETTRES[indexChoix] + ". " + texteChoix));
      zoneChoix.appendChild(label);
    });
    fieldset.appendChild(legend);
    fieldset.appendChild(zoneChoix);
    zoneQuestions.appendChild(fieldset);
  });
}
function validerQuiz(evenement) {
  evenement.preventDefault();
  let score = 0;
  const sansReponse = [];
  const corrections = [];
  questions.forEach(function (question, index) {
    const fieldset = document.getElementById("question-" + index);
    const choixCoche = fieldset.querySelector('input[name="question-' + index + '"]:checked');
    fieldset.classList.remove("correcte", "incorrecte", "sans-reponse");
    const ancienFeedback = fieldset.querySelector(".feedback");
    if (ancienFeedback !== null) {
      ancienFeedback.remove();
    }
    const texteBonneReponse = LETTRES[question.bonne] + ". " + question.choix[question.bonne];
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    if (choixCoche === null) {
      sansReponse.push(index + 1);
      fieldset.classList.add("sans-reponse");
      feedback.classList.add("oublie");
      feedback.textContent = "Sans réponse. La bonne réponse était : " + texteBonneReponse + ". " + question.explication;
    } else if (Number(choixCoche.value) === question.bonne) {
      score = score + 1;
      fieldset.classList.add("correcte");
      feedback.classList.add("ok");
      feedback.textContent = "Correct ! " + question.explication;
    } else {
      const indexCoche = Number(choixCoche.value);
      const texteMauvaiseReponse = LETTRES[indexCoche] + ". " + question.choix[indexCoche];
      fieldset.classList.add("incorrecte");
      feedback.classList.add("ko");
      feedback.textContent = "Incorrect. Votre réponse : " + texteMauvaiseReponse + ". La bonne réponse était : " + texteBonneReponse + ". " + question.explication;
    }
    fieldset.appendChild(feedback);
    corrections.push("Question " + (index + 1) + " : " + texteBonneReponse);
  });
  const total = questions.length;
  const noteSur20 = Math.round((score / total) * 20 * 10) / 10;
  let appreciation = "";
  if (score === total) {
    appreciation = "Parfait, sans faute !";
  } else if (score >= total * 0.75) {
    appreciation = "Très bon niveau !";
  } else if (score >= total / 2) {
    appreciation = "Bon travail, quelques révisions seront utiles.";
  } else {
    appreciation = "Le quiz est à refaire : relisez vos cours puis cliquez sur « Recommencer ».";
  }
  contenuResultat.innerHTML = "";
  const pNote = document.createElement("p");
  pNote.className = "note";
  pNote.textContent = "Note : " + noteSur20 + " / 20";
  contenuResultat.appendChild(pNote);
  const pDetail = document.createElement("p");
  pDetail.textContent = "Détail : " + score + " bonne(s) réponse(s) sur " + total + ". " + appreciation;
  contenuResultat.appendChild(pDetail);
  const pSansReponse = document.createElement("p");
  if (sansReponse.length > 0) {
    pSansReponse.className = "feedback oublie";
    pSansReponse.textContent = "Questions sans réponse : n° " + sansReponse.join(", ") + ". Elles sont encadrées en jaune dans le questionnaire.";
  } else {
    pSansReponse.className = "feedback ok";
    pSansReponse.textContent = "Toutes les questions ont reçu une réponse.";
  }
  contenuResultat.appendChild(pSansReponse);
  const titreListe = document.createElement("h3");
  titreListe.textContent = "Liste des bonnes réponses";
  contenuResultat.appendChild(titreListe);
  const liste = document.createElement("ul");
  corrections.forEach(function (ligne) {
    const li = document.createElement("li");
    li.textContent = ligne;
    liste.appendChild(li);
  });
  contenuResultat.appendChild(liste);
  questions.forEach(function (question, index) {
    const radios = document.querySelectorAll('input[name="question-' + index + '"]');
    radios.forEach(function (radio) {
      radio.disabled = true;
    });
  });
  boutonValider.classList.add("cache");
  boutonRecommencer.classList.remove("cache");
  zoneResultat.classList.remove("cache");
  zoneResultat.focus();
  zoneResultat.scrollIntoView({ behavior: "smooth", block: "start" });
}
function reinitialiserQuiz() {
  formulaire.reset();
  questions.forEach(function (question, index) {
    const fieldset = document.getElementById("question-" + index);
    fieldset.classList.remove("correcte", "incorrecte", "sans-reponse");
    const feedback = fieldset.querySelector(".feedback");
    if (feedback !== null) {
      feedback.remove();
    }
    const radios = fieldset.querySelectorAll('input[type="radio"]');
    radios.forEach(function (radio) {
      radio.disabled = false;
    });
  });
  zoneResultat.classList.add("cache");
  contenuResultat.innerHTML = "";
  boutonValider.classList.remove("cache");
  boutonValider.disabled = false;
  boutonRecommencer.classList.add("cache");
  document.getElementById("titre-quiz").scrollIntoView({ behavior: "smooth", block: "start" });
}
afficherQuestions();
formulaire.addEventListener("submit", validerQuiz);
boutonRecommencer.addEventListener("click", reinitialiserQuiz);
