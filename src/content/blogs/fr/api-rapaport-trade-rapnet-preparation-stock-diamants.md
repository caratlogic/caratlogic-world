## En bref

Avant de connecter un inventaire à Rapaport Trade, vérifiez le mode d’échange autorisé, les valeurs reconnues et la publication des changements de disponibilité. Dans RAP-059, le diamant fictif D-059 est un diamant blanc naturel rond de 1,25 ct, G/VS1. Son prix approuvé est de 4 000 USD par carat, soit 5 000 USD pour la pierre entière avant autres frais éventuels. Ne publiez pas 5 000 USD comme prix par carat. Conservez une référence de stock stable, testez séparément un article disponible, un article réservé et un article retiré, puis ouvrez la vue destinataire pour constater le résultat. L’autorisation de consulter, l’autorisation de publier et la confirmation commerciale d’une réservation sont des décisions distinctes.

## D’abord choisir le circuit qui correspond au besoin

Une équipe peut vouloir publier ses propres diamants, consulter des articles de la place de marché ou afficher une sélection à ses clients. Ce ne sont pas trois formulations du même accès. Avant de parler d’intégration, convenez du sens de l’échange, du compte qui le porte et de la vue dans laquelle vous attendez un résultat. Par exemple, transmettre une offre au nom du fournisseur et rechercher des pierres dans un inventaire externe impliquent des droits et des vérifications différents. Une connexion capable d’effectuer l’une de ces opérations n’est pas automatiquement autorisée à effectuer l’autre.

