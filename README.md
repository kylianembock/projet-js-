# Mini-projet "Cinéma" (OMDb)

Petit site statique en JavaScript (sans framework) pour explorer les films via l'API OMDb.

## Installation
- Prérequis : Node.js 18+.
- Installer les dépendances : `npm install` (facultatif, `npx serve` fonctionne aussi sans install globale).

## Lancement du serveur local
- Démarrer : `npm start`
- Ouvrir : http://localhost:3000 (ou l'URL indiquée par le serveur) puis naviguer vers `index.html`, `search.html` ou `movie.html`.

## Pages
- `index.html` : films tendances + chargement dynamique des sorties 2024.
- `search.html` : recherche en temps réel avec pagination (bouton "Charger plus").
- `movie.html` : fiche détaillée d'un film (titre, poster, résumé, genre, acteurs, notes, date DVD formatée).

## Structure des fichiers
- `assets/css/styles.css` : styles globaux responsives.
- `assets/js/api.js` : appels OMDb (fetch + gestion d'erreurs).
- `assets/js/dom.js` : helpers DOM (cartes films, messages, reset).
- `assets/js/utils.js` : utilitaires (formatage de date, debounce).
- `assets/js/index.js` : logique page d'accueil.
- `assets/js/search.js` : logique recherche en temps réel + pagination.
- `assets/js/movie.js` : récupération et rendu des détails d'un film.

## Bonnes pratiques Git
- Créer un dépôt privé GitHub.
- Branches claires par fonctionnalité : `main`, `feature/search`, `feature/movie-page`, etc.
- Messages de commit explicites et courts, par ex. :
  - `feat: add movie detail layout`
  - `fix: handle missing poster`
  - `chore: update readme`
- Ouvrir des pull requests pour revue avant fusion, même en solo, afin de documenter l'historique.

## Notes
- L'API utilisée : OMDb (`https://www.omdbapi.com/?apikey=24c52b6f`).
- Seuls les appels `fetch`, le DOM et quelques utilitaires JavaScript de base sont utilisés pour rester proches du cours.
