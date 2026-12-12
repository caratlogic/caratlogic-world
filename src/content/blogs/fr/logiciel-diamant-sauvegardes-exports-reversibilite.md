## En résumé

Avant d’acheter un logiciel de négoce de diamants, demandez trois preuves différentes : une description des sauvegardes et de leur protection, le résultat d’un essai de restauration, et un export dont votre équipe sait réutiliser les données. Un fichier CSV contenant toutes les pierres peut convenir à un contrôle de stock sans vous donner les relations nécessaires pour reprendre les mémos, les rapports de laboratoire et les photos.

Fixez les pertes de données et le temps d’interruption que votre entreprise peut tolérer, puis comparez ces objectifs avec les engagements écrits et les résultats d’un exercice. Faites aussi vérifier les conditions de sortie : délai de demande, format, périmètre, livraison sécurisée et traitement des données après le départ. Dans le cas fictif EXIT-083, le fichier contient les 12 pierres, mais ne reconstitue ni deux mémos ouverts ni leurs pièces jointes. C’est un export de stock réussi, pas encore une reprise ou une migration réussie.

## Séparer quatre questions qui n’ont pas la même réponse

Une sauvegarde est une copie qui permet d’envisager une reprise. La restauration remet cette copie, ou une partie de ses données, dans un environnement exploitable. L’export remet des données dans un format destiné à être lu ou transféré. La réversibilité est la possibilité pratique d’organiser la sortie du service sans perdre les éléments nécessaires à l’activité. Enfin, la conservation ou l’effacement répond à des règles distinctes : une donnée n’est pas forcément encore visible dans l’application parce qu’une copie technique en contient une version antérieure.

Un fournisseur peut proposer un export quotidien et n’autoriser que son équipe à effectuer une restauration. À l’inverse, une sauvegarde collective peut remettre un service en état sans vous fournir un export exploitable pour changer de logiciel. Contraignez votre cahier des charges à poser les deux questions. « Pouvez-vous remettre notre dossier en service après une erreur ? » n’a pas la même réponse que « Pouvons-nous transférer notre historique et ses relations dans un autre système ? »

| **Demande** | **Preuve à examiner** | **Ce qui ne suffit pas** |
|---|---|---|
| Sauvegarde | Périmètre, fréquence et protection de la copie | Mention « sauvegardé » sans précision |
| Restauration | Essai daté avec contrôles et durée | Réponse positive sans exercice |
| Export | Fichiers, clés de liaison et dictionnaire de champs | Inventaire plat sans documents ni relations |
| Sortie du service | Conditions applicables et exercice de reprise | Promesse de « pouvoir tout récupérer » |

Demandez un document ou une démonstration pour chaque promesse utile. Une réponse du commercial peut cadrer la discussion, mais ce sont les modalités de votre offre et la preuve disponible qui permettent de décider. Si un détail ne peut pas être montré en démonstration, notez l’élément à obtenir, la personne qui en répond et la condition de votre décision.

## Définir la perte et l’interruption que l’entreprise peut accepter

Le RPO, ou objectif de point de reprise, décrit l’écart maximal de données que l’entreprise se propose d’accepter pour un incident donné. Si la dernière version utilisable date d’avant la saisie de plusieurs sorties sous mémo, il faudra retrouver ces événements et les rapprocher. Le RTO, ou objectif de délai de reprise, décrit le temps visé pour retrouver un niveau de service convenu. Plus le délai est long, plus il faut organiser la gestion temporaire des réservations, des expéditions et de la facturation. Il s’agit d’objectifs, ni de performances constatées ni d’engagements du fournisseur par défaut.

Commencez par un incident précis. Pendant un salon, votre priorité peut être de connaître les pierres libres et les mémos en cours. Au moment de la clôture, les factures et les références de paiement peuvent devenir prioritaires. Indiquez, pour chaque situation, la première tâche à reprendre, la version minimum des données et la limite d’interruption. Une équipe qui peut consulter les fiches mais pas reconnaître une pierre confiée à un acheteur n’a pas forcément retrouvé le niveau de service attendu.

Utilisez des horodatages comparables. Notez quand l’incident a été constaté, quand il a été déclaré, la date effective de la copie restaurée et le moment où l’équipe métier donne son accord. Si l’exercice ignore la période pendant laquelle l’entreprise attend une réponse, il ne mesure pas le délai opérationnel complet. À l’inverse, ne confondez pas le moment de la création d’un export avec le moment de la dernière transaction qu’il couvre. Gardez une trace des limites du test, notamment du volume et du type d’incident retenus.

## Examiner les sauvegardes en fonction du scénario

Une perte de poste de travail, un effacement accidentel, un incident sur la base et l’indisponibilité d’une intégration ne sollicitent pas forcément la même sauvegarde. Demandez quels éléments sont couverts selon les variantes : données actives, historiques, documents, configurations, journaux ou liens vers des fichiers stockés ailleurs. Si l’équipe attend la récupération d’un seul mémo sans revenir à une ancienne version de toutes les fiches, demandez quelles possibilités le fournisseur propose réellement. Ne faites pas d’une opération possible dans un autre produit une exigence supposée satisfaite.

