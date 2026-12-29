# Prévisualisation locale (pour les développeurs)

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · Français · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## Afficher l’éditeur

### Fichiers et aperçus

- Ouvrez `dist/collection.html` pour comparer les modèles avec photos.
- Gardez index.html à côté pour le lien vers l’éditeur.
- Ouvrez `dist/gallery.html` pour une visite autonome de l’éditeur de bureau, des modèles, de l’aperçu mobile, des deux modes de messagerie, du guide e-mail, de l’export et du guide d’installation.
- La visite utilise des cadres isolés.
- Utilisez `dist/index.html` pour modifier, exporter et enregistrer vos conceptions.
- Choisissez la langue de l’éditeur dans l’en-tête sans modifier la langue du formulaire.
- Les contrôles et messages intégrés de l’environnement d’exécution suivent la langue indépendante du formulaire ; le texte rédigé reste inchangé.
- La configuration, le guide d’installation et le guide e-mail sont disponibles dans les neuf langues prises en charge.
- La configuration d’exemple dans `dist/setup-preview.html` ne possède aucune clé réelle, n’accepte aucun mot de passe, ne peut rien enregistrer et ne peut envoyer d’e-mail.

### Lancer et arrêter l’éditeur

Pour le développement uniquement, installez Node.js, npm et unzip. L’éditeur dans le navigateur et les formulaires exportés n’ont pas besoin de Node.js.

- **Prérequis de tous les tests automatiques (fichier de verrouillage actuel) :** Node.js 22.22.2 ou ultérieur dans la série 22.x, 24.15.0 ou ultérieur dans la série 24.x, ou 26.0.0 ou ultérieur. Cette plage est déterminée par les dépendances des tests DOM.
- **Versions vérifiées localement :** Node 22.23.4 et 26.15.1 (build, tests du modèle et du DOM, génération du site). Node 22.18.0 a réussi le build et les tests du modèle uniquement ; il ne satisfait pas aux prérequis du DOM.
- La CI utilise Node 24 dans la matrice des versions de PHP et vérifie séparément le build, les tests automatiques et la génération du site avec Node 22 et 26. Il n’est pas nécessaire de fixer une version précise.

