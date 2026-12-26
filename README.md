# Mini-projet « Site web personnel »

**Auteur :** Mohamed Charfi
**Module :** Programmation Web I — **1ère année Génie Informatique — IIT** (année universitaire 2026-2027)
**Technologies :** HTML5, CSS3, JavaScript (sans framework ni librairie)

Site web personnel statique de 10 pages, avec un quiz interactif de 12 questions et un formulaire de contact fonctionnant sur GitHub Pages grâce à Formspree.

---

## 1. Arborescence du projet

```text
projet/
├── index.html            → Accueil : présentation, biographie, réseaux sociaux
├── parcours.html         → Diplômes (licence, baccalauréat) et formation actuelle
├── competences.html      → Langages, frameworks, outils, SGBD, méthodes
├── experiences.html      → Projets web en entreprise (E2ME, Expertise, ICS)
├── evenements.html       → Formations et activités (4 cartes)
├── matieres.html         → Matières étudiées et projets web
├── passions.html         → Passions et sports (6 cartes)
├── quiz.html             → Quiz de 12 questions sur les bases du Web
├── contact.html          → Formulaire de contact (Formspree)
├── temoignage.html       → Témoignage sur l'IIT (en préparation)
├── css/
│   └── style.css         → Feuille de style UNIQUE, thème bleu
├── js/
│   ├── quiz.js           → Génération, correction et réinitialisation du quiz
│   └── contact.js        → Validation du formulaire de contact
├── images/
│   ├── photo-profil.svg            → Photo de profil (provisoire)
│   ├── diplome-1.svg               → Diplôme de licence (provisoire)
│   ├── diplome-2.svg               → Diplôme du baccalauréat (provisoire)
│   ├── evenement-1.svg … -4.svg    → Formations et activités (provisoires)
│   └── passion-1.svg … -6.svg      → Sports et loisirs (provisoires)
├── README.md             → Ce fichier
└── rapport.md            → Rapport du mini-projet (5 pages maximum)
```

> **Photos :** aucune photo réelle n'a été trouvée dans `images/`. Les 13 images `.svg` sont donc des **images provisoires** (« Image provisoire - à remplacer ») que vous pouvez remplacer par vos propres photos (voir §3).

---

## 2. Ouvrir le site

1. Ouvrir le dossier du projet.
2. Double-cliquer sur **`index.html`** : le site s'ouvre dans le navigateur.
3. Tester le **quiz** (page Quiz) et le **formulaire** (page Contact).

Aucune installation, aucun serveur et aucune commande ne sont nécessaires pour consulter le site.

---

## 3. Contenu du site et personnalisation

### Informations intégrées

| Élément | Contenu |
|---|---|
| Identité | Mohamed Charfi |
| Formation actuelle | 1ère année Génie Informatique – IIT, 2026-2027 |
| Diplômes | Licence en Technologie de l'Informatique – ISET Sfax, 2026, mention Bien ; Baccalauréat – Lycée Abou Kacem Chebbi, 2021, mention Très bien |
| Email | mcharfi212@gmail.com |
| GitHub | https://github.com/mohamed-charfi |
| LinkedIn | https://www.linkedin.com/in/mohamed-charfi-ab7699296/ |
| Localisation | Sfax |
| Compétences | Langages : HTML, CSS, JavaScript, Python, Java, C, PHP. Frameworks : MERN Stack, React, Node.js, Express.js, Next.js, Nest.js, Nuxt.js, Laravel, Angular, Django. Outils : Docker, Power BI. SGBD : MongoDB, MySQL, Oracle. Méthodes : Scrum, Agile. Autres : Machine Learning. En cours d'apprentissage : Three.js, Agent AI, Automation. |
| Expériences | Site e-commerce d'électricité – société E2ME ; site de formation Scrum – société Expertise ; site d'événement et de participation – société ICS (avec AI) |
| Événements / formations | Formation MERN Stack – DevMastery ; formation de secourisme avancé (es3afet aaliya) – Croissant-Rouge (Hilal Ahmar) ; formation en finance (maliya) ; photographe avec les scouts Lajded |
| Matières | Programmation Web ; Programmation Python ; Algorithmique et programmation procédurale en langage C ; Bases de données (préparation à la certification Oracle 1) ; Systèmes d'exploitation ; Architecture des ordinateurs ; Systèmes logiques ; Transmission de données ; Math pour ingénieur I ; Probabilités et statistique ; Comptabilité pour l'ingénieur ; Culture entrepreneuriale ; Préparation à la certification DELF |
| Passions et sports | Kung-fu, sanda, muay thaï, escalade de montagnes, camping, dessin |
| Formulaire | Formspree : https://formspree.io/f/mgayrnkg |
| Couleurs | Thème bleu (variables `:root` dans `css/style.css`) |

