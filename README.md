# PinkMove — Site web (projet scolaire)

Site vitrine en **HTML5, CSS3 et JavaScript vanilla** pour l'entreprise
fictive PinkMove (transport, livraison et logistique).

> Aucun framework, aucune bibliothèque externe, aucune base de données.
> Le site fonctionne simplement en ouvrant `index.html` dans un navigateur.

## Structure du projet

```
pinkmove/
├── index.html         Page d'accueil
├── services.html       Page "Nos services"
├── contact.html         Page de contact (formulaire de démonstration)
├── css/
│   └── style.css        Tous les styles du site
├── js/
│   └── script.js         Menu mobile, bouton "retour en haut", notification
├── fonts/
│   └── montserrat-variable.woff2   Police Montserrat (hébergée localement)
└── images/
    ├── hero-delivery.svg   Illustration de la bannière d'accueil
    └── README.txt           Explication + comment remplacer les images
```

---

## Questions / réponses pédagogiques

### 1. À quoi sert `index.html` ?
C'est la **page d'accueil** du site, celle que les visiteurs voient en
premier. Elle contient le grand titre d'accueil (hero), la présentation de
l'entreprise, les statistiques, et l'appel à l'action final.

### 2. À quoi sert `services.html` ?
C'est la page qui **présente les 4 services** de PinkMove (livraison de
colis, transport de marchandises, solutions logistiques, suivi des
livraisons) sous forme de cartes, ainsi que les raisons de choisir
PinkMove.

### 3. À quoi sert `style.css` ?
C'est le fichier qui donne son **apparence** au site : les couleurs (rose),
les espacements, les polices, la mise en page en colonnes, les effets au
survol des boutons/cartes, et l'adaptation du site aux petits écrans
(responsive). Toutes les pages HTML partagent ce même fichier, donc un
changement dans `style.css` s'applique partout d'un coup.

### 4. À quoi sert `script.js` ?
C'est le fichier qui ajoute un peu **d'interactivité** :
- ouvrir/fermer le menu sur mobile,
- afficher le bouton "retour en haut" quand on descend sur la page,
- afficher un petit message de confirmation après l'envoi du formulaire
  de contact.

Sans ce fichier, le site fonctionne quand même (il reste juste moins
interactif) — c'est volontaire : le HTML/CSS ne dépend jamais du JS.

### 5. Comment modifier la couleur rose ?
Tout est centralisé en haut du fichier `css/style.css`, dans le bloc
`:root { ... }` :

```css
:root {
  --rose-principal: #ec4899;
  --rose-fonce: #be185d;
  --rose-clair: #fce7f3;
}
```

Il suffit de changer ces codes couleur (des codes hexadécimaux) pour que
**tout le site** change automatiquement, car chaque style du site
réutilise ces variables au lieu d'écrire la couleur partout.

### 6. Comment remplacer les images ?
1. Choisis une image libre de droits (par exemple sur pexels.com ou
   unsplash.com).
2. Mets-la dans le dossier `images/`.
3. Dans le fichier HTML concerné (par exemple `index.html`), remplace la
   valeur de l'attribut `src` de la balise `<img>` par le nom de ta
   nouvelle image :

```html
<img src="images/ma-nouvelle-image.jpg" alt="Description de l'image" />
```

N'oublie pas de changer aussi le texte `alt` pour qu'il décrive la
nouvelle image (important pour l'accessibilité).

### 7. Comment ajouter une nouvelle page ?
1. Copie un fichier existant, par exemple `services.html`, et renomme la
   copie (par exemple `apropos.html`).
2. Modifie le `<title>` et le contenu à l'intérieur de `<main>`.
3. Ajoute un lien vers cette nouvelle page dans le menu de navigation
   (`<nav class="nav-liens">`) et dans le pied de page, sur **toutes**
   les pages du site.

### 8. Comment ouvrir le site localement ?
Le plus simple : double-clique sur le fichier `index.html`, il s'ouvre
directement dans ton navigateur (Chrome, Firefox, Edge...).

Si tu préfères utiliser un petit serveur local (utile pour éviter certains
comportements particuliers des navigateurs) :

```bash
python3 -m http.server 8080
```

puis va sur `http://localhost:8080` dans ton navigateur.

### 9. Comment publier gratuitement le site avec GitHub Pages ?
1. Crée un compte sur [github.com](https://github.com) si tu n'en as pas.
2. Crée un nouveau dépôt (repository), par exemple nommé `pinkmove`.
3. Mets tous les fichiers de ce dossier (`index.html`, `services.html`,
   `contact.html`, `css/`, `js/`, `images/`) dans ce dépôt.
4. Va dans **Settings → Pages** du dépôt.
5. Dans "Branch", choisis `main` (ou `master`) et le dossier `/ (root)`,
   puis clique sur "Save".
6. Après une minute ou deux, GitHub affiche l'URL publique du site
   (quelque chose comme `https://ton-nom.github.io/pinkmove/`).

Alternative tout aussi simple : sur [app.netlify.com/drop](https://app.netlify.com/drop),
glisse-dépose directement le dossier du projet pour obtenir une URL
immédiatement, sans compte GitHub.

---

## Vérifications effectuées

- Les liens entre les pages (Accueil / Nos services / Contact) fonctionnent.
- `style.css` et `script.js` sont bien liés dans chaque page HTML.
- Le site fonctionne sans serveur ni base de données.
- Le site s'ouvre directement en double-cliquant sur `index.html`.
- Le menu mobile s'ouvre/se ferme correctement sur petit écran.
- Le bouton "retour en haut" apparaît au scroll et ramène en haut de page.
- Toutes les images ont un attribut `alt` descriptif.
- Aucune erreur dans la console JavaScript du navigateur.
