# Créer et mettre en ligne un formulaire

[English](INSTALL.md) · [日本語](INSTALL.ja.md) · [简体中文](INSTALL.zh-Hans.md) · [繁體中文](INSTALL.zh-Hant.md) · [한국어](INSTALL.ko.md) · [Español](INSTALL.es.md) · Français · [Deutsch](INSTALL.de.md) · [Português (Brasil)](INSTALL.pt-BR.md)

Créez un formulaire dans votre navigateur et installez-le sur votre propre site, sans logiciel particulier.

**[Créer un formulaire dans la démo en ligne](https://takumi-dev.github.io/portable-form-builder/?ui=fr)**

Il s’agit du véritable éditeur : téléchargez directement le formulaire créé sous forme de ZIP prêt à installer, sans inscription. Les images ci-dessous montrent l’interface en anglais.

## 1. Créer votre formulaire

Choisissez un modèle, changez les questions, les couleurs et la disposition. Vérifiez aussi son apparence sur smartphone dans l’aperçu.

![Liste des modèles](images/templates-en.png)

![Éditeur de formulaires](images/editor-en.png)

## 2. Télécharger votre formulaire

Ouvrez Exporter, choisissez l’hébergement web PHP et téléchargez le ZIP d’installation.

![Choisir le mode d’installation](images/export-en.png)

Conservez la **clé de configuration (Setup key)** affichée pendant le téléchargement : elle vous permettra d’accéder à la configuration sur le serveur. Le ZIP contient seulement les informations nécessaires à sa vérification, pas la clé elle-même. Si vous la perdez avant la configuration, exportez un nouveau ZIP.

## 3. Transférer les fichiers vers votre hébergeur

Il vous faut :

- Un hébergement compatible PHP 8.2 ou supérieur, avec sessions, mbstring et fileinfo.
- Une adresse HTTPS (SSL).
- Un emplacement de stockage accessible en écriture mais non accessible directement depuis Internet.

Activez PHP et SSL dans le panneau de votre hébergeur. Aucun SSH, npm ni Composer n’est nécessaire. Vous pouvez utiliser votre compte d’hébergement existant. Si votre hébergement ne permet pas d’exécuter PHP, choisissez la version avec API externe.

Décompressez le ZIP sur votre ordinateur. Ouvrez le gestionnaire de fichiers de l’hébergeur ou votre logiciel de transfert (FTPS ou SFTP chiffré recommandé). Créez un nouveau dossier, par exemple `contact`, sans écraser votre site existant, et **transférez tous les fichiers extraits**.

```text
public_html/
  contact/
    index.html      ← Formulaire
    setup.php       ← Configuration initiale
    mail/           ← Composants e-mail
    …               ← Tous les autres fichiers fournis
```

Conservez le ZIP original, le JSON modifiable, la clé de configuration et vos mots de passe sur votre ordinateur. Il n’est pas nécessaire de les publier sur Internet.

Le guide d’installation accessible depuis Exporter, ou le fichier `install.html` du ZIP, vous accompagne en cinq étapes. Le champ URL sert à remplacer l’adresse d’exemple par la vôtre.

![Étapes d’installation et adresse](images/install-en.png)

## 4. Configurer le formulaire

Si votre formulaire se trouve à `https://example.org/contact/`, ouvrez `https://example.org/contact/setup.php` dans votre navigateur, en remplaçant example.org par votre domaine.

1. Vérifiez les résultats concernant PHP et l’emplacement de stockage.
2. Saisissez la clé de configuration enregistrée précédemment.
3. Choisissez comment stocker les réponses. Le CSV est recommandé pour commencer et s’ouvre dans un tableur.
4. Si vous souhaitez recevoir des notifications, indiquez votre adresse e-mail. Sinon, choisissez Sans e-mail. Le mode e-mail uniquement exige un mode d’envoi configuré.

**Les réponses, pièces jointes et paramètres doivent être stockés hors de tout emplacement accessible par une URL publique**, y compris si vous utilisez plusieurs sites sur un même serveur. En cas de doute, contactez votre hébergeur.

## 5. Configurer l’envoi des e-mails (facultatif)

| Option | Quand l’utiliser |
| --- | --- |
| Hébergeur | Votre hébergeur fournit la fonction PHP mail. |
| SMTP externe | Votre fournisseur vous communique un serveur de courrier, un identifiant et d’autres paramètres. |
| Sans e-mail | Vous souhaitez uniquement enregistrer les réponses. |

Suivez les instructions du fournisseur : SMTP sur le port 587 avec STARTTLS ou 465 avec TLS implicite. Saisissez le mot de passe uniquement dans l’écran de configuration. Les identifiants sont stockés en clair en dehors du dossier public. Utilisez une adresse d’expéditeur autorisée ; vous pouvez diriger les réponses vers le visiteur avec Reply-To.

![Choisir les paramètres de messagerie](images/setup-en.png)

Envoyez un test à l’administrateur, puis vérifiez votre boîte de réception. Ce bouton envoie un seul message de test fixe à votre adresse administrateur, sans déclencher de réponse automatique. Si le message n’arrive pas, vérifiez aussi le dossier des indésirables.

**[Guide de configuration des e-mails et de prévention du classement en spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=fr)**

![Aide si les messages n’arrivent pas](images/mail-help-en.png)

## 6. Empêcher les envois abusifs (Turnstile)

Cloudflare Turnstile limite les envois automatiques et indésirables. Il est nécessaire si vous utilisez la réponse automatique. Vous n’avez pas besoin de gérer votre domaine chez Cloudflare.

### Obtenir les deux clés

1. Connectez-vous au [tableau de bord Cloudflare](https://dash.cloudflare.com/) ou créez un compte.
2. Ouvrez Turnstile, puis choisissez **Add widget** (Ajouter un widget).
3. Saisissez un nom, par exemple « Formulaire de contact ». Pour un formulaire destiné à une région en dehors de la Chine, choisissez Rest of World.
4. Enregistrez le nom d’hôte du formulaire : pour `https://example.org/contact/`, saisissez `example.org`, sans https:// ni /contact/.
5. Choisissez normalement le mode **Managed** (Géré), puis Create (Créer).
6. Conservez la **Site key** (clé de site) et la **Secret key** (clé secrète). Ne publiez jamais cette dernière.

Pour les écrans et étapes à jour, consultez [les instructions officielles de Cloudflare](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/).

### Configurer votre formulaire

À la dernière étape de la configuration, ouvrez Cloudflare Turnstile / Webhook et collez les deux clés dans les champs correspondants. Laissez le champ Webhook vide si vous n’en utilisez pas.

![Emplacement des deux clés Turnstile](images/turnstile-en.png)

Vérifiez qu’une réponse fictive fonctionne. Les [clés officielles de test](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) sont réservées aux essais isolés sans envoi d’e-mails. Utilisez vos propres clés en production : les clés de test ne détectent pas les véritables robots.

## 7. Publier votre formulaire

Après avoir vérifié le stockage, cochez la confirmation et enregistrez. La page de configuration n’est plus accessible après cette étape (HTTP 404).

Ouvrez le formulaire (par exemple `https://example.org/contact/index.html`) et soumettez une seule réponse fictive pour contrôler le stockage et les e-mails. Si vous utilisez une réponse automatique, donnez une adresse dont vous contrôlez la boîte de réception.

![Exemple de formulaire sur smartphone](images/mobile-en.png)

Après vérification, supprimez `setup.php`. Vous pouvez partager l’adresse du formulaire sur votre site ou les réseaux sociaux. Ne déplacez pas le fichier CSV des réponses dans le dossier public.

## Afficher seulement les champs sur un site existant

Dans Exporter, ouvrez Intégrer à une page existante et choisissez **Champs seuls (sans cadre extérieur)**. Le titre, la couverture, le fond, le cadre et l’ombre du formulaire disparaissent, laissant visible le fond du site. Le formulaire occupe la largeur disponible et hérite de la police de base. Les libellés, champs, bouton d’envoi, validation et confirmation restent présents; les couleurs des champs et boutons suivent vos réglages.

Choisissez Conserver le design complet si vous souhaitez également le titre, la couverture et le cadre. La page autonome ne change pas.

[Essayer les deux affichages dans l’exemple](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=fr)

| Champs seuls (sans cadre) | Design complet |
| --- | --- |
| ![Champs seuls (sans cadre)](images/embedded-fields-en.png) | ![Design complet](images/embedded-design-en.png) |

![Choisir le mode d’affichage à l’exportation](images/embed-settings-en.png)

## En cas de problème

| Symptôme | Première vérification |
| --- | --- |
| La page ne s’ouvre pas | URL, emplacement des fichiers, PHP et HTTPS. |
| La configuration est bloquée | Clé de configuration, version PHP, emplacement de stockage. |
| Les e-mails n’arrivent pas | Adresse, dossier indésirable, [guide e-mail et anti-spam](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=fr). |
| L’envoi échoue | HTTPS, période d’ouverture, champs obligatoires, Turnstile et taille des fichiers. |

Consultez aussi [la sécurité et la protection des réponses](../SECURITY.fr.md) et le [manuel d’utilisation](USER-GUIDE.fr.md).

## Conditions techniques et intégration (pour les développeurs)

<details>
<summary>Environnement serveur, API externe, intégration et codes d’erreur</summary>

Le paquet PHP exige PHP 8.2+ (sessions, mbstring, fileinfo), HTTPS, un répertoire privé inscriptible en dehors des racines publiques et une URL correspondant directement à un répertoire réel. Avec un hébergement statique, utilisez la version API externe, qui dispose de son propre `install.html`. La page du formulaire et l’endpoint doivent tous deux utiliser HTTPS. L’opérateur API configure le stockage, les notifications et l’authentification.

Ne réutilisez pas un dossier existant pour un formulaire différent : un dossier réutilisé peut conserver l’ancienne destination et le compteur de réponses. Sauvegardez les données et désactivez l’ancienne installation avant de la remplacer.

Sur les hébergements aux répertoires imbriqués, le stockage doit se trouver au-dessus du public_html le plus externe et rester inaccessible via tous les alias. En cas de mise à jour d’une version précédente, l’erreur `storageMigration` persiste tant que le dossier privé n’a pas été déplacé en dehors de toutes les racines publiques. Sauvegardez les données sans les supprimer ni les écraser.

Les fichiers CSV se trouvent dans le dossier privé `.portable-…` ; affichez si nécessaire les fichiers cachés. Vérifiez qu’une réponse de test ajoute exactement une ligne. Dans WordPress, un administrateur de confiance peut utiliser un bloc HTML personnalisé. Insérez le code script/iframe dans le corps de la page, ni dans head ni dans un autre formulaire. Adaptez la hauteur de l’iframe à votre site. Consultez le [contrat d’exécution](CONTRACT.fr.md).

### Codes d’erreur

| Symptôme | Action |
| --- | --- |
| Extension manquante | Activez mbstring et fileinfo ; PDO SQLite ou PDO MySQL selon le stockage ; cURL pour Turnstile et Webhook. |
| 503 ou erreur de stockage privé | Vérifiez la racine web, open_basedir, le propriétaire et les droits du parent. Ne choisissez jamais 777 et ne déplacez pas les données dans le répertoire public. Sinon, utilisez le paquet statique avec une API de confiance. |
| 403 / envoi refusé | Vérifiez HTTPS, cookies, clé, période d’ouverture, Turnstile et expiration de session. Vérifiez l’absence d’enregistrement avant de recharger pour obtenir un nouveau jeton. |
| 409 ou 429 | Vérifiez le plafond de réponses, le verrouillage de configuration ou la limite de requêtes sur dix minutes. |
| 422 | Vérifiez les champs obligatoires, plages d’entiers, choix et taille des fichiers ; limites serveur, post_max_size et max_input_vars. |
| Aucun e-mail | Consultez delivery.log dans la zone privée, l’expéditeur autorisé, les identifiants SMTP et le port. Un échec après sauvegarde ne déclenche pas de renvoi automatique. |

Les changements d’identifiants et la suppression de données nécessitent un accès aux fichiers privés. Ne supprimez pas les fichiers pour reconfigurer sans précaution une installation verrouillée.

</details>