### Points restant à compléter

| Élément | État actuel | Où modifier |
|---|---|---|
| **Photos** | 13 images provisoires `.svg` (aucune photo fournie dans `images/`) | Voir « Remplacer une image provisoire » ci-dessous |
| **Témoignage / avis sur l'IIT** | Phrase honnête « en préparation » (aucun avis fourni) | `temoignage.html` |
| **Biographie** | Résumé factuel construit à partir des informations fournies (pas de texte de biographie détaillé) | `index.html`, section « Biographie » |
| **Thème du quiz** | Quiz sur les bases du Web (HTML, CSS, JavaScript) | `quiz.html` (texte du thème) et `js/quiz.js` (tableau `questions`) |
| **Encadrant(e), URL publiée** | Non fournis | `rapport.md` |

### Remplacer une image provisoire

1. Placer la nouvelle photo dans le dossier `images/` (`.jpg` ou `.png`, largeur ≈ 800 px pour les cartes, 600 × 600 px pour la photo de profil).
2. Dans la page HTML concernée, remplacer `src="images/ancien.svg"` par `src="images/ma-photo.jpg"`.
3. Mettre à jour l'attribut `alt` pour décrire précisément l'image (obligatoire).
4. Mettre à jour `width` et `height` si les proportions changent, puis supprimer l'ancien `.svg` s'il n'est plus utilisé.

Correspondance des images provisoires :

| Fichier | Usage | Page |
|---|---|---|
| `photo-profil.svg` | Photo de profil | `index.html` |
| `diplome-1.svg` | Diplôme de licence (ISET Sfax) | `parcours.html` |
| `diplome-2.svg` | Diplôme du baccalauréat | `parcours.html` |
| `evenement-1.svg` | Formation MERN Stack | `evenements.html` |
| `evenement-2.svg` | Formation de secourisme avancé | `evenements.html` |
| `evenement-3.svg` | Formation en finance | `evenements.html` |
| `evenement-4.svg` | Photographie avec les scouts | `evenements.html` |
| `passion-1.svg` | Kung-fu | `passions.html` |
| `passion-2.svg` | Sanda | `passions.html` |
| `passion-3.svg` | Muay Thaï | `passions.html` |
| `passion-4.svg` | Camping | `passions.html` |
| `passion-5.svg` | Dessin | `passions.html` |
| `passion-6.svg` | Escalade de montagnes | `passions.html` |

---

## 4. Formulaire de contact (Formspree)

GitHub Pages ne sert que des fichiers statiques : il ne peut pas recevoir d'email. Le formulaire utilise donc **Formspree**, un service gratuit qui reçoit les données du formulaire et les renvoie par email.

**Configuration actuelle :** l'attribut `action` du formulaire dans `contact.html` pointe vers :

```html
<form id="formulaire-contact" class="formulaire" action="https://formspree.io/f/mgayrnkg" method="POST">
```

**Vérifier le bon fonctionnement :**

1. Ouvrir `contact.html` et envoyer un message de test.
2. Si Formspree demande une confirmation (cela arrive au premier envoi), cliquer sur le lien reçu par email, puis renvoyer un message.
3. Le message doit arriver dans la boîte email associée au formulaire Formspree.

**Changer d'identifiant Formspree :**

1. Aller sur **https://formspree.io**, se connecter (ou créer un compte gratuit) avec l'email destinataire.
2. Cliquer sur **+ New form**, donner un nom (ex. : « Site web personnel ») et indiquer l'email destinataire.
3. Copier l'endpoint affiché de la forme `https://formspree.io/f/abcdwxyz`.
4. Dans `contact.html`, remplacer `mgayrnkg` par le nouvel identifiant dans l'attribut `action` (et, pour rester cohérent, dans l'extrait de code affiché plus bas sur la page).
5. Si l'attribut `action` contient à nouveau le texte d'exemple `VOTRE_ID_FORMSPREE`, `js/contact.js` bloque l'envoi et affiche un message d'avertissement : c'est normal, il suffit de remettre un vrai identifiant.

