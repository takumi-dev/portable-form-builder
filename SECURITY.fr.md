# Utiliser les formulaires en toute sécurité

[English](SECURITY.md) · [日本語](SECURITY.ja.md) · [简体中文](SECURITY.zh-Hans.md) · [繁體中文](SECURITY.zh-Hant.md) · [한국어](SECURITY.ko.md) · [Español](SECURITY.es.md) · Français · [Deutsch](SECURITY.de.md) · [Português (Brasil)](SECURITY.pt-BR.md)

Portable Form Builder vous permet de choisir où conserver les réponses et les données personnelles, puis de les gérer vous-même. Le développeur ne reçoit ni le contenu de vos formulaires ni leurs réponses.

## Où sont conservées les données ?

| Données | Lieu de stockage ou de transmission |
| --- | --- |
| Design du formulaire | Le navigateur utilisé pour l’édition ou le JSON que vous enregistrez. |
| Réponses et pièces jointes | Votre serveur, base de données, messagerie ou API externe, selon vos réglages. |
| Identifiants de messagerie et de base de données | L’emplacement inaccessible directement depuis le Web désigné lors de la configuration PHP. |

Vous n’avez pas besoin de destinataire réel pour essayer simplement un design. L’utilisation d’une API externe, de Turnstile ou d’autres services déclenche des communications selon vos réglages.

## Mesures de sécurité intégrées

- **HTTPS :** les réponses ne sont pas acceptées sur les pages publiques HTTP non chiffrées.
- **Protection de la configuration :** une clé est fournie au téléchargement et requise pour la configuration initiale, qui est ensuite verrouillée.
- **Protection des réponses :** dans la version PHP, les réponses et les pièces jointes sont conservées hors des dossiers publics ; les données saisies sont également vérifiées sur le serveur.
- **Prévention des abus :** jetons d’envoi à usage unique, prévention des doubles envois et limitation par adresse IP, avec Cloudflare Turnstile en option.
- **Envoi des e-mails :** avec SMTP externe, la communication est chiffrée et les certificats sont vérifiés.

## Avant de publier votre formulaire

1. Vérifiez que votre formulaire s’ouvre en HTTPS.
2. Gardez la clé de configuration en lieu sûr et supprimez `setup.php` après la configuration.
3. Vérifiez que le stockage des réponses est inaccessible directement depuis un navigateur.
4. Testez avec des réponses fictives la sauvegarde, les notifications et la réponse automatique. Configurez la protection contre les abus si nécessaire.
5. Définissez qui peut consulter les réponses, leur durée de conservation, ainsi que les méthodes de suppression et de sauvegarde.

Consultez le [guide d’installation illustré](docs/INSTALL.fr.md).

## Précautions lors du traitement des données personnelles

- Les fichiers de stockage et les identifiants ne sont pas chiffrés sur le serveur : configurez correctement ses droits d’accès. Il n’existe pas d’interface dédiée à la gestion des réponses ni de suppression automatique après expiration de leur durée de conservation.
- Ne laissez pas vos projets dans le navigateur d’un ordinateur partagé. Désactivez les brouillons des visiteurs pour les formulaires contenant des données sensibles.
- Retirez les métadonnées privées des photos et logos, telles que la localisation ou le nom de l’auteur, avant l’importation.
- Le format et la taille des pièces jointes sont vérifiés, mais il n’y a ni analyse antivirus ni quarantaine. Si nécessaire, désactivez les pièces jointes ou prévoyez une vérification distincte.
- Dans la version API externe, la validation, le stockage et le contrôle d’accès des réponses sont à la charge du destinataire.
- N’incluez jamais de véritables réponses ou identifiants dans vos signalements de bugs ou de problèmes de sécurité.

## Signaler une vulnérabilité

