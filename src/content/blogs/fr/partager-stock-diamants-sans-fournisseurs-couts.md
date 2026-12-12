## En bref

Créez la vue acheteur à partir d’une liste de champs explicitement approuvés. Ne partez pas d’une copie de l’inventaire interne dans laquelle certaines colonnes seraient simplement masquées. Dans le cas fictif PUB-057, l’acheteur A peut voir la référence D-057, le poids de 1,08 ct, les caractéristiques retenues pour la sélection et un prix d’offre de 4 250 €. Le nom du fournisseur et le coût d’acquisition restent internes. L’acheteur B ne reçoit pas automatiquement le prix de A. Avant diffusion, contrôlez le fichier ou la vue destinataire, les pièces téléchargeables, les informations incorporées et les droits d’accès avec un compte externe représentatif. Conservez une référence de diffusion pour retrouver la version réellement partagée.

## Décider à l’avance quelles données sont utiles à l’acheteur

Un acheteur professionnel peut avoir besoin d’identifier une pierre, d’évaluer si elle mérite un examen et de comprendre à quelles conditions elle lui est proposée. Cela ne l’oblige pas à connaître le nom du fournisseur, le prix payé par le négociant ou le détail des accords internes. Commencez par le besoin concret de la consultation et retenez les champs qui y répondent. Un identifiant de stock et un poids vérifié facilitent le rapprochement. Les autres caractéristiques, les médias et le prix ne doivent apparaître que s’ils sont utiles, exacts et approuvés pour cette vue.

La liste des champs vaut pour le contenu entier, pas seulement pour la ligne principale. Si le nom du fournisseur est exclu, vérifiez aussi qu’il ne remonte pas dans le titre d’un fichier, une légende, une source d’image ou le nom d’une feuille. Si le coût d’achat est réservé à l’équipe interne, ne le mettez pas dans une colonne non affichée ou une formule jointe au prix de vente. Une sélection peut sembler sobre à l’écran tout en emportant des données qui ne devraient pas quitter le registre. Le contrôle doit donc porter sur ce qui est transmis en plus de ce qui est visible au premier regard.

