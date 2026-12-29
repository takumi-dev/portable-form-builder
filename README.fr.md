# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · [Español](README.es.md) · Français · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[Ouvrir l’éditeur de formulaires en ligne](https://takumi-dev.github.io/portable-form-builder/?ui=fr)**

[Site officiel](https://takumi-dev.github.io/portable-form-builder/site/?lang=fr) · [Essayer un formulaire intégré](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=fr) · [Guide illustré](https://takumi-dev.github.io/portable-form-builder/site/guide/fr.html)

Créez directement votre formulaire dans la démo et téléchargez le fichier ZIP prêt à installer. Aucun logiciel à installer.

Créez des formulaires de contact, des réservations, des demandes et des questionnaires en plusieurs étapes directement dans le navigateur. Installez le formulaire créé sur votre propre site ou hébergement web. Aucun compte, quota d’export ou affichage de marque n’est imposé. Les réponses sont traitées par votre serveur ou votre endpoint HTTPS.

Utilisez toutes les fonctionnalités, de la création du formulaire à son exportation, sans inscription.

## Ce que vous pouvez faire

- **Personnalisez le design.** Ajustez les champs, l’espacement, les couleurs, la typographie et l’affichage adaptatif. Choisissez parmi 84 modèles ou [ajoutez, importez et enregistrez vos propres modèles réutilisables](docs/TEMPLATES.fr.md).
- **Intégrez-le à un site existant.** Affichez le formulaire dans votre page existante ou sur une page séparée. [Guide d’installation et d’intégration](docs/INSTALL.fr.md).
- **Gardez la maîtrise de vos données.** Les designs restent dans votre navigateur ou votre JSON enregistré ; les réponses vont au serveur ou à l’API de votre choix, pas au serveur du développeur.
- Champs conditionnels, calculs, confirmation, pièces jointes, stockage et notifications e-mail, sans quota d’exportation ni marque obligatoire.
- La langue de l’interface de l’éditeur et celle d’exécution du formulaire sont deux réglages distincts. Neuf langues sont proposées pour chacune : anglais, japonais, chinois simplifié et traditionnel, coréen, espagnol, français, allemand et portugais du Brésil. Changer la langue de l’interface ne traduit pas automatiquement les libellés ou les modèles existants. Les guides et l’assistant de configuration des e-mails sont également disponibles dans les neuf langues.

## Captures d’écran (interface en anglais)

![Éditeur sur ordinateur](docs/images/editor-en.png)

| Aperçu mobile | Exporter le ZIP de déploiement | Configuration initiale |
| --- | --- | --- |
| ![Aperçu mobile](docs/images/mobile-en.png) | ![Exportation du ZIP](docs/images/export-en.png) | ![Assistant de configuration initiale](docs/images/setup-en.png) |

Avant d’accepter de vraies réponses, vérifiez HTTPS, le stockage privé, les mesures anti-abus et la distribution des e-mails dans votre environnement. Ne conservez ni mots de passe, ni clés, ni données sensibles dans l’éditeur ou le JSON du projet.

[Manuel d’utilisation](docs/USER-GUIDE.fr.md) · [Guide d’installation](docs/INSTALL.fr.md) · [Sécurité](SECURITY.fr.md) · [Configuration des e-mails et prévention du spam](https://takumi-dev.github.io/portable-form-builder/mail-guide.html?ui=fr)

## Afficher seulement les champs sur un site existant

Dans Exporter, ouvrez Intégrer à une page existante et choisissez **Champs seuls (sans cadre extérieur)**. Le titre, la couverture, le fond, le cadre et l’ombre du formulaire disparaissent, laissant visible le fond du site. Le formulaire occupe la largeur disponible et hérite de la police de base. Les libellés, champs, bouton d’envoi, validation et confirmation restent présents; les couleurs des champs et boutons suivent vos réglages.

Choisissez Conserver le design complet si vous souhaitez également le titre, la couverture et le cadre. La page autonome ne change pas.

[Essayer les deux affichages dans l’exemple](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=fr)

| Champs seuls (sans cadre) | Design complet |
| --- | --- |
| ![Champs seuls (sans cadre)](docs/images/embedded-fields-en.png) | ![Design complet](docs/images/embedded-design-en.png) |

## Modèles

84 modèles modifiables sont inclus, dont 80 avec des photos. Filtrez par secteur, usage et langue du formulaire, testez le modèle, puis appliquez uniquement son design ou remplacez le formulaire complet. La langue d’origine de chaque modèle est conservée ; personnalisez les textes selon vos besoins.

**[Galerie interactive des modèles](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=fr)** · [Guide des photos et des modèles](docs/TEMPLATES.fr.md)

![Explorateur de modèles](docs/images/templates-en.png)

| Demande professionnelle | Inscription à une conférence |
| --- | --- |
| ![Modèle de formulaire de demande professionnelle](docs/images/template-1-en.png) | ![Modèle de formulaire d’inscription à une conférence](docs/images/template-2-en.png) |

## Premiers pas

**[Ouvrir le générateur en ligne](https://takumi-dev.github.io/portable-form-builder/?ui=fr)**. Aucune installation, inscription ni compilation locale n’est nécessaire. Choisissez un modèle, modifiez-le et prévisualisez le formulaire dans le navigateur. Il s’agit de l’éditeur complet, pas d’une démonstration en lecture seule : enregistrez le JSON modifiable et téléchargez directement un ZIP PHP ou statique/API prêt à déployer via Exporter. L’aperçu n’envoie aucune réponse et l’exportation ne publie pas le formulaire. Décompressez les fichiers et téléversez-les sur votre serveur ; conservez la clé de configuration pour la version PHP.

1. Sélectionnez un modèle, puis ajoutez ou modifiez les champs, leurs libellés, leur largeur et leur apparence.
2. Vérifiez le résultat dans l’aperçu, y compris sur un petit écran. L’aperçu n’envoie aucune réponse réelle.
3. Enregistrez un fichier de projet modifiable sur votre ordinateur, puis téléchargez le ZIP dans Exporter.
4. Décompressez le ZIP, transférez tous les fichiers dans un nouveau dossier sur votre hébergement et configurez le formulaire en suivant le [guide d’installation](docs/INSTALL.fr.md). Gardez la clé de configuration affichée lors de l’exportation.

[Manuel d’utilisation pas à pas](docs/USER-GUIDE.fr.md)

## Environnements testés

Durant le développement, Chrome, Firefox et Safari installés sous macOS ainsi que Chromium, Firefox et WebKit automatisés ont été testés aux tailles ordinateur et mobile. PHP 8.2–8.5, Apache, nginx/PHP-FPM, CSV, SQLite, MySQL/MariaDB, l’hébergement partagé HTTPS et l’intégration HTML, Bootstrap, Tailwind et WordPress ont également été vérifiés. Vérifiez votre propre environnement avant de collecter des réponses réelles.

En cas de problème, [ouvrez une Issue](https://github.com/takumi-dev/portable-form-builder/issues) avec le navigateur, la version PHP et les étapes de reproduction. N’incluez ni réponses réelles ni identifiants. Signalez les vulnérabilités en privé selon [Sécurité](SECURITY.fr.md).

## Pour les développeurs

<details>
<summary>Exécution locale, intégration et spécifications</summary>

Avec Node 24 et npm installés, exécutez ces commandes dans le répertoire du projet :

```sh
npm ci
npm run build
```

Ouvrez `dist/index.html` dans un navigateur récent ou hébergez le contenu de `dist/` via HTTPS. Consultez le [guide local et Docker](docs/LOCAL.fr.md).

### Déploiement et intégration

Téléversez les fichiers extraits dans un répertoire HTTPS de même origine, par exemple `contact/`. Ajoutez ce code dans le corps HTML de la page, pas dans un autre formulaire :

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

Utilisez `data-mode="shadow"` pour isoler le CSS du site hôte, ou un iframe. En mode API statique, le formulaire envoie multipart/form-data. L’endpoint doit gérer la validation, les abus, les limites de requêtes, le stockage et les notifications. Ne placez jamais de secret d’API dans une URL.

### Références techniques

[Contrat d’exécution](docs/CONTRACT.fr.md) · [Schéma JSON version 1](src/schema.json) · [Règles de création de modèles](docs/TEMPLATE-AGENT.fr.md) · [Licences tierces](docs/THIRD-PARTY.fr.md) · [Historique des modifications](CHANGELOG.fr.md)

Le code original du projet est sous licence MIT. Les composants tiers conservent leurs propres licences, notamment PHPMailer sous LGPL-2.1. Lors de la redistribution, conservez les avis de droit d’auteur et les licences applicables. [MIT](LICENSE) · [PHPMailer](vendor/mail/LICENSE)

</details>
