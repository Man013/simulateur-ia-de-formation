# SIMULATEUR IA DE FORMATION

Projet indépendant — interface initiale (Phase 1).

## Prérequis
- Node.js LTS
- npm
- Git (recommandé)
- Un compte GitHub et Netlify pour le déploiement ultérieur

## Lancer localement
1. Ouvrir un terminal dans ce dossier.
2. Installer les dépendances : `npm install`
3. Démarrer le serveur local : `npm run dev`
4. Ouvrir l'adresse locale affichée par Netlify CLI.

Pour une vérification rapide sans installation, ouvrir `index.html` dans un navigateur.

## Structure
- `index.html` : structure de l'interface.
- `assets/css/styles.css` : identité visuelle et responsive.
- `assets/js/app.js` : interactions de démonstration.
- `netlify.toml` : configuration initiale Netlify.
- `netlify/functions/` : futur emplacement des fonctions backend.

## État actuel
Cette version est une maquette frontend fonctionnelle : navigation, menu mobile et fenêtre de sélection de scénario. Elle ne contient pas encore de véritable conversation IA, d'authentification, de stockage ni de notation. Ces fonctions seront développées dans les phases suivantes.

## Sécurité
Ne jamais placer une clé API, un mot de passe ou un secret dans les fichiers HTML, CSS ou JavaScript envoyés au navigateur. Les secrets seront configurés dans les variables d'environnement Netlify lors de l'intégration du backend.
