# Premiers pas avec Portable Form Builder

[English](USER-GUIDE.md) · [日本語](USER-GUIDE.ja.md) · [简体中文](USER-GUIDE.zh-Hans.md) · [繁體中文](USER-GUIDE.zh-Hant.md) · [한국어](USER-GUIDE.ko.md) · [Español](USER-GUIDE.es.md) · Français · [Deutsch](USER-GUIDE.de.md) · [Português (Brasil)](USER-GUIDE.pt-BR.md)

Créez un formulaire de contact, de réservation ou d’inscription pour votre site. Nous allons réaliser un formulaire d’inscription à un cours d’essai, l’enregistrer et le mettre en ligne.

**[Ouvrir l’éditeur de formulaires](https://takumi-dev.github.io/portable-form-builder/?ui=fr)**

Aucune installation ni inscription requise : éditez et téléchargez un véritable formulaire directement depuis la démo. La création du formulaire ne suffit pas à le publier ou à recevoir des réponses. Les illustrations montrent l’interface anglaise.

## 1. Partir d’un modèle

1. Choisissez Français dans le sélecteur de langue situé en haut de l’écran.
2. Ouvrez les modèles et parcourez-les par secteur ou usage. Un modèle de réservation ou d’inscription est un bon point de départ.
3. Choisissez un modèle et essayez ses champs, y compris en largeur smartphone. Les valeurs que vous entrez ici ne seront pas envoyées.
4. Choisissez de remplacer le formulaire pour reprendre les questions et paramètres du modèle. Pour garder vos propres questions, choisissez vos champs actuels puis appliquez uniquement le design.

![Sélection des modèles](images/templates-en.png)

Pour vous inspirer, parcourez la [galerie de modèles avec photos](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=fr).

![Exemple de réservation de salon](images/template-1-en.png)

## 2. Ajouter et organiser les questions

Le panneau de gauche présente les différents champs ; au centre se trouve votre formulaire, et à droite les paramètres de l’élément sélectionné. Sur un écran étroit, les boutons « + » et de réglage en haut ouvrent les panneaux latéraux.

![Éditeur avec champs, aperçu et paramètres](images/editor-en.png)

1. Ouvrez les champs et faites glisser un champ Texte dans le formulaire.
2. Sélectionnez-le et saisissez « Nom » dans son libellé. C’est la question que verront vos visiteurs.
3. Activez le caractère obligatoire si une réponse est nécessaire. Ajoutez un champ E-mail et, au besoin, un texte indicatif.
4. Ajoutez une liste déroulante ou des boutons radio. Donnez au champ le libellé « Horaire souhaité », puis saisissez « Matin » et « Après-midi » sur deux lignes dans les options.
5. Ajoutez des champs Date, Nombre et Paragraphe pour la date souhaitée, le nombre de participants et d’éventuelles questions.

| Champ | Usage courant |
| --- | --- |
| Texte, Paragraphe | Nom ou réponse libre ; Paragraphe permet un texte plus long. |
| E-mail, Téléphone | Coordonnées |
| Liste déroulante, Radio | Choix unique |
| Case à cocher | Accord ou confirmation |
| Date, Heure, Nombre | Dates et quantités |
| Fichier, Signature | Pièces jointes ou signatures manuscrites (configurez aussi le stockage) |
| Section, Note, Séparateur, Saut de page | Organiser et expliquer des groupes de questions |

Faites glisser les champs pour les réordonner, ou utilisez les flèches du panneau de droite. Dupliquez un champ pour une question semblable. Sélectionnez les champs inutiles et supprimez-les. Annulez une erreur dans la barre d’outils ou avec Ctrl / ⌘ + Z. Le rechargement efface l’historique : enregistrez régulièrement.

## 3. Personnaliser le design et la présentation mobile

Ouvrez Design pour modifier couleurs, polices, espacements, arrondis et largeur générale. Sélectionnez directement le titre ou le bouton d’envoi au centre pour ajuster cet élément séparément.

- Les largeurs utilisent douze colonnes : 12 occupe toute la largeur, 6 la moitié et 4 un tiers. Placez par exemple deux petits champs côte à côte sur ordinateur.
- Sélectionnez l’image de couverture et choisissez une photo ou téléversez la vôtre. Réglez sa position et veillez à la lisibilité du texte superposé. Les images personnelles peuvent être au format JPEG, PNG ou WebP, chacune jusqu’à 1 Mo.
- Copiez le style d’un champ, puis collez-le sur un autre pour réutiliser son apparence sans modifier la largeur du champ de destination.

Vérifiez les tailles d’écran avec les boutons ordinateur, tablette et mobile. Une colonne est souvent préférable sur téléphone. Ajustez largeur et style séparément pour chaque appareil.

![Aperçu à largeur smartphone](images/mobile-en.png)

## 4. Afficher une question uniquement si elle est pertinente

Par exemple, ajoutez « Autre » aux horaires proposés et faites apparaître une question supplémentaire si cette option est choisie.

1. Après Horaire souhaité, ajoutez un champ Paragraphe intitulé « Précisez votre horaire souhaité ».
2. Sélectionnez ce nouveau champ, ouvrez Conditions et ajoutez une condition.
3. Utilisez l’identifiant indiqué près du champ Horaire souhaité, sélectionnez l’opérateur égal (=) et saisissez « Autre » exactement comme dans les options.
4. Dans l’aperçu, passez de Matin à Autre pour vérifier que la question apparaît seulement lorsque c’est nécessaire.

Le champ référencé doit se trouver plus haut dans le formulaire. S’il existe plusieurs conditions, choisissez toutes (elles doivent toutes correspondre) ou au moins une.

## 5. Calculer un montant selon la réponse du visiteur

Supposons un cours à 15 $ par participant.

1. Ajoutez un champ Nombre « Participants », minimum 1, maximum 6.
2. Ajoutez ensuite un champ Calcul avec le libellé « Total estimé ($) ».
3. Dans le panneau de droite, sélectionnez l’identifiant du champ Participants comme source. Réglez × sur 15 et + sur 0.
4. Dans l’aperçu, saisissez 2 participants et vérifiez que le résultat vaut 30.

Un calcul prend une valeur numérique précédente, la multiplie par un facteur et ajoute une constante. Il ne traite pas de paiements, et un formulaire de réservation ne réserve pas automatiquement un créneau disponible.

## 6. Vérifier le parcours d’envoi

Ouvrez les paramètres, puis vérifiez :

- **Langue** : langue des boutons et messages standard que voient les visiteurs. La langue de l’éditeur se règle séparément. Les libellés, titres et modèles personnalisés ne sont pas traduits automatiquement.
- **Écran de confirmation** : affiche un récapitulatif avant l’envoi. Ajustez les titres et descriptions des écrans de confirmation, de réussite et d’erreur.
- **Notifications** : modifiez l’objet et le contenu de la notification à l’administrateur et de la réponse automatique. L’adresse de destination et le mode d’envoi sont configurés lors de l’installation.
- **Disponibilité** : configurez la date de début, la date de fin et la limite de réponses. Les dates et heures utilisent le fuseau Asia/Tokyo indiqué dans l’éditeur. Une limite de 0 signifie illimité.

Dans l’aperçu, essayez les champs obligatoires vides, plusieurs réponses, les écrans de confirmation et de fin, ainsi que l’affichage mobile. L’aperçu n’envoie aucun e-mail réel et n’enregistre pas de réponses. Testez de nouveau sur votre hébergement avant d’accepter de vraies réponses.

## 7. Enregistrer votre travail

Dans le menu en haut à gauche, choisissez d’enregistrer le JSON et conservez ce fichier sur votre ordinateur. Pour continuer à le modifier ultérieurement, ouvrez le même menu et importez le JSON.

Ce fichier contient les questions, l’apparence et les paramètres. C’est un projet modifiable, pas un fichier de réponses ni le ZIP d’installation. Le navigateur enregistre aussi automatiquement le projet courant, mais cette copie peut disparaître si vous effacez les données de navigation ou changez d’appareil. Gardez une sauvegarde JSON.

Si un avertissement de sauvegarde automatique s’affiche, laissez la page ouverte et enregistrez votre projet via le bouton d’enregistrement JSON proposé.

### Créer votre propre modèle

Pour réutiliser un formulaire, ouvrez Modèles, ajoutez un modèle et choisissez le formulaire actuel. Donnez-lui un nom reconnaissable, choisissez le secteur et l’usage, et sauvegardez-le dans vos modèles.

Ouvrez ensuite vos modèles pour le réutiliser. Vous pouvez également importer un modèle JSON créé par quelqu’un d’autre. Voir le [guide de création et de réutilisation des modèles](TEMPLATES.fr.md).

## 8. Télécharger les fichiers pour votre site

Ouvrez Exporter en haut de l’écran.

![Exportation du ZIP](images/export-en.png)

Pour un premier formulaire, choisissez la version Hébergement web · PHP. Elle demande PHP 8.2 ou supérieur, HTTPS et un stockage privé inscriptible. Téléchargez le ZIP et conservez la clé de configuration affichée.

- ZIP : fichiers nécessaires au fonctionnement sur le site. Décompressez l’archive et transférez-les.
- JSON : projet modifiable à conserver pour plus tard. Ne le publiez pas.
- Clé de configuration : autorise l’installation initiale sur votre serveur. Ne la publiez pas.

Si vous possédez déjà votre propre service de réception des réponses, l’option avec API externe est disponible. Consultez le [contrat d’intégration et d’API pour développeurs](CONTRACT.fr.md).

## 9. Mettre le formulaire en ligne

### Utiliser le formulaire comme page indépendante

1. Décompressez le ZIP. Depuis le panneau d’hébergement ou votre logiciel FTP, créez un nouvel emplacement, par exemple contact. N’écrasez pas un site existant.
2. Transférez tous les fichiers extraits dans le dossier.
3. Ouvrez `setup.php` à son adresse web. Saisissez la clé de configuration, choisissez le stockage des réponses, puis configurez l’envoi des e-mails et les destinataires si nécessaire. Les réponses et identifiants ne doivent pas pouvoir être téléchargés directement via Internet.
4. Ouvrez `index.html` en ligne et envoyez une réponse fictive. Vérifiez le stockage et les e-mails avant d’accueillir de vrais visiteurs.

![Assistant de configuration initiale](images/setup-en.png)

### Intégrer le formulaire à une page existante

Dans Exporter, ouvrez l’option d’intégration à une page existante. Choisissez le mode d’affichage et le chemin du dossier du formulaire. Copiez le fragment généré. Une fois les fichiers transférés, collez ce fragment à l’endroit voulu dans le corps de votre page, ni dans head ni dans un autre formulaire.

Consultez le [manuel d’installation](INSTALL.fr.md) et le [guide d’installation interactif](https://takumi-dev.github.io/portable-form-builder/install.html?ui=fr).

![Guide d’installation](images/install-en.png)

## Afficher seulement les champs sur un site existant

Dans Exporter, ouvrez Intégrer à une page existante et choisissez **Champs seuls (sans cadre extérieur)**. Le titre, la couverture, le fond, le cadre et l’ombre du formulaire disparaissent, laissant visible le fond du site. Le formulaire occupe la largeur disponible et hérite de la police de base. Les libellés, champs, bouton d’envoi, validation et confirmation restent présents; les couleurs des champs et boutons suivent vos réglages.

Choisissez Conserver le design complet si vous souhaitez également le titre, la couverture et le cadre. La page autonome ne change pas.

[Essayer les deux affichages dans l’exemple](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=fr)

| Champs seuls (sans cadre) | Design complet |
| --- | --- |
| ![Champs seuls (sans cadre)](images/embedded-fields-en.png) | ![Design complet](images/embedded-design-en.png) |

![Choisir le mode d’affichage à l’exportation](images/embed-settings-en.png)

## 10. Liste de vérification avant publication

- [ ] Le formulaire hébergé s’ouvre en HTTPS.
- [ ] Les textes et boutons sont lisibles sur ordinateur et sur téléphone.
- [ ] Champs obligatoires, choix, calculs, confirmation et fin fonctionnent comme prévu.
- [ ] Une réponse de test est enregistrée et les e-mails nécessaires arrivent.
- [ ] Pièces jointes, réponses, paramètres et mots de passe sont inaccessibles par URL publique.
- [ ] La protection contre les envois indésirables est configurée et les visiteurs comprennent l’usage de leurs données personnelles.
- [ ] Vous avez conservé votre JSON modifiable et la clé de configuration en lieu sûr.

Si un message n’arrive pas, suivez le [guide de configuration et de diagnostic e-mail](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=fr).

Chaque hébergeur possède ses propres réglages de stockage, d’authentification des e-mails et de serveur. Un aperçu réussi ne prouve pas que le formulaire en ligne est prêt à recevoir des réponses.

[Manuel d’installation](INSTALL.fr.md) · [Création de modèles](TEMPLATES.fr.md) · [Confidentialité et sécurité](../SECURITY.fr.md)
