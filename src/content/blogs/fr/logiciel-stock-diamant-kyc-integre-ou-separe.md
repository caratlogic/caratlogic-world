## En résumé

Un négociant peut utiliser deux systèmes ou une plateforme commune. Le bon choix dépend surtout de la capacité à réserver les dossiers clients aux personnes habilitées, à identifier le bon client et à faire parvenir une décision actuelle au service commercial. Les vendeurs n’ont pas besoin de copies de pièces d’identité pour répondre à une demande de devis. Ils peuvent avoir besoin, en revanche, d’un statut utilisable, de sa date et d’une référence de dossier qui ne donne pas accès à son contenu.

Dans l’exemple fictif KYC-088, un identifiant client discordant bloque le traitement ordinaire d’un devis. Le dossier reste en attente jusqu’à ce que le responsable désigné vérifie le lien. Dans les deux architectures, séparez ce que l’équipe stock enregistre, ce que l’équipe KYC décide et ce que le commercial peut voir ou faire. Testez le résultat avant de choisir.

## Commencer par les décisions qui se croisent

La gestion du stock répond à des questions comme : quelle pierre est disponible, où se trouve-t-elle, quelle réservation modifie son état, et quel prix peut figurer sur l’offre ? Le KYC, ou connaissance du client, organise un autre ensemble de décisions : quelle entité fait l’objet de la revue, quels éléments l’équipe compétente doit consulter, et quelle conclusion s’applique selon son processus ? Les deux flux se croisent lorsqu’un commercial vérifie si une action peut être poursuivie. Le contenu du dossier n’a pas à traverser cette frontière pour que le statut soit connu.

Cartographiez les actions qui dépendent de cette information. Un utilisateur peut être autorisé à préparer un brouillon sans pouvoir transmettre une offre ferme ou lancer une expédition. Votre organisation doit décider où elle vérifie le statut et sur quelle preuve elle s’appuie. Le produit ne doit pas déterminer à lui seul la politique commerciale. Il peut rendre son application observable si les états, les rôles et les règles sont explicites.

Reprenez plusieurs événements courants, pas uniquement le nouveau client idéal. Où intervient l’équipe KYC lorsque le nom de l’entreprise change ? Que se passe-t-il si un client connu demande une offre pour une autre entité du groupe ? Quelle action le commercial entreprend-il lorsque quelqu’un retire une approbation après sa consultation ? Ces scénarios rendent le choix d’architecture concret : l’équipe doit savoir à qui adresser le cas, sans retarder toutes les opérations ni faire confiance à une correspondance approximative.

## Identifier la source de référence pour chaque donnée

Désignez le système et la personne de référence pour chaque type d’information. L’application de stock peut être la source de la disponibilité et des mouvements. Le dossier client peut être contrôlé dans un outil de revue différent. Le référentiel d’identité commerciale peut être porté par l’un de ces systèmes ou par un troisième, selon l’organisation. Cette répartition n’est pas un choix de vocabulaire : elle indique quelle donnée doit gagner si deux écrans affichent des valeurs différentes.

Partagez un identifiant client de référence stable. Le nom affiché, le nom de domaine ou l’adresse de contact ne sont pas assez solides pour rapprocher deux systèmes sans contrôle. Plusieurs sociétés peuvent partager une marque ou une boîte commune. À l’inverse, un renouvellement de raison sociale ne crée pas nécessairement un nouveau client. Reliez la fiche commerciale au bon identifiant et gardez trace des identifiants antérieurs. Un identifiant de dossier peut permettre le suivi, sans donner automatiquement le droit d’ouvrir les pièces.

Déterminez aussi quelles modifications doivent revenir au système maître. Si un vendeur signale une erreur de société, il ne doit pas créer un nouveau statut d’approbation. Son action peut être de demander une correction documentée. Si le responsable du dossier modifie une décision, le système commercial doit recevoir une information permise ou, si l’architecture ne le permet pas, expirer le dernier état vérifié selon la procédure. Un horodatage et l’origine de l’état aident à distinguer un statut actuel d’un souvenir.

| **Information** | **Responsable de référence** | **Vue commerciale possible** |
|---|---|---|
| Disponibilité de la pierre | Équipe stock | État exploitable pour la demande |
| Identité de l’entité cliente | Référentiel désigné | Identifiant et informations autorisées |
| Pièces et décision détaillée | Équipe de revue | Pas de copies, sauf accès expressément attribué |
| Résultat utile au devis | Équipe de revue et politique commerciale | Statut permis, date et référence |

## Comparer les deux architectures à droits équivalents

Une plateforme commune peut réduire la ressaisie, faciliter la navigation et rendre plus simple la recherche du client lié à une décision. Cela ne garantit pas la séparation des rôles. Demandez à ouvrir le même cas sous un compte de vente puis sous un compte de revue. Testez l’affichage, les recherches transversales, les impressions et les exports. Une pièce masquée sur un formulaire peut rester accessible par d’autres chemins si les autorisations et les sorties ne sont pas examinées.