Le [guide des API et des kits de développement Rapaport](https://help.rapaport.com/en/articles/4465470-rapaport-apis-and-sdk-packages) aide à distinguer les fonctions exposées par les modes documentés. Dans ce guide de préparation, ne confondez pas l’envoi de vos propres annonces avec Instant Inventory, qui répond à un besoin de recherche ou de présentation d’inventaire. Un article visible par recherche n’établit pas que votre stock a été importé par votre propre intégration. De même, un résultat affiché dans une autre vue ne prouve pas que votre connexion a les droits requis pour y publier des modifications.

Demandez à l’administrateur du compte de faire confirmer les accès nécessaires par le circuit officiel. Identifiez qui peut approuver la diffusion, qui maintiendra la connexion et qui examinera les erreurs. Utilisez les identifiants dédiés autorisés lorsqu’ils sont prévus ; n’échangez pas les codes de connexion d’un membre pour débloquer une configuration. Faites confirmer les possibilités du compte pendant la préparation au lieu de déduire des droits à partir du nom d’un abonnement, d’une ancienne capture ou de la configuration d’un autre négociant. Aucun branchement à un compte de production n’est nécessaire pour rédiger le modèle de contrôle.

## Préparer la correspondance entre les champs approuvés

Commencez par votre référence de stock. Le fournisseur doit pouvoir retrouver la ligne locale qui correspond à une annonce, même si un poids affiché est arrondi, si le prix évolue ou si une autre pierre présente des caractéristiques proches. Conservez une correspondance entre votre référence et l’identifiant utilisé par la vue de réception s’il diffère. Ne remplacez pas automatiquement la référence interne par un numéro de rapport. Le numéro de rapport désigne un document, avec son émetteur et son périmètre ; il ne définit pas à lui seul la clé de votre inventaire.

La [documentation Rapaport Trade sur les champs et les valeurs](https://help.rapaport.com/en/articles/5469769-rapaport-trade-formerly-rapnet-diamond-fields-values) aide à vérifier les valeurs reconnues. Les [exigences de publication relatives aux diamants](https://help.rapaport.com/en/articles/4683191-diamond-listing-requirements-grading-source-location-gia) donnent un cadre pour vérifier la source des informations de classement, l’emplacement et les exigences concernant le rapport lorsque celles-ci s’appliquent. Ne transformez pas ces références en une liste universelle de champs obligatoires. Comparez la version, le circuit d’envoi, le type de pierre et le mode autorisé pour votre compte avant de figer la correspondance.

Pour chaque champ, notez la source locale, la valeur envoyée, l’unité et le comportement si la donnée manque ou est refusée. Ne remplissez pas un champ gemmologique par défaut pour faire accepter une ligne. Si votre dossier ne suffit pas, corrigez-le ou mettez l’article de côté pour revue. Faites de même pour les valeurs commerciales : un prix absent n’autorise pas à reprendre le prix de la dernière exportation ni à faire passer zéro pour un prix validé. Le contrôle porte aussi sur la devise : une lettre de colonne familière ne garantit pas que ses valeurs ont conservé leur sens après conversion.

| **Élément** | **Ce qu’il faut décider avant la connexion** | **Contrôle utile** |
|---|---|---|
| Article | Référence interne stable et correspondance avec l’annonce | Retrouver la bonne ligne dans les deux sens |
| Caractéristiques | Valeurs confirmées et reconnues par le circuit | Examiner toute donnée inconnue ou refusée |
| Prix | Mode, devise et unité | Recalculer le prix de la pierre sans changer l’unité envoyée |
| Disponibilité | Source fiable et procédure de retrait | Lire l’état réellement affiché au destinataire |
| Rapport | Émetteur, numéro et champs qui s’appliquent | Ne pas assimiler le document à la référence de stock |

## Cas RAP-059 : contrôler le prix par carat, pas seulement le montant final

D-059 est un exemple fictif : il s’agit d’un diamant blanc naturel rond de 1,25 ct, G/VS1. L’équipe qui prépare l’offre a approuvé un tarif de 4 000 USD par carat. Le montant pour l’ensemble de la pierre, avant autres frais éventuels, est donc de 1,25 × 4 000 USD = 5 000 USD. Les deux montants décrivent la même offre dans des unités différentes. Si vous placez 5 000 USD dans un champ de prix par carat, vous n’envoyez pas simplement le même prix sous une autre forme : vous changez l’offre.

| **Donnée fictive** | **Valeur** | **Interprétation** |
|---|---|---|
| Référence | D-059 | Identifiant de la pierre dans le stock d’exemple |
| Description | Blanc naturel rond, 1,25 ct, G/VS1 | Caractéristiques approuvées pour l’exercice |
| Prix par carat | 4 000 USD/ct | Montant convenu pour le champ de cette unité |
| Prix de la pierre | 5 000 USD | 1,25 ct multiplié par le prix par carat, avant extras |

Le [guide de chargement des diamants sur Rapaport Trade](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-on-rapaport-trade-formerly-rapnet) distingue le prix par carat d’une remise utilisée comme mode alternatif. Selon ce guide, le prix par carat prend le dessus si les deux sont renseignés dans le processus qu’il décrit. Évitez d’envoyer les deux sans raison et vérifiez la règle applicable au circuit retenu. Un prix calculé par une autre méthode dans votre registre ne doit pas être transféré tel quel dans une colonne dont l’unité diffère. Pour D-059, confirmez que la valeur de 4 000 se retrouve là où le circuit attend des USD par carat ; le résultat de 5 000 sert au rapprochement, pas à remplir ce champ.

Testez des cas où le total ne se présente pas sous une forme ronde, afin de repérer un arrondi au mauvais stade. Les règles de présentation, de devise et de précision doivent être confirmées dans la documentation du mode autorisé. Ne déduisez pas un prix de référence, une remise ou un taux de change à partir du seul montant visible dans une autre vue. Si l’équipe ne peut pas expliquer comment le destinataire est arrivé au montant affiché, examinez la correspondance avant de rendre l’offre active. Le premier essai doit être assez petit pour repérer précisément la ligne et le champ qui posent problème.

## Ne pas transposer une règle de fichier à une API

Le guide de chargement documente des chemins de chargement par fichier. Lorsque l’un d’eux propose le remplacement d’un inventaire, vérifiez ce que couvre ce remplacement avant de préparer le fichier. Un échantillon de quelques articles n’est pas le stock complet. Un fichier partiel ne doit pas être traité comme la liste exhaustive d’un périmètre sans confirmation, faute de quoi des annonces qui ne figurent pas dans l’essai pourraient être concernées. Prenez le temps de confirmer le mode à employer et testez le rapprochement sur des données approuvées.

Une API n’adopte pas automatiquement la même règle qu’un fichier. N’interprétez pas un message d’envoi comme une instruction d’ajouter, de remplacer, de retirer ou de publier sans lire ce que la documentation autorisée indique pour ce circuit. Distinguez l’acceptation des données, la validation d’une ligne et sa visibilité finale. Quand l’état voulu ne se retrouve pas, ne multipliez pas les envois pour voir lequel fonctionne. Consultez la source, la réponse ou le statut disponible et le résultat dans la vue de réception. Demandez une clarification sur la route autorisée si ces trois éléments ne concordent pas.

Préparez un plan de contrôle sans identifiants secrets, sans données non autorisées ni publication réelle. Un extrait fictif de caractéristiques, de devise et d’état suffit à tester les règles du dictionnaire. Quand l’administrateur confirme ensuite une procédure de démonstration ou d’essai approuvée, définissez ensemble ce que vous allez observer et où : paramétrage, visibilité et retrait doivent avoir des résultats repérables. Ne choisissez pas le mode en vous fondant sur une hypothèse d’interface et ne partagez pas de clés dans un tableau destiné à circuler entre les équipes.

## Décider comment une pierre quitte la liste active

La disponibilité change dès que le registre enregistre un engagement pertinent. Une pierre peut être réservée sans être vendue et un article retiré du canal peut rester présent physiquement. Définissez ce que chaque statut signifie pour vos ventes et ce qu’il faut vérifier chez le destinataire. Dans un pilote avec des données autorisées, utilisez au moins un article disponible, un article réservé et un article retiré. Enregistrez la référence et le résultat attendu, puis ouvrez la vue destinataire pour vérifier qu’elle ne présente pas à tort une offre active.

N’annoncez pas à l’équipe que la mise à jour est « terminée » parce qu’un lot d’envoi a reçu une réponse positive. Cette réponse peut ne porter que sur une étape du traitement. Selon le circuit, l’annonce peut avoir été reçue, contrôlée ou publiée à un autre moment. Vérifiez l’état réellement lisible par l’utilisateur qui s’appuie sur cette vue. Pour une pierre vendue ou retirée, contrôlez que l’annonce n’est plus proposée dans le périmètre concerné. Pour une pierre réservée, confirmez la réserve au registre avant de répondre à une autre demande commerciale.

Si deux pierres similaires apparaissent dans une liste, utilisez la correspondance entre vos identifiants et les annonces pour éviter de retirer la mauvaise. N’effectuez pas cette action à partir des seuls carats ou du classement. Documentez qui décide du retrait, qui vérifie la vue finale et comment traiter un écart non résolu. Si les informations reçues ne permettent pas de conclure, conservez la note de contrôle et évitez de promettre la disponibilité sur la foi d’un écran ancien. Réserver, accepter un devis et confirmer la vente doivent rester des actes distincts, même quand le système de diffusion affiche un statut simple.

## Conserver une preuve de contrôle utile aux ventes et aux opérations

Préparez une fiche de suivi légère pour chaque essai autorisé. Notez le circuit vérifié, la date, l’identifiant de stock, la référence côté réception s’il y en a une et le résultat réellement observé. Pour le prix de D-059, indiquez quelle valeur est exprimée par carat et quelle valeur représente le montant de la pierre. Si la ligne doit être corrigée, conservez la raison de la correction et demandez une seconde lecture du résultat. La fiche n’a pas à contenir d’identifiants de connexion pour montrer qu’une opération a été contrôlée.

Passez en revue les différences entre le registre et la vue destinataire après une révision du mapping. Comparez les références autorisées, les formats de prix et les états, puis demandez au responsable de l’inventaire s’il existe des cas de réserve, de sortie ou de retrait qui ne figurent pas encore dans le jeu de test. Une équipe qui ne vérifie que des articles parfaits et disponibles découvre souvent les champs délicats au mauvais moment. Ajoutez au pilote un article dont les caractéristiques sont incomplètes pour vérifier qu’il est orienté vers une revue plutôt que complété automatiquement.

La [présentation de Carat Logic](/fr) annonce l’envoi et la réception de stock Rapaport Trade, et la page [inventaire de diamants de Carat Logic](/fr/features/diamond-inventory) présente les champs d’inventaire et des références de prix. Avant de décider, faites confirmer le connecteur effectivement proposé, les droits dont votre compte dispose et les champs couverts par le mode choisi. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), demandez une revue des correspondances, d’un prix par carat et du résultat d’un retrait. Le but est de distinguer ce que l’équipe a saisi, ce qui a été accepté et ce qu’un utilisateur peut réellement voir.

Une revue finale peut être menée sans lire tout le dossier technique. Donnez à un collègue D-059 et demandez-lui de retrouver l’annonce attendue, puis de vérifier le prix de 4 000 USD/ct et le montant de 5 000 USD. Demandez à un autre de répéter l’exercice sur la pierre réservée et l’article retiré. S’ils ne savent pas où regarder, ajoutez le point de vérification au processus plutôt que de supposer qu’il se trouve déjà dans l’intégration. Une procédure de publication sert autant à la personne qui corrige l’exception qu’à celle qui a préparé le flux.

## Questions fréquentes

### RapNet et Rapaport Trade désignent-ils le même nom actuel ?

Rapaport présente Rapaport Trade comme l’ancien RapNet renommé. Utilisez les guides actuels pour confirmer le mode et les champs de votre compte.

### L’API d’envoi est-elle Instant Inventory ?

Non. L’envoi de vos annonces et la recherche ou l’affichage d’un inventaire répondent à des besoins différents. Identifiez le circuit approprié avant de préparer la correspondance.

### Quel prix envoyer pour D-059 ?

Dans le champ exprimé en prix par carat, la valeur fictive approuvée est 4 000 USD/ct. Les 5 000 USD représentent le montant de la pierre de 1,25 ct avant extras.

### Que se passe-t-il si le prix par carat et la remise sont renseignés ?

Dans le circuit décrit par le guide de chargement, le prix par carat est prioritaire. Vérifiez la règle et les champs autorisés pour le mode que vous utilisez.

### Le numéro de rapport peut-il remplacer ma référence de stock ?

Ne les confondez pas. Gardez une référence de stock stable et une correspondance avec l’annonce ; traitez séparément le numéro, l’émetteur et les détails du rapport.

### Un fichier de remplacement et un envoi API ont-ils les mêmes effets ?

Pas nécessairement. Une règle documentée pour le chargement par fichier ne décrit pas automatiquement un appel API. Confirmez le périmètre et le comportement du circuit retenu.

### Comment savoir si une pierre réservée est encore proposée ?

Vérifiez d’abord le registre, puis l’état réellement visible dans le canal receveur après le traitement. N’interprétez pas une simple réception comme une publication confirmée.

### Peut-on réutiliser les codes de connexion d’un membre ?

Non. Faites confirmer les autorisations et les identifiants dédiés par l’administrateur et le processus officiel du compte.

### Quels articles prévoir dans un pilote ?

Un article disponible, un réservé et un retiré, sous forme de données d’essai approuvées. Contrôlez la correspondance, le prix et la visibilité de chacun.

### La présence d’un connecteur confirme-t-elle tous les champs ?

Non. Vérifiez la version, les droits, le sens de l’échange et les champs effectivement pris en charge avant de vous engager.
