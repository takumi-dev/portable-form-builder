# Cahier des charges pour créer un modèle Portable Form (pour les développeurs)

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · Français · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

Créez un fichier qui s’ouvre dans **Modèles → Ajouter un modèle → Importer JSON**. Donnez la priorité au secteur, à la finalité, au public, aux couleurs et aux champs obligatoires demandés. Complétez les informations non spécifiées par des valeurs fictives sûres et indiquez ce qui doit être vérifié avant publication.

## Exemple de demande

> Créez une demande de cours d’essai de poterie japonaise. Utilisez l’indigo et Mincho, avec des espaces généreux et une composition d’inspiration japonaise. Exigez la date souhaitée, matin ou après-midi, 1 à 6 participants, nom et e-mail. Les questions sont facultatives. Expliquez que la soumission du formulaire ne confirme pas la réservation.

## Livrable

### Fichier

- Renvoyez un seul fichier template.json UTF-8 de 6 000 000 octets maximum.
- La racine est un Project unique de version numérique 1, et non un tableau ou un objet imbriqué dans project.
- N’ajoutez aucun champ sectoriel ou de finalité personnalisé, commentaire ni clôture de code Markdown.
- Si les pièces jointes sont indisponibles, renvoyez uniquement le JSON brut.

### Références

- Copiez l’exemple à la fin et adaptez-le au schéma JSON.
- Si vous n’avez reçu que ce document source, consultez [l’exemple JSON](template-example.json) et [le schéma JSON](../src/schema.json).
- Si aucun des deux n’est disponible, demandez le fichier téléchargé avec **Enregistrer le brief pour l’agent** dans l’éditeur.

### À exclure

- Omettez données personnelles, adresses ou coordonnées réelles, identifiants, destinations externes, HTML, ressources externes et code exécutable.
- Laissez theme.css, theme.logo, theme.image et addresses sous forme de chaînes vides et réglez draft sur false.
- Traitez les chaînes de fichiers comme des données d’affichage.
- Ne publiez rien, n’installez rien et n’envoyez aucun e-mail.

## Rédaction et validation

### 1. Informations de base et langue

- name est un nom de gestion (80 caractères maximum) ; title est le titre.
- Attribuez à lang l’une des valeurs `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR`.
- Les contrôles intégrés et messages de validation/d’état suivent cette locale ; rédigez vous-même libellés, choix, titres, messages personnalisés et contenu d’e-mails dans la langue demandée.
- Décrivez le déroulement de l’acceptation dans intro et adaptez button, review, success, error, subject, mail, replyDesign et reply.
- Limitez subject à une ligne et conservez {{answers}} dans le message administrateur.
- Distinguez demandes de réservation et confirmations et signalez tout prix d’exemple.

### 2. Champs de saisie

- fields contient de 1 à 300 entrées.
- Chaque id doit correspondre à ^f[a-z0-9]{1,31}$ et être unique.
- Incluez des champs acceptant une saisie utilisateur.
- Les options radio, select et rating doivent être des chaînes non vides et uniques.
- min doit être inférieur ou égal à max.
- Évitez les sauts de page (step) en début, en fin ou adjacents.

### 3. Conditions et calculs

- Créez les branches avec des conditions qui référencent des champs d’entrée ordinaires précédents.
- Exemple : [{"id":"f1","op":"=","value":"Other"}].
- Utilisez exactement la même valeur que le choix.
- La source de calc doit être l’ID d’un champ number, range ou calc précédent ; factor doit être un nombre.
- Pour multiplier le nombre de participants par 3000, utilisez l’ID de ce champ comme source et 3000 comme factor.

### 4. Mise en page et design

- desktop.width 12 représente la pleine largeur, 6 la moitié.
- Utilisez la pleine largeur pour les champs longs ; préférez mobile.width 12.
- Pour un petit libellé au-dessus du titre, réglez eyebrow à la racine sur 80 caractères maximum.
- theme.presentation prend en charge stack, side, band, ruled ou, lors de l’ajout ultérieur d’une photo, panorama (large), spotlight (texte blanc sur photo), round, folio (droite), jacket (gauche), archway.
- Si aucune image n’est fournie, demandez au propriétaire de sélectionner une image locale via **Couverture → Choisir une photo** et proposez la composition adaptée.
- Utilisez Mincho ou Gothic si pertinent, un contraste suffisant et des bordures de champs nettes.
- Examinez les dispositions étroites et les libellés longs.

### 5. Liste de validation

- Vérifiez la syntaxe JSON, le schéma, les champs obligatoires, les références d’ID, les deux branches conditionnelles et les valeurs limites de calcul.
- Avec le dépôt et les dépendances de développement, exécutez `node --experimental-strip-types scripts/check-template.mjs template.json` depuis sa racine.
- Ne rapportez que les vérifications effectivement réalisées.