Sur une copie propre du dépôt, lancez les commandes suivantes.

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- Ouvrez [l’éditeur](http://127.0.0.1:4173/?ui=fr), [la galerie](http://127.0.0.1:4173/gallery.html?ui=fr) ou [l’aperçu de configuration](http://127.0.0.1:4173/setup-preview.html?ui=fr).
- Arrêtez l’éditeur local avec `docker compose stop editor`.
- Si Docker ne peut pas allouer de réseau, utilisez plutôt `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`.
- Son port HTTP est associé à l’interface de bouclage.
- Seul le dossier dist est servi.

## Exécuter les vérifications de livraison

- Utilisez une machine de développement avec les dépendances ci-dessus, Docker Compose fonctionnel et les navigateurs Playwright correspondants.
- La commande d’installation des navigateurs est nécessaire une fois par version de Playwright.
- Les images de conteneurs et les navigateurs peuvent nécessiter un téléchargement.

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### Périmètre des vérifications

- La commande compile l’éditeur, vérifie les fichiers de projet, crée de nouvelles données de test ZIP, contrôle Compose, exécute les conteneurs de test PHP CLI et HTTPS/SMTP isolés, démarre les trois moteurs de navigateur et examine les 84 ZIP statiques à deux tailles de fenêtre.
- Elle exécute également les environnements de test nginx/FPM, inclusion PHP, concurrence bornée, frameworks et WordPress ci-dessous.
- Pour MySQL, fournissez un sous-réseau Docker privé libre (par exemple, `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release` après vérification des routes de l’hôte et de Docker), et mettez d’abord en cache les images MySQL et Apache nécessaires.
- Une seule étape échouée ou ignorée fait terminer la commande avec un statut non nul.
- Les autres vérifications indépendantes s’exécutent quand même.
- Seuls les noms d’étapes et leurs résultats sont enregistrés dans `.tmp/verification.json`.
- Les captures du navigateur vont dans `.tmp/screens/`.
- Le test d’import/ZIP de 300 champs dans le navigateur consigne aussi les durées et les tailles.
- N’utilisez que les images de l’exécution actuelle.
- Gardez le reste de `.tmp/` privé : il contient une clé de configuration temporaire.
- Un résultat positif nécessite encore un examen visuel et des tests d’hébergement et de messagerie séparés.

## Tester l’export PHP

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### Tests PHP CLI et HTTPS

- La suite DOM crée une archive dans .tmp et l’extrait avant cette étape.
- Le conteneur PHP 8.4 CLI lit cet export, vérifie la syntaxe des fichiers PHP, simule la configuration et les soumissions avec CSV et SQLite, construit les messages avec les deux options de chiffrement SMTP et envoie un message local vers un récepteur de test isolé.
- Aucun appel de messagerie externe n’est effectué.
- L’environnement supplémentaire verify-http sert réellement le ZIP en HTTPS et teste la capture d’e-mails locaux et SMTP STARTTLS/SMTPS avec vérification du certificat et identifiants synthétiques ; aucun vrai fournisseur ni point de terminaison public n’est impliqué.
- Le téléchargement initial des images exige une connexion.

### Tests sans Docker

- Pour exécuter le même scénario de requêtes sans Docker, utilisez PHP 8.2+ avec mbstring, fileinfo, sessions, pdo_sqlite et proc_open.
- Exécutez `php tests/requests.php` depuis la racine du dépôt.
- Le scénario CLI ne s’exécute que sur une machine de développement.
- Le formulaire exporté ne nécessite pas proc_open.
- Utilisez un hôte de préproduction dédié en HTTPS pour effectuer les véritables étapes d’installation dans [INSTALL.md](INSTALL.fr.md).

## Capturer des images de l’écran

```sh
npm run screens
```

### Captures d’écran

- Cela démarre un contexte Playwright neuf et hors ligne, puis affiche la compilation locale à l’aide de réponses en mémoire.
- Le script écrit editor.png, editor-ja.png, mobile.png, templates.png, beauty.png, add-template.png, apply-design.png, bookings-mobile.png, preview-mobile.png, button-style.png, export.png, export-mobile.png, install.png, mail-help.png et setup.png dans .tmp/screens.
- Il contrôle les limites de chaque miniature aux largeurs bureau et téléphone.
- Sur macOS, le script peut utiliser Chrome installé.
- Sur les autres plateformes, installez d’abord le navigateur Playwright avec `npx playwright install chromium`.
- N’utilisez que des données fictives dans les captures.
- Le test ne charge jamais votre profil navigateur personnel.

## Scénarios supplémentaires de compatibilité et de concurrence bornée

Utilisez de nouveaux ZIP de test avec `npm test && npm run test:dom`. Aucun point de terminaison public n’est exposé.

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM et concurrence bornée

- Le scénario FPM utilise les images PHP 8.3.36 FPM et nginx:alpine en cache, un volume dédié et un espace de noms de bouclage partagé sans réseau.
- Il réalise de véritables configurations et soumissions HTTPS, CSV, SQLite, des envois PHP mail locaux, des vérifications des données privées et des inclusions PHP dans une page existante, y compris un sous-dossier encodé dans l’URL.
- Le contrôle de concurrence bornée lance 12 sessions de cookies indépendantes contre une limite de 10, vérifie les résultats acceptés et refusés et compare l’ensemble exact des reçus enregistrés dans CSV/SQLite.
- Il ne s’agit pas d’un test de débit maximal ou de charge.

### Intégration aux pages existantes

- Le test d’intégration crée de vrais ZIP via l’éditeur pour namespace, inherit, shadow et iframe, les extrait et charge les fragments générés dans du HTML simple et des environnements CSS officiels verrouillés Bootstrap 5.3.9/Tailwind 4.3.5 aux largeurs bureau et téléphone.
- Les dépendances de frameworks sont réservées aux tests dans .tmp/frameworks.
- Le test contrôle le débordement, les styles hôtes, les IDs de libellés en double, l’héritage typographique et deux soumissions indépendantes ; le récepteur API externe est simulé.
- N’utilisez `--system-chrome` que pour un test limité avec le navigateur installé localement.

### WordPress

- WordPress utilise un réseau interne jetable et une page locale synthétique créée avec WP-CLI en cache.
- Le navigateur lit de véritables ressources et du HTML généré par WordPress via HTTPS, par un pont persistant CLI uniquement avec validation de certificat dans le conteneur isolé, sans ports publiés.
- WordPress 7.1.5 avec Twenty Twenty-Five a été testé.
- Les blocs HTML personnalisés comportant des scripts nécessitent l’autorisation d’enregistrer du HTML non filtré ; ne modifiez pas les rôles publics pour contourner le filtrage WordPress.
- Les quatre intégrations de formulaires statiques sont testées avec une API HTTPS simulée, et non un véritable stockage PHP dans WordPress.
- L’hôte doit toujours fournir un parent privé sûr et inscriptible pour le paquet PHP.
- Ces scénarios de compatibilité locaux sont facultatifs ; ils ne modifient jamais une installation WordPress réelle.

## Validation chez le fournisseur

- Utilisez une installation HTTPS privée et jetable avec sa propre racine du site.
- Vérifiez que le chemin n’est pas un alias d’un site réel.
- N’utilisez que des adresses autorisées et un expéditeur permis par le fournisseur.

```sh
npm run build
node tests/prepare-delivery.mjs
```

### Préparer les exports de test

- La deuxième commande exécute l’éditeur local et crée deux ZIP distincts à réponse unique ainsi que les clés privées correspondantes sous `.tmp/acceptance/`.
- Elle n’envoie rien.
- Ne placez pas les fichiers de clés sur le serveur web.
- Les noms de fichier identifient le test prévu.
- Sélectionnez mail local ou SMTP dans l’assistant correspondant.
- Testez-les séparément.

1. Extrayez uniquement le ZIP voulu. Placez-le dans une installation de test séparée qui ne partage pas le répertoire public du site réel et limitez l’accès aux personnes autorisées.
2. Pour tester d’abord la notification administrateur, laissez désactivés le test d’envoi de configuration et la réponse automatique. Enregistrez la configuration, saisissez les adresses de test autorisées et les données fictives, puis soumettez une fois depuis l’écran de confirmation. L’envoi de test de configuration est un e-mail distinct.
3. Vérifiez la boîte de réception et les indésirables à l’aide du marqueur de test de l’objet. Si aucun message n’arrive, ne réessayez pas ; inspectez les journaux et retours du fournisseur. Inspectez les en-têtes d’authentification ajoutés par le serveur de messagerie destinataire.
4. Pour tester séparément la réponse automatique, configurez Turnstile dans un nouvel environnement de test. Vérifiez les adresses du destinataire et de réponse et prévoyez deux messages.
5. Retirez l’installation de test dédiée quand vous avez terminé. Gérez les données privées et identifiants associés selon la procédure de l’administrateur. Ne conservez jamais dans le dépôt de message réel en source brute, de clés ni d’adresses.

### Inspection hors ligne facultative

- Pour une inspection hors ligne facultative, exécutez `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml` avec le marqueur exact affiché et l’ID du service d’authentification du système destinataire.
- Utilisez `--expect-reply` avec les deux messages pour les réponses et `--expect-reply-to` lorsque cette option a été activée.
- Cette commande contrôle les rôles, le codage et la structure des messages.
- Elle résume les en-têtes Authentication-Results concordants sans vérifier les signatures.
- Un résultat inconnu n’est pas concluant.
- Vérifiez séparément l’emplacement de livraison, les résultats rapportés et la précision des adresses.

## Ajouter une langue

- Enregistrez la locale et le libellé dans sa propre langue dans `src/ui-locales.ts`.
- Traduisez les chaînes de l’éditeur, les boîtes de dialogue dans `src/dialog-locales.ts` et les messages intégrés du formulaire dans `src/runtime-locales.ts`.
- Maintenez `FORM_LOCALES` et `src/schema.mjs`/`src/schema.json` synchronisés ; laissez inchangés les libellés rédigés et textes de modèles.
- Ajoutez une variante de README et les liens de navigation, puis exécutez `npm test`, `npm run test:dom` et `npm run browser`.
- Les assistants de configuration, guides d’installation et de messagerie et instructions destinées aux agents nécessitent des traductions séparées.