Deux systèmes permettent de garder des équipes et des dossiers dans des environnements distincts. Ils peuvent aussi permettre de conserver un outil spécialisé ou de limiter les traitements nécessaires côté stock. En contrepartie, le rapprochement des identifiants, la mise à jour et la résolution des erreurs doivent être explicitement pris en charge. Une séparation satisfait mal son objectif si les personnes exportent les pièces vers la vente pour compenser une mauvaise transmission de statut.

Ne supposez pas que la plateforme intégrée automatise tout, ni que la séparation garantit une meilleure sécurité. Comparez des parcours avec la même politique et les mêmes droits. Montrez comment on crée un identifiant, comment on associe la bonne entité, comment on retire une autorisation et comment on traite un état manquant. Intégrez aussi les tâches manuelles, les reprises après changement, l’assistance et les contrôles de suivi dans le coût d’exploitation. Une faiblesse dans la gestion de ces tâches peut coûter plus que la différence entre deux licences.

## Ne transmettre que la décision utile et examiner sa fraîcheur

Le commercial peut avoir besoin d’un état tel que « à vérifier », « en cours » ou « action permise selon la procédure », d’une date et d’une référence. Les libellés doivent avoir un effet connu. Un « dossier reçu » ne veut pas dire « décision positive ». Un résultat ancien ne veut pas dire qu’une nouvelle tâche est autorisée. Documentez les cas où une vérification complémentaire est requise et à qui revient le choix de sauter ou non une étape. Dans ce parcours, une case vide ne constitue jamais une approbation.

Ne copiez pas les pièces ni les commentaires détaillés là où ils ne sont pas nécessaires. Examinez les accès de chaque rôle, mais aussi les données qui passent par un export, un rapport, une notification ou un autre logiciel. Un contenu qui n’est pas visible dans l’écran de devis peut encore figurer dans une sortie administrative. Vérifiez également qu’une référence de dossier n’est pas un lien qui permet à un rôle non autorisé d’ouvrir directement des documents. Limitez les traces de synchronisation aux éléments nécessaires au contrôle.

Décrivez ce qui se passe en cas d’absence de donnée, de retard ou d’échec. Une information indisponible peut demander un appel à l’équipe de revue via un canal autorisé. Évitez de créer une approbation locale que personne ne sait annuler. En cas de changement de statut pendant une journée commerciale, notez quelle action doit être revue d’abord. Plus le délai entre les deux outils est grand, plus il est important d’expliquer à l’utilisateur que son écran ne constitue pas une confirmation à jour.

## Cas fictif KYC-088 : le devis existe avant que le lien soit résolu

Une équipe reçoit une demande de devis pour un diamant. Le commercial a déjà une fiche dans l’outil de stock. Un service de revue distinct enregistre une décision sur le dossier de l’entité. Le processus prévoit que la vente puisse connaître le statut actuel et la référence du dossier, mais qu’elle ne voie aucune copie de pièce d’identité. La correspondance doit passer par l’identifiant client de référence, pas par le nom affiché.

Une discordance survient : la référence reliée au devis n’est pas celle de l’entité qui apparaît dans le dossier. Le commercial ne relie pas les fiches par ressemblance et ne change pas le statut. Il peut faire avancer les tâches préparatoires permises par la politique, mais la décision sur l’action soumise au contrôle reste en attente. Le responsable désigné compare les identifiants et les éléments nécessaires dans le système auquel il a accès. Il confirme le bon lien ou demande les informations requises pour le faire.

Lorsque l’écart est résolu, le système commercial reçoit ou consulte le seul résultat autorisé, avec sa date et la référence appropriée. Pendant le test, la fiche de diamant et ses droits habituels restent indépendants de cette pièce d’information. Le commercial voit ce qu’il lui faut pour l’action prévue, pas le détail de la décision de revue. Si l’organisation avait choisi une plateforme intégrée, le résultat attendu resterait identique : pas de substitution d’identité par le commerçant, pas de document confidentiel visible et pas d’action conditionnée tant que la référence n’est pas validée.

L’exercice révèle aussi qui doit conserver les traces. La finance ou le responsable commercial peut avoir besoin d’établir que le processus a été suivi sans rouvrir les justificatifs. Un relevé de la référence, de l’état et du rôle qui a décidé peut suffire à ce niveau, sous réserve de la procédure. Une preuve plus détaillée peut rester dans le dossier protégé. Évitez de mettre l’ensemble du dossier dans le compte rendu de test. Des données fictives et deux utilisateurs aux droits distincts suffisent à montrer le mécanisme.

## Tester l’exception avant de généraliser

Essayez d’abord un client correctement relié, puis un nom ressemblant avec un autre identifiant, un statut en attente et une décision modifiée après la première consultation. Dans chaque cas, notez ce que peut faire la vente et ce que peut modifier la revue. Refaites le test après suppression de la permission d’un rôle. Vérifiez qu’une sortie commerciale n’expose pas de données supplémentaires et qu’un échec d’actualisation est visible ou signalé par le processus prévu. Un essai positif sur un seul client ne prouve pas la séparation.