Le [principe du moindre privilège, défini par le NIST](https://csrc.nist.gov/glossary/term/least_privilege), offre un repère : limiter l’accès à ce qui est nécessaire au rôle ou à la tâche. Pour une diffusion de stock, cela signifie déterminer quelles données, quels articles et quels fichiers le destinataire doit consulter. Ce n’est ni une obligation juridique formulée ici ni une garantie absolue que le contenu ne pourra pas circuler. Le bénéfice est plus concret : lorsque des données ne sont pas incluses dans la sortie autorisée, elles ne dépendent plus de la discrétion d’un masquage ou d’une consigne de lecture.

## PUB-057 : une même pierre, deux périmètres

Dans ce scénario, D-057 est un diamant non monté fictif de 1,08 ct. Le registre interne associe à cette référence le fournisseur fictif Vendor S et un coût d’acquisition de 3 350 €. Ces deux éléments servent aux opérations internes. L’acheteur A est autorisé à consulter une sélection contenant D-057 et un prix d’offre de 4 250 €. Le prix communiqué n’est pas le coût d’acquisition et ne doit pas être présenté comme tel. La vue externe est construite à partir de ses propres champs approuvés, pas par suppression visuelle de deux cellules dans l’écran du registre.

| **Champ communiqué dans l’exemple** | **Valeur pour l’acheteur A** |
|---|---|
| Référence de stock | D-057 |
| Poids | 1,08 ct |
| Caractéristiques | Seulement les détails approuvés pour la sélection |
| Prix d’offre | 4 250 € |

Cette table représente le contenu externe dans l’exemple. Elle ne contient ni fournisseur ni coût d’acquisition. Si l’acheteur B demande la même référence, son compte ou son export suit ses propres conditions. Il peut recevoir certains renseignements descriptifs, un autre prix approuvé ou aucun prix, selon la décision applicable. Il ne reçoit pas le prix de A par effet de copie, et ni A ni B ne doit voir les deux données internes. Dans un système qui enregistre plusieurs offres pour une pierre, vérifier la référence de stock ne suffit donc pas : il faut vérifier aussi le destinataire et la valeur que celui-ci est autorisé à lire.

Une façon simple de faire la distinction lors d’un test consiste à utiliser deux vues fictives, l’une avec le prix de A, l’autre avec les choix approuvés pour B. Demandez à une deuxième personne de lire chacune sans connaître le dossier source. Elle doit pouvoir dire quelle pierre est proposée et à quel prix, sans voir la marge, le coût ou les conditions d’un autre client. Si elle peut retrouver des valeurs internes en ouvrant une autre partie du support, revenez à la construction de la sortie plutôt que de changer simplement la couleur, le nom ou la position du champ.

## Construire la sortie à partir de champs autorisés

Établissez une courte liste de champs autorisés par type de sélection. Indiquez le nom attendu, la source validée et le rôle qui confirme la diffusion. Pour D-057, le poids vient de la fiche contrôlée, le prix de l’offre approuvée pour A, et les caractéristiques descriptives d’une vue définie pour la sélection. Le contenu non prévu n’est pas ajouté par défaut quand un nouveau champ apparaît dans l’inventaire. Cette règle est particulièrement utile lorsqu’un fournisseur, un prix ou une note d’achat sont importés de manière plus détaillée qu’auparavant.

Pour un tableur, créez un fichier de remise à partir des seules données retenues. Masquer une colonne ne retire pas ses valeurs ; une autre personne peut rouvrir le fichier et accéder à des éléments encore présents. Vérifiez toutes les feuilles, y compris celles qui ne s’affichent pas à l’ouverture, et repérez les formules, liens, commentaires ou objets qui reprennent des données source. Si un calcul de prix est interne, fournissez seulement la valeur autorisée lorsque cela répond au besoin du client. Ne transmettez pas une formule qui renvoie à un ancien tableau d’achat pour expliquer une offre de façon plus détaillée qu’elle ne devrait l’être.

Pour une vue en ligne, une présentation qui omet un champ à l’écran n’est pas une raison de conclure que la donnée n’est pas transmise. Appuyez-vous sur les réglages d’accès et de partage disponibles, puis contrôlez la vue réelle avec un profil externe et les téléchargements permis. Ne comptez pas sur le seul format d’affichage du client pour protéger des informations internes. Si une configuration ne permet pas de confirmer qu’une vue respecte le périmètre autorisé, évitez de l’utiliser pour diffuser les données concernées. Une sortie plus étroite reste préférable à une sélection plus complète dont la portée n’est pas maîtrisée.

Le contrôle s’applique aux versions successives. Un modèle validé le mois dernier peut être alimenté par d’autres colonnes depuis un changement de source. Une valeur qui était sans danger dans un export générique peut entrer en conflit avec un tarif propre à un acheteur. Mettez à jour la liste autorisée quand la demande change, et relisez un exemple réel ou fictif représentatif avant de généraliser le nouveau format. Dans PUB-057, le test doit toujours permettre de reconnaître le prix de A comme une donnée de sa sélection, non comme un attribut universel du diamant.

## Relire les documents et les images hors de leur écran d’origine

Une photo peut révéler des données sans que le fichier soit censé les communiquer. Une étiquette de réception dans l’arrière-plan, un papier sous le sachet ou un nom de fichier reprenant un code fournisseur peuvent permettre de lire une information exclue de la vue. Examinez les miniatures et les médias téléchargés, pas seulement la galerie telle qu’elle apparaît au premier chargement. Retirez d’une copie externe ce qui ne doit pas sortir et conservez l’original dans le registre interne. Si couper une partie de l’image gêne l’examen de la pierre, préparez plutôt un nouveau visuel approuvé.

La même méthode s’applique aux documents annexes. Les propriétés d’un fichier, les noms d’auteurs ou les commentaires peuvent décrire le circuit interne plutôt que le produit. En fonction des formats et de votre procédure, vérifiez les informations incorporées et les noms des pièces jointes. S’il s’agit d’un rapport de laboratoire, conservez ses résultats et ses limites tels que l’émetteur les a formulés. Ne partagez le rapport inchangé que si cette diffusion est autorisée. Si son périmètre ou ses données ne peuvent pas être communiqués, laissez-le hors de la sélection ou faites valider une autre présentation qui ne se fait pas passer pour le document d’origine.

Ne supposez pas qu’un aperçu négligeable est sans conséquence. Un document peut afficher le bon contenu dans la vue navigateur mais proposer un autre fichier au téléchargement. Un courriel peut montrer un lien approuvé tout en comportant une ancienne pièce jointe. Avant de valider la sélection, ouvrez ce que recevra effectivement l’acheteur et relisez-le séparément. Le contrôle s’applique à l’objet final, qu’il s’agisse d’un fichier, d’un lien, d’un aperçu ou d’une réponse préparée par le service commercial.

## Vérifier le destinataire et les téléchargements

Commencez par identifier le canal, le destinataire et la personne qui accepte la diffusion. Une sélection approuvée pour A ne devient pas une autorisation de l’envoyer à une liste de contacts ou de réutiliser le même lien dans un autre échange. Vérifiez à quel compte ou à quel type de lien correspond la vue, ce que le destinataire doit recevoir et ce qui se passe si le lien est ouvert hors de sa session. Un partage ouvert peut convenir pour des informations volontairement publiques ; il ne convient pas par défaut à un prix individuel ou à une sélection destinée à un seul compte.

Utilisez une session externe représentative pour une dernière vérification. Comparez la vue A avec celle de B, ouvrez la fiche détaillée et faites défiler les fichiers proposés. Vérifiez les prix, les versions, les dossiers visibles et les téléchargements autorisés. Lorsque le partage est censé être limité, vérifiez aussi le résultat d’une ouverture sans le compte prévu, dans le cadre de vos essais autorisés. Si le mode permet en réalité un transfert à une personne qui n’était pas prévue, restreignez le contenu ou utilisez une configuration dont la portée correspond à votre décision. Ne promettez pas que le téléchargement ou la copie sont bloqués si cela n’a pas été confirmé.

La page [inventaire de Carat Logic](/fr/inventory) présente le partage de sélections au moyen de liens personnalisés tout en gardant privées les données internes de coût et de fournisseur. La page [gestion des stocks de gemmes](/fr/features/gem-inventory) présente notamment des liens ouverts ou protégés par mot de passe. Les possibilités décrites ne remplacent pas vos réglages : vérifiez les champs, les profils, les archives exportées et le résultat d’un transfert. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), demandez à comparer deux acheteurs sur la même référence et à ouvrir chaque pièce après le partage.

