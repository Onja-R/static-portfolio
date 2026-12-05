# Portfolio — Onja

Portfolio statique francophone d'Onja, Data Architect spécialisé SAP BW/4HANA et Microsoft Fabric.

Le site présente le parcours professionnel, les compétences, les missions réalisées et un formulaire de contact.

## Aperçu

- Page unique avec navigation vers les sections À propos, Compétences, Projets et Contact
- Design responsive avec thèmes clair et sombre
- Curseur personnalisé sur les appareils compatibles
- Effets GSAP et ScrollTrigger sur les projets
- Polices hébergées localement
- Formulaire de contact avec protection anti-spam Formward/Cap
- Page dédiée à la confidentialité

## Technologies

- HTML5
- CSS3 : variables CSS, Grid et Flexbox
- JavaScript vanilla
- GSAP et ScrollTrigger
- Formward pour l'envoi du formulaire
- Cap pour la vérification anti-bot

## Structure

```text
.
├── index.html
├── confidentialite.html
├── assets/
│   ├── fonts/
│   └── icons/
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── typewriter.js
│   ├── gsap.js
│   ├── gsap.min.js
│   ├── ScrollTrigger.min.js
│   ├── cap-config.js
│   └── cap/
└── README.md
```

## Scripts JavaScript

- `js/main.js` : thème, année du pied de page, formulaire de contact et curseur personnalisé
- `js/typewriter.js` : chargement du script d'effets de saisie
- `js/gsap.js` : animations des projets au défilement
- `js/cap-config.js` : configuration locale des fichiers nécessaires à la vérification Cap

## Aperçu local

Le projet ne nécessite ni compilation ni gestionnaire de dépendances.

Ouvrir directement `index.html` dans un navigateur, ou servir le dossier avec un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000/>.

## Configuration du contenu

Les informations principales sont définies dans `index.html` :

- parcours professionnel dans la section **À propos**
- technologies dans la section **Compétences**
- missions dans la section **Projets**
- coordonnées et formulaire dans la section **Contact**

Le thème visuel peut être ajusté dans les variables CSS au début de `css/style.css`.

## Formulaire de contact

Le formulaire utilise Formward et le widget Cap. Sa configuration se trouve dans :

- `index.html` : champs, widget Cap et endpoint de soumission
- `js/main.js` : requête `POST` et gestion des états du formulaire
- `js/cap-config.js` : ressources locales utilisées par le widget

Pour utiliser vos propres endpoints, remplacez les identifiants Formward et les adresses de contact présentes dans `index.html` et `js/main.js`.

## Déploiement

Le site peut être publié avec GitHub Pages :

1. Ouvrir **Settings > Pages** dans le dépôt GitHub.
2. Choisir **Deploy from a branch**.
3. Sélectionner la branche principale et le dossier `/ (root)`.
4. Enregistrer.

URL du dépôt : <https://github.com/Onja-R/Static-Portfolio>

## Confidentialité

La page [`confidentialite.html`](confidentialite.html) décrit le traitement des données du formulaire et doit être complétée avec les informations personnelles, juridiques et la durée de conservation réellement utilisées.
