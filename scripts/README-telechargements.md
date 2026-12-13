# Applications mobiles Bomoi

Le centre `/telechargements/` présente les applications et leurs guides.
Les pages `/telechargements/bomoi-pos/`,
`/telechargements/bomoi-exchange-pos/` et
`/telechargements/bomoi-stock-client/` sont conservées.

Depuis le 26 novembre 2026, les téléchargements APK, leurs métadonnées,
leurs boutons et leur restauration au build sont retirés du site.
Les liens Google Play de BS POS et BS Client, fournis le 13 décembre 2026,
sont centralisés dans `app/downloads/catalog.ts` et repris sur le centre de
téléchargements, les pages Android et les fiches produits :

- BS POS : https://play.google.com/store/apps/details?id=com.bomoi.stock.pos
- BS Client : https://play.google.com/store/apps/details?id=com.bomoi.stock.customer

Exchange POS conserve la mention « Google Play — à venir » tant que son lien
n’a pas été communiqué.

Les guides web et les manuels PDF restent accessibles.
La politique de confidentialité de BS Client est disponible à
`/confidentialite/bs-client/` après le déploiement du site.

`npm run build` prépare le site statique dans `out`, servi directement par IIS.
La publication suit le push utilisateur, puis le pull et le build sur le VPS,
selon [README-IIS.md](../README-IIS.md).

Les API de compteurs sont retirées du site statique. Les bases historiques
conservées hors du site peuvent être archivées.