**Remarques :**

- L'offre gratuite permet environ 50 messages par mois : suffisant pour un site personnel.
- Le champ caché `_gotcha` est un piège anti-spam déjà en place.
- Le champ caché `_subject` définit l'objet de l'email reçu.
- La validation (nom ≥ 2 caractères, email au format valide, sujet ≥ 3 caractères, message ≥ 10 caractères) est faite en JavaScript par `js/contact.js` ; les attributs HTML `required`, `type="email"` et `minlength` servent de secours si JavaScript est désactivé.

---

## 5. Publier le site sur GitHub Pages

### 5.1 Créer le dépôt et envoyer les fichiers

1. Se connecter sur **https://github.com** (compte `mohamed-charfi`).
2. Cliquer sur **+ → New repository**. Nom conseillé : `site-web-personnel`. Visibilité : **Public**. Ne rien cocher d'autre, puis **Create repository**.
3. Ouvrir un terminal **dans le dossier du projet** (clic droit → « Ouvrir dans le terminal », ou `cd` vers le dossier) et exécuter :

   ```bash
   git init
   git add .
   git commit -m "Site web personnel de Mohamed Charfi"
   git branch -M main
   git remote add origin https://github.com/mohamed-charfi/site-web-personnel.git
   git push -u origin main
   ```

   Adapter l'URL si le dépôt porte un autre nom. Si Git n'est pas installé : https://git-scm.com/downloads.

### 5.2 Activer GitHub Pages

1. Sur la page du dépôt : **Settings** → **Pages** (colonne de gauche).
2. Dans **Build and deployment** → **Source** : choisir **Deploy from a branch**.
3. **Branch** : choisir `main` et le dossier `/ (root)`, puis **Save**.
4. Attendre 1 à 2 minutes, puis actualiser la page : l'adresse du site apparaît en haut :
   - `https://mohamed-charfi.github.io/site-web-personnel/` (dépôt `site-web-personnel`) ;
   - ou `https://mohamed-charfi.github.io/` (si le dépôt s'appelle `mohamed-charfi.github.io`).
5. Vérifier que la page d'accueil s'affiche. Tous les liens du site sont **relatifs** (`index.html`, `css/style.css`, `images/…`), donc le site fonctionne dans un sous-dossier comme à la racine.

### 5.3 Mettre à jour le site

Après chaque modification (texte, image, identifiant Formspree…) :

```bash
git add .
git commit -m "Mise à jour du site"
git push
```

GitHub Pages republie le site automatiquement en 1 à 2 minutes.

---

## 6. Vérifications avant de rendre

- [ ] Remplacer les images provisoires `.svg` par de vraies photos (avec un `alt` correct).
- [ ] Rédiger le témoignage sur l'IIT dans `temoignage.html`.
- [ ] Les 10 pages s'ouvrent et le menu fonctionne ; la page active est en surbrillance.
- [ ] Le quiz : 12 questions, note sur 20, correction, questions sans réponse en jaune, bouton « Recommencer ».
- [ ] Le formulaire : messages d'erreur en rouge si champ vide ou email invalide, puis envoi réussi vers Formspree.
- [ ] Le site est lisible sur ordinateur et sur téléphone (réduire la fenêtre).
- [ ] `rapport.md` est complété (encadrant(e), captures d'écran, tests).

---

## 7. Aide-mémoire du code

| Fichier | Rôle |
|---------|------|
| `css/style.css` | Variables de thème (`:root`), en-tête et menu, hero, grilles de cartes, frise, tableaux, quiz, formulaire, pied de page, media queries (860 px, 640 px, 520 px) |
| `js/quiz.js` | Tableau `questions` (12 objets), `afficherQuestions()`, `validerQuiz()`, `reinitialiserQuiz()` |
| `js/contact.js` | Objet `regles` (4 champs), `verifierChamp()`, `verifierFormulaire()`, écoute des événements `blur`, `input`, `submit`, `reset` |

Ressources utiles : MDN Web Docs (https://developer.mozilla.org/fr/), Formspree Docs (https://help.formspree.io/), GitHub Pages Docs (https://docs.github.com/pages).
