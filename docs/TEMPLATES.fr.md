# Ajouter et réutiliser des modèles

[English](TEMPLATES.md) · [日本語](TEMPLATES.ja.md) · [简体中文](TEMPLATES.zh-Hans.md) · [繁體中文](TEMPLATES.zh-Hant.md) · [한국어](TEMPLATES.ko.md) · [Español](TEMPLATES.es.md) · Français · [Deutsch](TEMPLATES.de.md) · [Português (Brasil)](TEMPLATES.pt-BR.md)

Commencez avec l’un des 84 formulaires prêts à l’emploi. Vous pouvez modifier les questions et le design, puis enregistrer votre propre version pour une prochaine fois. Aucun compte ni programmation nécessaires.

**[Ouvrir l’éditeur de formulaires](https://takumi-dev.github.io/portable-form-builder/site/builder/index.html?ui=fr)** · [Explorer les modèles avec photos](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=fr)

Sélectionnez le français en haut de l’éditeur. La langue de l’interface et celle du formulaire se règlent séparément : les contrôles et messages standards suivent la langue du formulaire, mais les textes des modèles japonais et anglais ne sont pas traduits automatiquement. La galerie permet d’essayer un design ; utilisez l’éditeur pour l’enregistrer.

## 1. Choisir et modifier un modèle

![Choix des modèles avec filtres de secteur, finalité et langue](images/templates-en.png)

1. Ouvrez **Modèles** et choisissez secteur et finalité. Beauté et bien-être et réservation, par exemple, présentent les modèles de coiffure, onglerie et esthétique. Le filtre de langue du formulaire permet de se concentrer sur la langue voulue.
2. Sélectionnez une carte et essayez les largeurs normale et téléphone. Choisissez **Mes champs → Appliquer le design** pour conserver votre contenu existant. Pour charger tout le projet, enregistrez d’abord votre conception actuelle en JSON, puis choisissez **Remplacer le formulaire**.
3. Modifiez titres, questions, champs obligatoires et choix. Vérifiez dates, prix, écrans de vérification et de réussite, ainsi que messages de réponse automatique. Les exemples de réservation recueillent une demande de date ; ils ne réservent pas de créneau et ne prennent aucun paiement.

![Modification d’un modèle dans l’éditeur](images/editor-en.png)

![Vérification de la largeur téléphone](images/mobile-en.png)

## 2. Choisir une conception avec photos

1. Ouvrez [la galerie de photos](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=fr) et choisissez les quatre exemples vedettes (salon de coiffure, ryokan, pâtisserie ou concert), ou sélectionnez parmi les 80 conceptions avec photos via la liste déroulante. Essayez de saisir des réponses fictives ou de passer à **Largeur téléphone**. Rien n’est enregistré ni envoyé à l’extérieur.
2. **Ouvrir dans l’éditeur** charge un aperçu. Choisissez **Mes champs** pour conserver votre contenu existant. Le formulaire courant ne change que lorsque vous appliquez la conception.

![Exemple de demande commerciale](images/template-1-en.png)

![Exemple d’inscription à une conférence](images/template-2-en.png)

1. Pour changer uniquement l’image, sélectionnez la photo dans l’éditeur et ouvrez **Couverture → Choisir une photo** dans le panneau de droite. Laissez **Utiliser la disposition suggérée** décoché pour conserver la disposition actuelle. Téléversez une image locale JPEG, PNG ou WebP (jusqu’à 1 Mo) via le contrôle d’image d’arrière-plan.
2. Essayez des dispositions rondes ou côte à côte sous **Disposition → Composition**. Les positions horizontale et verticale de la couverture vont de 0 (gauche/haut) par 50 (centre) jusqu’à 100 (droite/bas). Seules les directions où l’image déborde influencent le recadrage. Modifiez les titres dans le panneau d’en-tête. Vérifiez le contraste sur les photos sombres.
3. Les photos sont enregistrées dans le JSON modifiable. Conservez le `cover.webp` exporté à côté du CSS lors du téléversement du ZIP. Remplacez les illustrations par des images exactes et correctement licenciées pour les entreprises, établissements ou produits réels.

## 3. Enregistrer votre propre modèle

1. Choisissez **Modèles → Ajouter un modèle → Formulaire actuel**. Nommez l’instantané, sélectionnez secteur et finalité, puis **Enregistrer dans Mes modèles**. Le titre réel de votre formulaire reste inchangé.
2. Utilisez **Mes modèles** pour le réutiliser. Les modifications ultérieures du formulaire de travail ne changent pas l’instantané enregistré. Enregistrez les révisions sous de nouveaux noms, puis supprimez l’ancienne version uniquement après vérification de la révision.

## 4. Demander à une IA de créer un modèle

1. Choisissez **Modèles → Ajouter un modèle → Copier le brief pour l’agent**, collez-le dans un chat, ou joignez `template-agent-fr.md` téléchargé via **Enregistrer le brief pour l’agent**. Il contient la spécification, l’exemple et les consignes de validation dans la langue choisie. L’éditeur n’envoie jamais d’informations automatiquement à une IA.
2. Incluez une demande comme celle-ci, adaptée à votre secteur. N’incluez ni données de clients ni mots de passe de messagerie.

> Créez un formulaire d’inscription à un cours de poterie. Utilisez un titre indigo, une police Mincho et une colonne sur téléphone. Exigez la date souhaitée, matin ou après-midi, nombre de participants (1 à 6), nom et e-mail. Les questions sont facultatives. Expliquez que la soumission ne fait que demander une réservation. Renvoyez un seul fichier template.json pour Portable Form.

3. Enregistrez le fichier retourné, puis choisissez **Importer JSON** pour le charger. Pour essayer d’abord, téléchargez **Enregistrer l’exemple JSON**.
4. Vérifiez le titre et le nombre de champs, puis attribuez le nom de gestion, le secteur et la finalité souhaités avant l’enregistrement. Cela ne change pas le formulaire en cours d’édition.
5. Ouvrez la carte et testez les saisies, la validation des champs obligatoires, les branches conditionnelles, les calculs et la largeur téléphone. Après application, prévisualisez les écrans de vérification et de réussite. Vérifiez séparément l’acceptation et les notifications dans un environnement de test isolé avant utilisation réelle.

## 5. Transférer, partager et supprimer

- Les instantanés enregistrés sont stockés pour le navigateur et l’origine actuels. Un autre navigateur, appareil ou URL peut ne pas les afficher. La navigation privée et l’effacement des données du navigateur peuvent les supprimer.
- Sauvegardez chaque instantané via **Mes modèles → carte → Enregistrer JSON**. Utilisez **Importer JSON** sur un autre appareil et sélectionnez à nouveau le secteur et la finalité.
- Le JSON contient champs, images, textes et paramètres. Avant le partage, vérifiez les droits des images, les textes privés et tout dictionnaire d’adresses. Les données de réponses et clés de configuration de déploiement sont inutiles.
- **Supprimer** retire l’instantané enregistré après confirmation. Cette action n’est pas annulable dans l’éditeur.

| Problème | Action |
| --- | --- |
| Pas de bouton Ajouter | Fermez la visite et ouvrez Modèles dans l’éditeur réel. |
| Impossible d’importer | Utilisez un fichier JSON UTF-8 jusqu’à 6 Mo, pas un ZIP de déploiement. Retirez les commentaires IA et clôtures de code. Donnez à l’auteur l’erreur de validation et le cahier des charges pour correction. |
| Même nom | Choisissez un nom distinctif tel que Cours d’essai 2. |
| Impossible d’enregistrer | Vérifiez les droits et l’espace de stockage du navigateur. Sauvegardez d’abord les modèles existants en JSON, puis réduisez les grandes images. |
| Modèle absent | Effacez les filtres et vérifiez que vous utilisez le même navigateur et la même URL que lors de l’enregistrement. |

[Guide de création de formulaires](USER-GUIDE.fr.md) · [Guide d’installation](INSTALL.fr.md)

## Documentation pour développeurs

<details>
<summary>Voir les spécifications techniques et les instructions du code source</summary>

[Exemple JSON](template-example.json) · [Cahier des charges de création](TEMPLATE-AGENT.fr.md) · [Schéma JSON](../src/schema.json)

Les utilisateurs n’ont pas besoin de modifier les fichiers source pour ajouter un modèle. Pour valider dans le dépôt avec les dépendances de développement installées, exécutez depuis la racine du projet :

~~~sh
node --experimental-strip-types scripts/check-template.mjs docs/template-example.json
~~~

Le vérificateur utilise le même schéma et la même validation des dépendances entre champs que l’éditeur. Les codes de sortie sont 0 pour valide, 1 pour invalide ou illisible et 2 pour utilisation incorrecte. La qualité visuelle, l’exactitude des messages et la livraison nécessitent des vérifications séparées.

Pour contribuer à un modèle intégré japonais, ajoutez une recette avant `japaneseProject` dans `src/japan.ts`. Gardez les indices existants stables. Choisissez une finalité parmi 1 (contact), 2 (réservation), 3 (événements), 4 (inscriptions), 5 (enquêtes). Créez les champs dans la fabrique pour renouveler IDs et références. Utilisez une composition distincte et des champs spécifiques au domaine. Par exemple, dans ce module, vous pouvez ajouter la recette suivante.

~~~ts
add("learning", 3, "陶芸体験の申込", "Pottery class",
  "日程を確認して折り返します。", "体験を申し込む",
  "tea", "23496d", "seigaiha",
  () => [date(), pick("時間帯", "午前・午後", 6), n("人数", 12, 1, 6),
    ...contact(), memo("ご質問")]);
~~~

Exécutez `npm test`, `npm run test:dom` et `npm run browser:templates`. Vérifiez les largeurs bureau et téléphone et le ZIP extrait. La compilation régénère les fichiers dist/template-agent des langues prises en charge à partir des consignes écrites, de l’exemple JSON public et du schéma courant. Régénérez-les avec `npm run build`. Ne modifiez pas les fichiers générés.

### Ajouter une couverture intégrée

Placez un WebP sans métadonnées dans `src/photography/`. Associez le nom exact du projet intégré dans `src/photography.json` à un nom de fichier sans extension unique et une composition. Conservez ce nom stable pour les liens d’aperçu. Utilisez une photo carrée pour round, jacket, folio ou archway, un cadrage large pour panorama ou spotlight, et un portrait pour side. Les surcharges facultatives de couleur et de type se trouvent dans `src/collection.ts`. Actualisez les compteurs du catalogue et les tests lorsque vous ajoutez des images. La compilation intègre les fichiers locaux pour permettre l’édition hors ligne. Le ZIP d’exécution utilise uniquement la couverture sélectionnée.

</details>