Si le transfert est manuel, demandez à un deuxième utilisateur de reprendre le cas à partir de la procédure. Il doit pouvoir vérifier la date, retrouver le responsable et constater le statut sans exporter les pièces. Si le transfert est automatisé, testez les données réellement échangées, les erreurs et leur attribution, la correction d’une mauvaise correspondance et le résultat en cas de retrait d’autorisation. Aucun de ces contrôles ne nécessite une diffusion vers un client réel. Utilisez une simulation dans un environnement isolé et conservez les résultats utiles.

[Carat Logic Inventory](/fr/inventory) présente le suivi des pierres et des transactions, tandis que [Carat Logic KYC](/fr/kyc) présente les formulaires, la collecte et le traitement des dossiers. La section 10 des [conditions de Carat Logic](/fr/terms) exclut la vérification d’identité et le filtrage des listes de sanctions. Ne déduisez pas des présentations une intégration particulière ou un contrôle automatique. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), apportez une fiche client fictive et une discordance préparée. Demandez à vérifier qui peut voir le résultat, où se trouve le dossier et ce que le commercial ne peut pas changer.

## Évaluer les coûts et l’effort après le premier mois

Pour comparer les options, notez quel rôle résout les cas ordinaires et combien de temps il lui faut pour retrouver la bonne fiche. Mesurez ensuite un cas exceptionnel : statut périmé, homonyme, correction d’identité ou changement de rôle. Une plateforme commune peut faire gagner plusieurs saisies au départ, tandis qu’un système séparé peut réduire les changements à imposer à l’équipe de revue. Vérifiez l’effet dans votre organisation plutôt que de compter seulement le nombre d’applications. Incluez la formation, la maintenance des droits, la correction des liens et la revue des exports.

Un autre test consiste à partir d’un dossier déjà traité par une personne ayant quitté l’entreprise. Le remplaçant autorisé doit pouvoir retrouver la décision avec son origine et sa date. S’il existe un changement à faire, il doit savoir dans quel registre intervenir et comment informer la vente. Testez ensuite une décision révisée sans faire sortir les anciennes pièces de leur espace. Il faut à la fois distinguer l’historique et empêcher qu’il serve de décision actuelle.

Enfin, consignez ce qui reste manuel. Un contrôle manuel peut être approprié et observable, mais un simple échange informel est fragile s’il ne nomme ni le référentiel ni le responsable. Décidez en amont du résultat qui exclut une option : accès injustifié à des pièces, impossibilité de corriger un identifiant sans doublon, ou absence d’alerte sur un statut non vérifié. Gardez une preuve et une personne responsable pour chaque écart encore à traiter. Cette grille restera utile au moment de faire évoluer les rôles ou d’ajouter un nouvel établissement.

## Questions fréquentes

### Faut-il un seul logiciel pour gérer les diamants et le KYC ?

Pas nécessairement. Choisissez l’architecture qui permet d’identifier la bonne entité, de consulter une décision actuelle et de limiter les droits avec le moins d’opérations fragiles.

### Quelles informations du dossier le commercial doit-il voir ?

Le statut utile, sa date et une référence peuvent suffire selon la procédure. Les pièces d’identité et les commentaires détaillés restent limités aux rôles qui en ont besoin.

### Quel identifiant faut-il partager entre les systèmes ?

Utilisez l’identifiant de référence de l’entité et une correspondance validée. Ne vous fiez pas au nom commercial ou à une adresse de contact seule.

### Que faire si les identifiants ne correspondent pas ?

Gardez le cas en attente et transmettez-le au responsable compétent. Le commercial ne doit ni inventer la correspondance ni remplacer la décision.

### Une plateforme commune garantit-elle la confidentialité ?

Non. Testez les rôles, les exports, les notifications et l’accès à un dossier par sa référence, même si tout se trouve dans le même produit.

### Une configuration séparée exige-t-elle une intégration automatique ?

Non. Un échange manuel contrôlé peut convenir si les états restent actuels, attribués et documentés. Testez la procédure et son coût réel.

### Qu’est-ce qu’un statut KYC non disponible ?

C’est une information manquante ou non confirmée, pas une autorisation tacite. Appliquez la règle de mise en attente ou de contrôle prévue.

### Carat Logic vérifie-t-il l’identité ou filtre-t-il les sanctions ?

Les conditions publiques excluent ces fonctions. Le traitement d’un dossier et la collecte documentaire ne sont pas équivalents à ces contrôles.

### Le vendeur doit-il pouvoir forcer un statut ?

Pas dans le scénario décrit. Si une procédure prévoit une exception, donnez cette décision au rôle autorisé et conservez sa justification.

### Quel test prioritaire effectuer avant l’achat ?

Rejouez un devis lié à un identifiant erroné et vérifiez l’état d’attente, l’absence de pièces dans le rôle commercial et la résolution par la bonne équipe.
