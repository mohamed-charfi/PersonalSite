# Rapport de mini-projet — Site web personnel

| | |
|---|---|
| **Module** | Programmation Web I |
| **Niveau** | 1ère année Génie Informatique — IIT |
| **Étudiant** | Mohamed Charfi |
| **Encadrant(e)** | `[À COMPLÉTER]` |
| **Année universitaire** | 2026-2027 |
| **Dépôt GitHub / site publié** | `[À COMPLÉTER]` |

---

## 1. Introduction et objectifs

L'objectif de ce mini-projet est de réaliser un **site web personnel statique** de 10 pages avec les trois technologies de base du web : **HTML5** (structure), **CSS3** (présentation) et **JavaScript** (interactivité), sans framework ni librairie.

Objectifs visés :

- mettre en pratique les balises sémantiques (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`) ;
- utiliser une feuille de style unique, responsive (flexbox, grid, media queries) ;
- programmer deux fonctionnalités interactives : un **quiz de 12 questions** et un **formulaire de contact** validé en JavaScript puis envoyé via Formspree ;
- publier le site sur **GitHub Pages**.

## 2. Arborescence du projet

```text
projet/
├── index.html          # Accueil : présentation, biographie, réseaux sociaux
├── parcours.html       # Diplômes (licence, baccalauréat) et formation actuelle
├── competences.html    # Langages, frameworks, outils, SGBD, méthodes
├── experiences.html    # Projets web en entreprise (E2ME, Expertise, ICS)
├── evenements.html     # Formations et activités (4 cartes)
├── matieres.html       # Matières étudiées et projets web
├── passions.html       # Passions et sports (6 cartes)
├── quiz.html           # Quiz de 12 questions sur les bases du Web
├── contact.html        # Formulaire de contact (Formspree)
├── temoignage.html     # Témoignage sur l'IIT (en préparation)
├── css/
│   └── style.css       # Feuille de style unique, thème bleu
├── js/
│   ├── quiz.js         # Logique du quiz
│   └── contact.js      # Validation du formulaire de contact
├── images/             # 13 images provisoires au format SVG
├── README.md           # Notice d'utilisation et de publication
└── rapport.md          # Ce rapport
```

## 3. Organisation des fichiers

| Élément | Rôle |
|---|---|
| **10 pages HTML** | Une page par rubrique. Chaque page contient le même en-tête et le même menu de 10 liens ; la page courante est repérée par `class="active"` et `aria-current="page"`. |
| **`css/style.css`** | Seule feuille de style, appelée par les 10 pages. Organisée en sections numérotées et commentées. Le thème est **bleu** (variables `:root` : `--principale`, `--accent`…). |
| **`js/quiz.js`** | Chargé uniquement par `quiz.html` : données des 12 questions, génération du formulaire, calcul de la note, correction, réinitialisation. |
| **`js/contact.js`** | Chargé uniquement par `contact.html` : vérification des 4 champs et affichage des messages d'erreur. |
| **`images/`** | 13 images provisoires (SVG) : photo de profil, 2 diplômes, 4 événements, 6 passions. Aucune photo réelle n'étant fournie, chaque visuel porte la mention « image provisoire à remplacer » et peut être remplacé par une photo `.jpg` ou `.png`. |

**Structure HTML commune.** En-tête (`header`) avec logo et menu (`nav` > `ul.menu`), contenu principal (`main`) découpé en sections (`section`), blocs de contenu autonomes (`article`), colonnes latérales (`aside`), images et extraits légendés (`figure`), pied de page (`footer`). Tous les liens sont **relatifs** et toutes les images ont un attribut `alt`.

**Feuille de style unique.** Couleurs et tailles sont centralisées dans des variables CSS (`:root`). La mise en page utilise **flexbox** (en-tête, menu, pied de page, boutons), **grid** (hero, grilles de cartes, deux colonnes) et **trois media queries** (860 px, 640 px, 520 px) pour tablettes et téléphones.

**Contenu.** Le site présente Mohamed Charfi, étudiant en 1ère année Génie Informatique à l'IIT (2026-2027), titulaire d'une Licence en Technologie de l'Informatique (ISET Sfax, 2026, mention Bien) et d'un Baccalauréat (Lycée Abou Kacem Chebbi, 2021, mention Très bien).

## 4. Fonctionnement du quiz (`js/quiz.js`)

Thème : les bases du Web (HTML, CSS, JavaScript).

1. **Données** : un tableau `questions` de 12 objets `{ enonce, choix, bonne, explication }`. `bonne` est l'index de la bonne réponse (de 0 à 3).
2. **Génération** : `afficherQuestions()` crée pour chaque question un `fieldset` avec un `legend` et 4 boutons radio de même `name` (`question-0`, `question-1`…).
3. **Validation** : au clic sur « Valider », `validerQuiz()` parcourt les 12 questions et lit le bouton coché avec `querySelector('input[name="question-i"]:checked')` :
   - aucun bouton coché → question marquée « sans réponse » (encadré jaune) et ajoutée à la liste `sansReponse` ;
   - bonne réponse → score + 1, encadré vert ;
   - mauvaise réponse → encadré rouge avec la réponse donnée et la bonne réponse.
   La note est ramenée sur 20 : `Math.round((score / 12) * 20 * 10) / 10`. Le bloc résultat affiche la note, le détail, les numéros des questions sans réponse et la **liste des bonnes réponses**. Les réponses sont verrouillées et le bouton « Valider » laisse place à « Recommencer ».
4. **Réinitialisation** : `reinitialiserQuiz()` vide le formulaire (`reset()`), retire couleurs et corrections, réactive les boutons radio, masque le résultat et réaffiche « Valider ».

## 5. Formulaire de contact et Formspree

Le site étant statique, aucun serveur ne peut recevoir d'email. Le formulaire utilise donc **Formspree** : l'attribut `action` pointe vers `https://formspree.io/f/mgayrnkg`.

- **Validation (`js/contact.js`)** : nom ≥ 2 caractères, email conforme à une expression régulière, sujet ≥ 3 caractères, message ≥ 10 caractères. Les erreurs s'affichent en rouge sous chaque champ ; le premier champ invalide reçoit le focus.
- **Fonctionnement** : Formspree reçoit les données en POST et les renvoie par email au propriétaire du formulaire. Au premier envoi, Formspree peut demander une confirmation par email (cliquer sur le lien reçu, puis renvoyer un message).
- **Sécurité** : champ caché `_gotcha` (piège anti-spam) et champ caché `_subject` (objet de l'email).
- **Changement d'identifiant** : remplacer `mgayrnkg` dans l'attribut `action` de `contact.html` (procédure détaillée dans le `README.md`). Si l'attribut contient le texte d'exemple `VOTRE_ID_FORMSPREE`, l'envoi est bloqué et un message d'avertissement s'affiche.

## 6. Emplacements pour les captures d'écran

Créer un dossier `captures/` à la racine du projet, y enregistrer les images (format PNG, par exemple `01-accueil.png`), puis remplacer chaque encadré ci-dessous par la ligne Markdown indiquée.

> **Capture 1 — Page d'accueil, vue ordinateur** (en-tête, hero, biographie, réseaux sociaux) — fichier : `captures/01-accueil.png`
> `![Capture d'écran de la page d'accueil](captures/01-accueil.png)`

> **Capture 2 — Page Parcours** (diplômes et images provisoires) — fichier : `captures/02-parcours.png`
> `![Capture d'écran de la page Parcours](captures/02-parcours.png)`

> **Capture 3 — Page Compétences** (grille des familles + schéma) — fichier : `captures/03-competences.png`
> `![Capture d'écran de la page Compétences](captures/03-competences.png)`

> **Capture 4 — Page Expériences** (frise des projets web) — fichier : `captures/04-experiences.png`
> `![Capture d'écran de la page Expériences](captures/04-experiences.png)`

> **Capture 5 — Page Événements** (4 cartes avec images) — fichier : `captures/05-evenements.png`
> `![Capture d'écran de la page Événements](captures/05-evenements.png)`

> **Capture 6 — Page Matières & TP** (tableau + projets web) — fichier : `captures/06-matieres.png`
> `![Capture d'écran de la page Matières et TP](captures/06-matieres.png)`

> **Capture 7 — Page Passions** (6 cartes, sports et loisirs) — fichier : `captures/07-passions.png`
> `![Capture d'écran de la page Passions](captures/07-passions.png)`

> **Capture 8 — Quiz avant validation** (12 questions générées) — fichier : `captures/08-quiz-avant.png`
> `![Capture d'écran du quiz avant validation](captures/08-quiz-avant.png)`

> **Capture 9 — Quiz après validation** (note, corrections verte/rouge/jaune, liste des bonnes réponses, bouton Recommencer) — fichier : `captures/09-quiz-apres.png`
> `![Capture d'écran du quiz après validation](captures/09-quiz-apres.png)`

> **Capture 10 — Formulaire de contact avec erreurs de validation** — fichier : `captures/10-contact-erreurs.png`
> `![Capture d'écran du formulaire avec erreurs](captures/10-contact-erreurs.png)`

> **Capture 11 — Email de test reçu via Formspree** — fichier : `captures/11-email-formspree.png`
> `![Capture d'écran de l'email reçu](captures/11-email-formspree.png)`

> **Capture 12 — Site en affichage mobile** (menu et cartes empilés) — fichier : `captures/12-mobile.png`
> `![Capture d'écran du site sur mobile](captures/12-mobile.png)`

> **Capture 13 — Page Témoignage IIT** — fichier : `captures/13-temoignage.png`
> `![Capture d'écran de la page Témoignage](captures/13-temoignage.png)`

> **Capture 14 — Site publié sur GitHub Pages** (URL visible dans la barre d'adresse) — fichier : `captures/14-github-pages.png`
> `![Capture d'écran du site publié sur GitHub Pages](captures/14-github-pages.png)`

## 7. Tests et vérifications

| Vérification | Méthode | Résultat |
|---|---|---|
| Balises sémantiques | Contrôle automatique des 8 balises sur les 10 pages | Présentes sur les 10 pages |
| Liens internes et images | Contrôle de chaque `href`/`src` relatif | 0 lien cassé, 13 images trouvées |
| Attributs `alt` | Contrôle des 13 balises `<img>` | 13 / 13 renseignés |
| Équilibre des balises | Contrôle des balises structurantes des 10 pages | OK sur les 10 pages |
| Menu de navigation | Comparaison des menus et du lien actif | Menu identique sur 10 pages, 1 seul lien actif par page |
| Syntaxe JavaScript | `node --check js/quiz.js` et `js/contact.js` | Aucune erreur |
| Rendu réel des 10 pages | Chrome sans interface (CDP) : chargement, CSS, images, erreurs JS, débordement horizontal de 320 à 1280 px | 10/10 pages chargées sans erreur JS ; CSS et 13/13 images chargées ; 0 débordement horizontal |
| Quiz | Tests automatisés (DOM simulé + Chrome sans interface) | 12 questions, 48 radios ; 8 bonnes / 2 fausses / 2 sans réponse → **13.3 / 20**, liste des 12 bonnes réponses, questions 11 et 12 signalées sans réponse ; 12/12 → **20 / 20** ; 0/12 → **0 / 20** et 12 questions signalées ; « Recommencer » remet tout à zéro |
| Formulaire de contact | Tests automatisés (DOM simulé + Chrome sans interface) | 4 champs vides signalés, email `amine@` refusé puis accepté après correction, envoi bloqué avec le texte d'exemple, envoi autorisé avec `mgayrnkg` |
| Liens externes | Requêtes HTTP (GitHub, LinkedIn, Formspree) | GitHub : HTTP 200 ; LinkedIn : HTTP 999 (blocage des requêtes automatisées, lien valide) ; Formspree : HTTP 405 en GET (normal, envoi uniquement en POST) |
| Envoi réel d'un email via Formspree | Formulaire publié + boîte mail | `[À COMPLÉTER]` |
| Validation du code HTML/CSS | Validateur du W3C (https://validator.w3.org/) | `[À COMPLÉTER]` |
| Affichage mobile (mode responsive) | Chrome sans interface, largeurs 320, 360, 390, 414, 768 et 1280 px | 10/10 pages sans débordement horizontal ; captures à refaire sur un vrai téléphone |
| Publication GitHub Pages | Ouverture de l'URL publique | `[À COMPLÉTER]` |

## 8. Difficultés rencontrées et solutions

- **Informations personnelles fournies dans un second temps** : le site a d'abord été construit avec des étiquettes temporaires, puis rempli avec les informations réelles. Les éléments non fournis (photos, avis sur l'IIT) ont été traités sans rien inventer.
- **Aucune photo réelle dans `images/`** : les 13 visuels sont des SVG provisoires clairement légendés ; il suffit de les remplacer par les vraies photos et d'adapter les attributs `alt`.
- **Formulaire sans serveur** : utilisation de Formspree, avec validation JavaScript et piège anti-spam.
- **Menu responsive sans JavaScript** : le menu utilise `flex-wrap` et se replie sur plusieurs lignes, avec des media queries pour réduire les espacements sur téléphone.
- **Tableau des matières sur petit écran** : le tableau est placé dans un conteneur à défilement horizontal (`overflow-x: auto`).
- **Extraits de code sur téléphone** : les blocs `<pre>` provoquaient un débordement horizontal de la page à moins de 420 px. Les enfants de grilles et de cartes ont reçu `min-width: 0`, les extraits `max-width: 100%` (défilement interne) et les réponses longues du quiz `overflow-wrap: anywhere`.
- **Question du quiz sans réponse** : un bouton radio ne peut pas être « obligatoire » par question sans bloquer la validation ; le choix a été de signaler les questions non répondues en jaune et de les lister dans le résultat.

## 9. Conclusion

Ce mini-projet a permis de mettre en œuvre l'ensemble du programme de Programmation Web I : structure sémantique HTML5, feuille de style unique et responsive, et JavaScript pour l'interactivité (quiz et validation de formulaire). Le site est prêt à être complété (photos, témoignage) puis publié gratuitement sur GitHub Pages. Les compétences acquises — organisation des fichiers, manipulation du DOM, événements, validation de données — pourront être réutilisées dans les projets des années suivantes.

## Références

- MDN Web Docs (français) : https://developer.mozilla.org/fr/
- W3Schools : https://www.w3schools.com/
- Formspree (documentation) : https://help.formspree.io/
- GitHub Pages (documentation) : https://docs.github.com/pages
- Validateur HTML du W3C : https://validator.w3.org/