## Identifier la version diffusée et savoir corriger un envoi

Attribuez une référence de diffusion à chaque sélection pour pouvoir retrouver la version, le destinataire, la date et la personne qui a approuvé le contenu. Cette référence peut exister dans votre propre procédure ; elle ne suppose pas une fonction d’audit particulière du logiciel. Conservez la copie effectivement transmise ou une trace fidèle de la configuration et des champs approuvés, selon le support. Si un acheteur interroge votre équipe sur une offre, vous devez pouvoir retrouver à quel document il se réfère, même si le prix interne ou la sélection ont changé depuis.

Une bonne procédure distingue l’erreur d’adresse de l’erreur de contenu. Dans le premier cas, un destinataire non prévu a reçu un support qui pouvait être correct pour A. Dans le second, A a bien reçu le support mais pas la version approuvée. Dans les deux cas, déterminez ce qui a été partagé, par quel canal et quelles données étaient visibles ou accessibles au téléchargement. Suspendez la diffusion concernée selon vos droits et préparez une version corrective. S’il existe une fonction de fermeture du lien, vérifiez son résultat avec une vue externe ; ne présumez pas que le retrait s’est propagé à des copies hors ligne.

Remplacer un fichier sur votre poste ne rappelle pas la pièce jointe déjà transmise. Désactiver un accès peut empêcher des consultations futures si cette action est effectivement prise en charge, mais ne retire pas une photographie enregistrée ou un document téléchargé chez quelqu’un d’autre. Documentez cette limite dans la procédure de correction. Évitez de dire au client que « l’ancien fichier a été supprimé » lorsque vous pouvez seulement confirmer le retrait du lien ou de votre propre copie. Décrivez l’état réel et la version à utiliser désormais, conformément à la décision de votre équipe.