Pour un dysfonctionnement ordinaire, utilisez les [Issues](https://github.com/takumi-dev/portable-form-builder/issues). Pour un problème de sécurité, choisissez « Report a vulnerability » sur la [page Security de GitHub](https://github.com/takumi-dev/portable-form-builder/security) si cette option est disponible, afin de transmettre un rapport privé. Sinon, demandez un moyen de contact confidentiel sans publier les détails dans une Issue. Utilisez des données fictives pour reproduire le problème.

## Mise en œuvre de la sécurité et conditions techniques (pour les développeurs)

<details>
<summary>Détails techniques de l’éditeur, de PHP et de l’API externe</summary>

### Éditeur

Ne chargez que des fichiers de projet fiables. L’import valide le schéma v1, les identifiants de champs, les dépendances ordonnées, l’encodage des images et le CSS restreint. Les libellés sont échappés. Le HTML brut, les attributs d’événements, les scripts arbitraires, les images distantes et les feuilles de style arbitraires sont exclus du format de projet. Les attributs et le texte personnalisés doivent néanmoins être examinés dans le contexte du site de destination. Les formulaires importés ne contrôlent pas l’URL sortante, les identifiants du serveur ni la configuration des destinataires.

Les photos et logos fournis par l’utilisateur conservent leurs octets d’origine. Supprimez les métadonnées privées, telles que la localisation et l’auteur, avant l’importation. Les vérifications des en-têtes d’image ne prouvent pas leur fiabilité.

L’éditeur enregistre automatiquement la conception dans le stockage local. L’aperçu n’a jamais besoin d’un point de terminaison réel. Supprimez les projets enregistrés sur les appareils partagés. Les brouillons facultatifs utilisent le stockage de session du visiteur et excluent fichiers, signatures et lignes répétées. N’activez pas les brouillons pour les données sensibles : tout script de même origine pourrait les lire. Considérez comme publics le HTML et JavaScript exportés, le JSON du projet, les textes de modèles, les dictionnaires d’adresses et les URL d’API. Le formulaire exporté doit être servi depuis une origine HTTPS sécurisée ; une page publique HTTP non sécurisée affiche un avis et ne collecte aucune réponse. Cela ne remplace pas la configuration de HTTPS et d’un hébergement de confiance.

### Déploiement PHP

- HTTPS et un répertoire privé inscriptible hors de la racine du site sont indispensables. PHP ne peut pas déduire les alias d’hôtes indépendants ni les autres locataires. Vérifiez-les avant la configuration. N’accordez pas de droit d’écriture au groupe ou à tous sur le parent de la racine du site ; le répertoire privé doit être accessible uniquement à son propriétaire. Les chemins dangereux doivent être refusés, y compris en mode e-mail uniquement. Désactivez l’affichage des erreurs PHP dans la configuration du serveur.
- Une clé de configuration à usage unique est générée au téléchargement. La définition PHP contient son empreinte SHA-256. La page de configuration exige une clé et un jeton de session concordants avant de modifier la configuration ou d’envoyer un e-mail de test. Un fichier de configuration ferme la configuration initiale. Supprimez setup.php après des tests réussis. Ne réutilisez pas un dossier associé à une ancienne configuration privée.
- Les cookies de session, les jetons à usage unique à durée limitée, un champ piège, une limite par IP stockée sur fichier et Turnstile facultatif protègent le point de terminaison. La réponse automatique nécessite Turnstile. Turnstile est vérifié côté serveur. Utilisez une clé de site limitée à l’hôte prévu. Ces contrôles nécessitent des tests en déploiement réel. Évitez de faire confiance à des en-têtes de transfert arbitraires.
- PHP valide les valeurs indépendamment, ignore les réponses aux champs masqués ou désactivés et recalcule les totaux entiers. Les valeurs SQL utilisent des paramètres liés. Considérez les réponses stockées et le CSV comme non fiables. Importez les CSV en tant que texte dans un tableur. Les fichiers locaux contiennent du texte en clair. Définissez des règles d’accès, de conservation, de suppression et de sauvegarde avant le déploiement.
- Le contenu téléversé reste non fiable même si les contrôles MIME et de taille réussissent. Les binaires sont conservés hors de la racine web ou envoyés en pièces jointes. Il n’y a ni analyse antimalware, ni nettoyage de documents, ni mise en quarantaine. Désactivez les champs de fichiers lorsque ces contrôles sont nécessaires.
- La configuration du webhook est côté serveur. Les requêtes sont limitées à HTTPS, une IPv4 publique, une adresse épinglée, le port 443 et aucune redirection. Bloquez séparément le trafic sortant superflu. Utilisez uniquement un destinataire contrôlé. SMTP est limité à un hôte IPv4 public et à STARTTLS vérifié sur le port 587 ou TLS implicite sur 465. En livraison locale, les identifiants SMTP sont exclus de la configuration enregistrée. Reply-To est facultatif et limité aux notifications administrateur. MySQL est configuré par l’opérateur. Vérifiez la sécurité du transport de base de données auprès de l’hébergeur avant utilisation.
- Un compteur verrouillé sérialise l’acceptation. Stockage, envoi des notifications et compteur ne constituent pas une seule transaction. Consultez delivery.log après un échec. Il n’y a ni file d’attente, ni garantie de livraison exactement une fois, ni réparation automatique des enregistrements partiels. Testez les interruptions de processus et la forte concurrence avant de vous fier à un quota strict.
- L’espace de noms et le Shadow DOM sont des outils visuels. Pour les pages parentes non fiables, isolez le formulaire sur une origine sécurisée distincte avec une politique frame-ancestors adaptée et vérifiez le comportement des cookies. Le paquet API externe délègue toute la sécurité et l’autorisation à son destinataire.

</details>

## Références pour la vérification

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP téléversements](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Validation Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Filtres de validation PHP](https://www.php.net/manual/en/filter.constants.validation.php)
