# CyberMemory - Projet BTS SIO SLAM

CyberMemory est un mini-jeu de memory sur le thème de la cybersécurité.

## Objectif

Le joueur doit retrouver les bonnes paires entre une notion de cybersécurité et sa définition.

Exemples :

- Phishing ↔ Faux message utilisé pour voler des informations.
- Injection SQL ↔ Code SQL malveillant envoyé dans un formulaire.
- XSS ↔ Injection de JavaScript dans une page web.

## Technologies utilisées

- HTML
- CSS
- JavaScript
- LocalStorage

Ce projet est compatible avec GitHub Pages car il ne nécessite pas de serveur PHP ni de base de données MySQL.

## Fonctionnalités

- Saisie du pseudo
- Choix de la difficulté
- Cartes mélangées aléatoirement
- Chronomètre
- Compteur de coups
- Calcul automatique du score
- Classement local avec LocalStorage
- Interface responsive
- Règles affichées dans une fenêtre modale

## Lancement local

Il suffit d'ouvrir le fichier `index.html` dans un navigateur.

## Mise en ligne avec GitHub Pages

1. Créer un dépôt GitHub.
2. Envoyer les fichiers du projet à la racine du dépôt :
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
   - `.nojekyll`
3. Aller dans `Settings > Pages`.
4. Choisir `Deploy from a branch`.
5. Sélectionner la branche `main` et le dossier `/root`.
6. Enregistrer.

## Compétences BTS SIO SLAM mobilisées

- Concevoir et développer une interface web.
- Gérer les interactions utilisateur avec JavaScript.
- Manipuler le DOM.
- Utiliser le stockage local du navigateur.
- Structurer un projet web.
- Tester une application web.
- Préparer une mise en ligne avec GitHub Pages.

## Améliorations possibles

- Ajouter une page d'administration.
- Ajouter plus de questions.
- Ajouter un mode chronométré avec limite de temps.
- Ajouter une base de données si le projet est migré vers PHP/MySQL.
- Ajouter des statistiques détaillées par joueur.
