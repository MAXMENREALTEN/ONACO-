# O Naco — site vitrine (version cadeau)

Site statique pour O Naco, restaurant de spécialité portugaise au Perreux-sur-Marne.

Le dossier se suffit à lui-même : HTML, CSS, JavaScript, polices et photos du restaurant sont inclus.

## Contenu

- La carte reprend exactement le menu fourni par le restaurant (entrées, poissons, viandes, desserts), sans ajout inventé.
- Les trois photographies du lieu (façade, salle, bar) sont dans `images/`.
- Le formulaire de réservation n’envoie rien : le bouton affiche « Demande envoyée » pendant quelques secondes.
- Le lien Instagram pointe vers https://www.instagram.com/onaco_restaurant/

Le menu officiel n’indique pas l’adresse complète, le téléphone ni les horaires : ces informations n’ont donc pas été inventées sur le site.

## Appli du restaurateur (`studio.html`)

5 onglets + visuel constant « Plat du jour », tout fonctionne hors ligne et s’enregistre sur l’appareil :
- 🏠 Mon site — infos, horaires, carte (37 plats), export `index.html`
- 📸 Créer une Story — 1080×1920 PNG + légende
- 🗓️ Mes idées & Calendrier — 14 jours, bouton « En faire un post »
- 📣 Posts réseaux — Instagram 1080×1350, Facebook 1200×630, LinkedIn 1200×627, Post Google 1200×900 : image PNG + texte + hashtags adaptés à chaque réseau, contrôle Loi Évin / remises / contrepartie d’avis, historique
- ⭐ Fiche Google & Avis — checklist 15 étapes, 3 QR codes, assistant de réponse aux avis

## Visuel constant « Menu du jour · Entrée + Plat + Dessert »

Un seul cadre graphique partout (bleu nuit #1B2A3D, ruban terre cuite #C8763E, fond crème #FAF6F0, filet doré, serif O Naco, pied `@onaco_restaurant · maxmenrealten.github.io/ONACO-`) :
- Site (`index.html`) : encart sous la photo d’accueil. Par défaut : ruban « Menu du jour · Entrée + Plat + Dessert · 19 € », puis Entrée / Plat / Dessert « À découvrir en salle » et « Cuisiné chaque matin, à découvrir en salle & sur @onaco_restaurant ».
- Appli (`studio.html` › 🏠 Mon site › 🍽️ Menu du jour) : Entrée du jour, Plat du jour, Dessert du jour (vides par défaut), formule et prix du menu (19 €, modifiable), photo ; bouton « Appliquer partout » (site exporté + Instagram 1080×1350 + Post Google 1200×900 + Story 1080×1920 + légendes) et flyer A5 imprimable avec QR code vers le site.
- Code partagé : `js/onaco-plat-du-jour.js` (le même code est intégré dans `studio.html`).