Pour un repère indépendant, les [recommandations de la CISA sur les rançongiciels](https://www.cisa.gov/sites/default/files/publications/Ransomware_Executive_One-Pager_and_Technical_Document-FINAL.pdf) encouragent à protéger les sauvegardes, à en vérifier l’intégrité et à tester leur restauration. Appliquez cette distinction au périmètre exploité : demandez avec quels droits la copie est accessible, qui peut demander une récupération et qui vérifie le résultat. Si une application est opérée par un prestataire, la façon appropriée d’évaluer ces mesures peut être un exercice assisté et une preuve fournie, non l’accès direct à l’infrastructure.

Gardez les données de test séparées. Un exercice sur les mêmes fiches que celles utilisées pour vendre risquerait de toucher des disponibilités réelles, d’envoyer des notifications ou de rétablir des autorisations obsolètes. Préparez un environnement isolé et des exemples fictifs, ou des données convenablement minimisées et autorisées. Convenez aussi des acteurs qui reçoivent les fichiers, du moyen de remise et de la manière de nettoyer les copies de travail après validation.

## Vérifier l’export au-delà des lignes de stock

Un inventaire contient souvent des pierres simples, des lots et des ensembles. Il peut aussi porter des identifiants qui changent d’apparence à l’ouverture d’un CSV, notamment des zéros initiaux et des numéros longs. Comparez les valeurs et leur sens : poids en carats ou nombre de pierres, prix par carat ou prix total, devise, date ou heure et statut. Assurez-vous que les identifiants restent exploitables comme du texte lorsqu’ils servent de clés de liaison. Un export n’est portable que si l’équipe peut l’interpréter sans devoir deviner les conventions.

Un mémo ouvert doit rester relié aux pierres concernées et à sa référence, même si les lignes sont réparties dans des fichiers. Vérifiez aussi les références de factures, les mouvements antérieurs nécessaires à vos contrôles, les photographies et les rapports dont vous êtes autorisé à conserver une copie. Une URL peut pointer vers un fichier utile aujourd’hui et ne plus fonctionner après la clôture du compte. Demandez si la remise inclut les fichiers, les liens, un index, ou d’autres mécanismes. Faites examiner les relations par le collègue qui devra les retrouver dans un système distinct, pas seulement par la personne qui a préparé l’export.

Définissez deux critères distincts : le premier pour une simple liste de stock, le second pour une migration. Le second impose un contrôle des relations et des éléments indispensables à la reprise. Ne demandez pas pour autant une copie indifférenciée de toutes les traces : choisissez le périmètre métier, examinez les restrictions éventuelles et discutez de ce qui peut rester dans une archive lisible et protégée. La pertinence de chaque solution dépend de vos usages et des conditions écrites.

## Cas fictif EXIT-083 : 12 pierres ne font pas un dossier complet

Un négociant prépare un exercice avec 12 fiches de pierres, deux mémos sortants ouverts auxquels trois pierres sont liées et quatre fichiers, soit deux rapports de classement et deux photos. Le CSV d’inventaire du test contient bien les 12 pierres. Mais il ne permet ni de reconstituer les relations avec les deux mémos, ni de retrouver les quatre documents. L’équipe valide le décompte du stock et laisse la réversibilité en attente : une confirmation de quantité ne répond pas à la question posée par la sortie.

Dans un environnement de test isolé, l’acheteur demande quelles sorties complémentaires l’éditeur prend officiellement en charge. Il sollicite une correspondance entre les identifiants de pierres et de mémos, ainsi qu’un moyen autorisé de récupérer les fichiers de l’exercice. Après livraison, il compare les décomptes, reconstitue au moins un mémo à partir des clés et ouvre les rapports et les photos dont l’index annonce la présence. Il chronomètre la reprise jusqu’à ces vérifications. Aucune donnée commerciale réelle ni aucun identifiant de connexion n’est nécessaire pour prouver le principe.

Si une relation ou une catégorie de fichier manque toujours, l’équipe ne modifie pas la grille pour transformer un échec en réussite. Elle documente le manque, le travail manuel nécessaire et son risque. Elle peut accepter un autre mode de reprise, par exemple une archive sécurisée et une table de correspondance, seulement si celui-ci est validé pour le besoin réel. Sinon, le point bloque l’achat. Un export complet à ses propres fins ne devient pas une restauration testée, et une reconstruction de sortie ne mesure pas le délai d’un rétablissement sur la plateforme du fournisseur.

## Lire les modalités de départ avant la signature

Identifiez le canal de demande, les personnes habilitées à l’utiliser et le point de départ de la fenêtre de sortie. Demandez si certains formats, fichiers, travaux d’assistance ou volumes relèvent d’une option. Convenez aussi d’un délai cible de remise et d’une procédure si le premier lot ne passe pas les contrôles. Une période pendant laquelle on peut demander ses données n’est pas un délai de production garanti. Donnez un responsable à la demande, à la réception et au contrôle, surtout si les utilisateurs ont perdu l’accès au service ordinaire au moment du départ.

[Carat Logic](/fr) présente un stockage cloud chiffré et des sauvegardes automatiques. La [page consacrée au stock de diamants](/fr/features/diamond-inventory) décrit des exports de stock dont on peut choisir les colonnes. Ces descriptions ne fixent pas la cadence de sauvegarde, un délai de restauration, le périmètre d’un export relationnel, la remise des pièces jointes ou la possibilité d’une restauration en libre-service. Posez ces questions pour l’offre précise étudiée et faites-les confirmer.

La section 15 des [conditions de Carat Logic](/fr/terms) indique qu’après la fin de l’abonnement les données restent disponibles à l’export sur demande pendant 30 jours. Cette fenêtre n’est ni un délai de livraison annoncé ni un accès illimité. La [politique de confidentialité](/fr/privacy-policy) précise que des données supprimées peuvent rester temporairement dans les sauvegardes jusqu’à leur écrasement. Ne présentez donc pas la suppression comme instantanée sur chaque copie. Vérifiez les textes applicables à votre offre. Pour une première [démonstration Carat Logic](/fr/contact-us?tab=demo), apportez un scénario fictif et demandez quelles sorties et preuves pourraient être montrées.

## Préparer la réception et refaire le contrôle au bon moment

Gardez une copie du résultat de l’essai et un relevé des versions des formats utilisés. Lors d’un vrai départ, des fonctions peuvent avoir été ajoutées depuis l’achat. Une entreprise qui a commencé par vendre des pierres simples peut ensuite avoir utilisé les lots, les transactions en devises et les mémos à plusieurs lignes. Réexaminez à intervalles convenus la liste des catégories à emporter et essayez à nouveau les relations qui seraient coûteuses à reconstruire. Le propriétaire de cette liste doit pouvoir expliquer qui l’approuve et dans quel outil secondaire on la contrôle.

Avant un transfert réel, définissez une date de référence et la manière de traiter les mouvements survenus ensuite. Un registre provisoire des nouvelles transactions peut faciliter le rapprochement, à condition qu’il soit limité, approuvé et attribué. Convenez de la personne qui confirme les faits au retour à la normale. Sans cette étape, deux exports individuellement cohérents peuvent raconter des états de stock différents. Comparez un échantillon de l’historique ainsi que les objets encore ouverts, car ces derniers peuvent demander une action immédiate dès la reprise.

Enfin, indiquez dans le procès-verbal du test ce qui a été remis, reconstruit et laissé de côté. Mentionnez toute opération manuelle, le temps réellement passé et les hypothèses non éprouvées. Un acheteur peut accepter une récupération structurée de l’activité courante et une archive séparée pour l’historique. Il doit savoir à quel compromis il consent et pouvoir expliquer comment les équipes retrouveront une preuve après le changement de système.

## Questions fréquentes

### Une sauvegarde garantit-elle la récupération du stock ?

Non. Elle fournit un point de départ, sous réserve de son intégrité, de sa date et de son périmètre. Seul un exercice adapté montre si les opérations et relations attendues peuvent être récupérées.

### Quelle différence entre RPO et RTO ?

Le RPO concerne l’écart de données que l’entreprise souhaite pouvoir tolérer. Le RTO concerne la durée visée pour retrouver le service convenu après l’incident. Mesurez séparément les deux.

### Un CSV de stock suffit-il pour changer de logiciel ?

Pas forcément. Si vous devez reprendre les mémos, les transactions et les documents, testez les exports complémentaires et les clés qui relient les fichiers. Vérifiez le résultat dans un autre environnement.

### Que doit contenir un test de sortie ?

Un échantillon représentatif, des relations connues, des documents, des critères de réception et un résultat consigné. Faites intervenir un utilisateur qui devra retrouver les données à partir de la remise seule.

### Comment vérifier que les pièces jointes sont récupérables ?

Comparez l’index aux fichiers reçus, ouvrez un échantillon et assurez-vous que les fichiers peuvent être reliés à leur fiche. Ne confondez pas une adresse de consultation avec une copie remise.

### Les liens de fichiers restent-ils utilisables après la fermeture du compte ?

Cela dépend des modalités du service. Faites vérifier les droits, la durée et la procédure de remise. Une adresse qui fonctionne pendant le test n’est pas une promesse d’accès après clôture.

### La période de demande indique-t-elle quand l’export sera livré ?

Non. La fenêtre de demande et le délai de remise sont deux points différents. Demandez aussi ce qui se passe si une première remise est incomplète.

### La suppression rend-elle les anciennes sauvegardes immédiatement vides ?

Ce n’est pas une déduction possible. Demandez comment l’effacement, les sauvegardes résiduelles, les restaurations et les exceptions sont traités selon le contrat et la politique applicables.

### Qui doit décider si le test est concluant ?

Le responsable opérationnel vérifie les tâches et les relations utiles ; les personnes chargées de la sécurité et du contrat vérifient respectivement la remise et les engagements. Prévoyez une décision unique et attribuée.

### Carat Logic publie-t-il un délai précis de remise dans ses conditions ?

La section 15 mentionne une fenêtre de 30 jours après la fin de l’abonnement pendant laquelle l’export est disponible sur demande. Elle ne présente pas cette fenêtre comme un délai de remise garanti.
