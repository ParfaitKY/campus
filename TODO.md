# 🚀 Feuille de Route & Améliorations Futures

Voici les pistes d'amélioration pour transformer ce prototype en une plateforme de production robuste.

## 1. Backend & Base de Données (Priorité Haute)
Actuellement, l'application utilise des données fictives (`mockDocuments`).
- **Développement d'une API REST/GraphQL** : (Node.js/Express, NestJS ou Python/Django).
- **Base de Données** : PostgreSQL ou MongoDB pour stocker les utilisateurs, les documents et les transactions.
- **Authentification Réelle** : Système d'inscription/connexion sécurisé (JWT, OAuth avec Google/LinkedIn).

## 2. Gestion des Fichiers & Sécurité
- **Stockage Cloud** : Intégration avec AWS S3, Google Cloud Storage ou Cloudinary pour héberger les fichiers PDF.
- **Liens Sécurisés** : Génération de liens de téléchargement temporaires (Signed URLs) pour éviter le partage non autorisé des liens directs.
- **Aperçu des Documents** : Génération automatique d'aperçus (première page ou filigrane) pour donner un avant-goût sans dévoiler tout le contenu.

## 3. Paiements Réels (Fintech)
- **Intégration API Mobile Money** : Connecter de vraies passerelles de paiement (CinetPay, PayStack, ou intégrations directes Orange/MTN/Wave) pour traiter les transactions réelles.
- **Gestion des Abonnements** : Automatisation du renouvellement et des expirations d'abonnement via des webhooks.

## 4. Fonctionnalités Utilisateur
- **Tableau de bord Étudiant/Chercheur** : Historique des achats, téléchargements, et gestion des documents mis en ligne.
- **Système de Validation** : Interface d'administration pour que le comité académique valide les documents téléversés avant leur publication (workflow de modération).
- **Recherche Avancée** : Moteur de recherche plein texte (Elasticsearch ou Algolia) pour chercher *à l'intérieur* des PDF, pas seulement dans les titres.

## 5. UI/UX & Performance
- **Mode Sombre (Dark Mode)** : Finaliser le support du thème sombre (déjà préparé dans Tailwind).
- **SEO (Référencement)** : Optimisation pour les moteurs de recherche (meta tags dynamiques pour chaque document) pour attirer du trafic organique.
- **PWA (Progressive Web App)** : Rendre le site installable sur mobile pour une expérience proche d'une application native.

## 6. Communauté & Social
- **Notes et Avis** : Permettre aux utilisateurs de noter la pertinence des documents.
- **Profils Auteurs** : Pages dédiées aux chercheurs avec la liste de leurs publications.
