# Carnet Tropikal — site vitrine

Site statique (HTML + CSS + JS, sans dépendance) : il s'héberge tel quel sur Netlify, Cloudflare Pages, o2switch, etc.

- `index.html` : contenu de la page
- `styles.css` : charte (terracotta / sable / vert palme, polices Fraunces, Caveat, DM Sans)
- `script.js` : menu mobile, animations, quiz « Quel voyageur es-tu ? », newsletter
- `assets/` : logo, photos, aperçus des carnets

## Vidéo d'accueil
`assets/hero.mp4` (1080p, ordinateur) et `assets/hero-mobile.mp4` (720p, téléphone), sans son, en boucle avec fondu.
`assets/hero-poster.jpg` s'affiche pendant le chargement. Pour changer de vidéo, remplacer ces fichiers en gardant les mêmes noms.

## À compléter avant la mise en ligne
- Contact : +590 691 26 10 39 (téléphone et WhatsApp), carnettropikal@gmail.com — à remplacer par contact@… le moment venu (`index.html` pied de page et `CONTACT_EMAIL` dans `script.js`).
- Newsletter : renseigner `NEWSLETTER_URL` dans `script.js` (sinon l'inscription ouvre un e-mail prérempli vers carnettropikal@gmail.com).
- Domaine : https://carnet-tropikal.com, hébergé sur GitHub Pages (fichier CNAME). L'ancienne adresse carnet-tropikal.tropikalconciergerie.com doit être redirigée chez son hébergeur.
- Boutons « Choisir ce carnet » : pointent vers la page contact (comme l'ancien site), à remplacer par les liens de vente.
