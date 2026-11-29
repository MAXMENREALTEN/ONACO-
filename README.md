# Onaco — site vitrine (version cadeau)

Copie statique autonome du site proposé pour Onaco (restaurant portugais, Le Perreux-sur-Marne).

Le dossier se suffit à lui-même : HTML, CSS, JavaScript, polices et images sont inclus. Aucune dépendance à space-z.ai ni à un CDN tiers n’est nécessaire pour afficher le site.

## Mettre en ligne (adresse propre, sans space-z.ai)

Choisir l’une de ces options, puis utiliser l’URL obtenue dans le message Instagram.

### 1. Vercel (adresse du type `https://onaco-restaurant.vercel.app`)

1. Créer un compte gratuit ou se connecter sur https://vercel.com
2. Dans ce dossier : `npx vercel login` puis `npx vercel --yes --name onaco-restaurant --prod`
3. L’adresse de production sera du type `https://onaco-restaurant.vercel.app`

### 2. Netlify Drop (adresse du type `https://….netlify.app`)

1. Ouvrir https://app.netlify.com/drop
2. Glisser-déposer ce dossier (celui qui contient `index.html`), ou le fichier `onaco-site-live.zip`
3. Renommer le site en `onaco-restaurant` dans les paramètres Netlify si le nom est disponible

### 3. GitHub Pages (adresse du type `https://<compte>.github.io/onaco-restaurant/`)

1. Créer un dépôt public `onaco-restaurant` et y envoyer le contenu de ce dossier (`index.html` à la racine)
2. Settings → Pages → branche principale, dossier `/ (root)`

## Notes

- Le formulaire de réservation n’envoie rien : le bouton affiche « Demande envoyée » pendant quelques secondes, comme sur la proposition d’origine.
- Le lien Instagram pointe vers https://www.instagram.com/onaco_restaurant/