## Faire une vérification de remise en pratique

Rejouez PUB-057 avant une diffusion qui utilise un nouveau modèle. Demandez à une personne de préparer la sortie pour A, puis à une seconde de l’ouvrir comme destinataire. Elle doit retrouver D-057, 1,08 ct et le prix approuvé de 4 250 €. Les champs de fournisseur et de coût restent absents de sa vue, des documents et des téléchargements. Recommencez avec B pour vérifier que le prix de A ne s’affiche pas par défaut. Enfin, ouvrez le fichier ou le lien depuis le message ou la sélection finale, et comparez-le à la version de remise enregistrée.

Faites aussi contrôler une pierre qui possède des pièces plus complexes : une ancienne photographie, un PDF qui n’est pas destiné à tous les acheteurs, ou une offre modifiée après validation. Ce second scénario révèle souvent les dépendances invisibles dans un exemple simple. Posez trois questions à la personne chargée de la diffusion : peut-elle expliquer pourquoi chaque champ est présent, retrouver la version transmise et retirer l’accès futur si le mode retenu le permet ? Quand la réponse dépend d’une habitude individuelle plutôt que d’un contrôle reproductible, clarifiez le modèle avant de faire sortir plus de sélections.

## Questions fréquentes

### Quels renseignements montrer à un acheteur ?

Affichez ce dont il a besoin pour reconnaître et examiner la pierre, par exemple la référence, le poids, les détails approuvés et son prix d’offre si celui-ci est autorisé.

### Le prix d’offre peut-il figurer sans le coût d’achat ?

Oui. L’acheteur A reçoit 4 250 € comme prix d’offre pour D-057. Le coût d’acquisition reste dans le dossier interne.

### Peut-on masquer les colonnes sensibles avant l’envoi ?

Ne vous fiez pas au masquage. Les valeurs restent dans le fichier. Construisez un nouvel export à partir des champs approuvés et ouvrez-le avant l’envoi.

### L’acheteur B peut-il voir le prix de A ?

Pas automatiquement. Le prix appartient à l’offre de A. Vérifiez séparément les droits et les valeurs de B.

### Quel risque présentent les noms de fichiers ?

Ils peuvent reprendre une référence de fournisseur ou une note interne même si le document s’ouvre correctement. Vérifiez les titres, miniatures et fichiers téléchargeables.

### Peut-on joindre un rapport de laboratoire à la sélection ?

Oui seulement si sa diffusion est autorisée et son rattachement correct. Partagez le document intact, sans retoucher ses résultats ou masquer ses limites.

### Que faut-il tester avec un compte externe ?

Les références, les champs, les prix, les pièces ouvertes et les téléchargements. Une vue administrateur ne confirme pas ce que voit un acheteur.

### Un lien protégé suffit-il à empêcher un transfert ?

Pas nécessairement. Vérifiez comment votre configuration répond à une ouverture par un autre destinataire et ne garantissez pas l’absence de copie.

### Que conserver pour retrouver un envoi ?

La référence de diffusion, la date, le destinataire, la version ou configuration et l’approbation. Gardez une trace adaptée au support sans augmenter la diffusion des données internes.

### Peut-on rappeler un fichier déjà téléchargé ?

Pas par la seule fermeture du lien ou le remplacement de la version source. Le retrait d’accès futur et les copies déjà reçues sont deux questions distinctes.
