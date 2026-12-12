## En résumé

Figez une version du stock de départ, comparez-la à un export du nouveau logiciel, puis justifiez les différences avant d’ouvrir les ventes et les flux. Le nombre de lignes et le poids total sont des repères, pas une preuve suffisante : un diamant peut toujours avoir le même poids tout en étant déclaré disponible alors qu’il est confié à un client. Vérifiez aussi les identifiants, la nature des diamants, leurs rapports, les statuts, la garde, la propriété et les unités commerciales.

Le rapprochement doit pouvoir être reproduit par une deuxième personne. Pour cela, gardez la valeur source, la règle qui l’a transformée, la valeur enregistrée et, en cas d’écart, la preuve qui explique la décision. Comparez les deux jeux de données à une même heure de référence. Sinon, une vente intervenue entre les deux exports se mêle aux anomalies d’import et devient difficile à distinguer.

## Figer la référence, pas nécessairement l’activité

Pour préparer la vérification, conservez une copie en lecture seule du classeur effectivement utilisé pour le stock à la date et à l’heure choisies. Identifiez les onglets actifs, les plages filtrées, les lignes calculées et les fichiers annexes qui changent le sens des lignes. Le classeur de référence est l’original de travail figé ; un CSV produit pour l’import n’en est qu’un extrait transformé. Si une formule produisait le poids commercial ou le prix de référence, gardez le document source et sa valeur au moment du gel pour pouvoir expliquer le résultat. Indiquez qui a tiré la copie et à quel fuseau horaire correspond l’heure enregistrée.

Une égalité entre exports n’est possible que si les deux couvrent le même état du stock. Si l’entreprise ne peut pas suspendre les opérations pendant la bascule, tenez un journal des mouvements depuis le gel : numéro interne, type d’opération, moment, rôle responsable et état du report dans la nouvelle base. Inscrivez-y aussi un retour de mémo ou une réservation annulée, pas seulement les entrées et les ventes. Appliquez chaque mouvement une fois, dans l’ordre utile, puis comparez de nouveau. Un mouvement autorisé doit être distingué d’une erreur de chargement.

Ce travail ne vise pas à refaire tout le planning de déploiement. Il répond à une question plus étroite : à la date du rapprochement, le logiciel représente-t-il les mêmes pierres, les mêmes lots et les mêmes situations commerciales que la source approuvée, compte tenu des mouvements enregistrés ? Définir cette question avant de commencer permet d’éviter que le nettoyage historique ou le choix de nouveaux statuts ne masque la vérification de l’import.

## Définir ce que l’on compte

Dans un inventaire de négoce, une ligne Excel ne correspond pas toujours à une pierre. Une ligne peut désigner un lot, un sous-total, une pierre présente dans un second onglet pour faciliter un suivi, ou un article vendu encore visible à titre historique. Décidez ce qui constitue un enregistrement logique de stock. Pour un lot géré comme une unité, comptez le lot comme un enregistrement et son poids une seule fois. Si vous gérez aussi des pierres individuellement à l’intérieur de certains lots, spécifiez si les lignes de détail sont des éléments de stock distincts ou des informations descriptives. Un total mêlant deux conventions peut sembler exact sans que les données soient exploitables.

Séparez les diamants naturels et les diamants de laboratoire lorsque la source permet de les distinguer. Ne transformez pas une valeur vide en catégorie naturelle. Préparez aussi un relevé par statut, par lieu de garde et, si les données le permettent, par propriétaire ou type de détention. Le nombre de pierres détenues pour compte propre et celui des articles reçus en consignation ne répondent pas à la même question. Le carat reste une mesure de poids, non un indicateur de propriété, de disponibilité ou de valeur.

Pour préparer les contrôles, faites une petite liste d’enregistrements de référence. Incluez un identifiant commençant par zéro, une pierre avec rapport et une sans rapport, un lot, un diamant de laboratoire, une pierre réservée et une pierre sortie sous mémo. Si l’équipe traite plusieurs devises, ajoutez un prix total et un prix au carat avec leur devise explicite. Ces cas servent à vérifier la correspondance entre colonnes avant de présenter le stock entier au logiciel. Ils doivent venir du périmètre effectivement migré ou, pour un environnement de démonstration, être clairement fictifs.

## Protéger les clés et les valeurs d’origine

Traitez les identifiants comme du texte, même s’ils se composent uniquement de chiffres. Une référence commençant par zéro peut changer si un tableur l’interprète comme un nombre ; une longue série de chiffres peut perdre en précision au cours d’une conversion. Vérifiez les valeurs dans le fichier d’origine et dans le fichier transmis, en plus de l’affichage à l’écran. Un format visuel qui rajoute des zéros ne reconstitue pas forcément la valeur telle qu’elle figurait avant une première conversion. Si la référence d’origine est déjà ambiguë, remontez à une source commerciale approuvée plutôt que de compléter le numéro au hasard.

Construisez une table de correspondance entre la clé d’origine et la clé cible. Conservez l’identifiant interne du stock et, lorsqu’il existe, le couple laboratoire et numéro de rapport dans des champs distincts. Un numéro de rapport seul ne suffit pas nécessairement à identifier un article dans un système qui réunit plusieurs laboratoires, lots et historiques. Inversement, deux lignes qui semblent répéter le même rapport ne sont pas automatiquement deux doublons à supprimer. Vérifiez d’abord la nature des lignes, leur historique et l’objet représenté. Pour un lot sans rapport individuel par pierre, n’inventez pas de numéros pour satisfaire une colonne obligatoire.

[Bureau de consultation des rapports GIA](https://www.gia.edu/report-check-landing) permet de comparer les informations d’un rapport avec les données de référence du GIA. Une correspondance aide à vérifier que les caractéristiques recopiées concordent avec celles du rapport. Elle ne démontre pas que la pierre physique présente dans un sachet est celle du rapport, que le vendeur en a le titre, ni que la pierre appartient à un lot particulier. Les contrôles documentaires et les contrôles d’identification ou de garde doivent rester distincts.

## Vérifier les transformations avant de charger tout le stock

Un fichier français peut écrire « 1,25 » dans une cellule, tandis que le fichier attendu utilise un point décimal. À l’inverse, une virgule peut aussi séparer des champs dans un CSV. Comparez la valeur enregistrée et son unité, pas seulement la forme de la cellule. Documentez le séparateur du fichier, l’encodage et le traitement des blancs. Contrôlez les poids agrégés à une précision convenue et ne laissez pas un arrondi d’affichage masquer une anomalie. Une valeur inconnue doit rester identifiable comme telle ; ce n’est pas systématiquement un zéro.

La même prudence vaut pour les prix. Gardez la devise, le montant et la base de prix dans des champs distincts. Un prix au carat ne doit pas devenir un prix total par simple renommage de colonne. Ne totalisez ni des prix au carat indépendants ni des montants exprimés dans différentes devises pour obtenir un chiffre censé valider la migration. Si votre organisation utilise un calcul de contrôle, faites-le porter sur un groupe homogène, avec une devise et une base définies. Faites préciser toute conversion attendue par le responsable des données commerciales ; elle ne doit pas apparaître sans explication entre l’export de départ et l’export d’arrivée.

Les statuts sont souvent les plus difficiles à transposer. Un onglet « chez client » peut signaler une sortie sous mémo sans signifier une vente. Une colonne « libre » peut être vide parce que la pierre est réservée ou parce que l’information n’a jamais été saisie. Demandez au responsable de chaque état de valider les correspondances. Pour les cas qui ne rentrent pas dans une règle générale, prévoyez un motif d’exception et une personne qui tranche. Mieux vaut bloquer une ligne mal comprise que d’annoncer une disponibilité qui ne correspond pas à la réalité.

| **Vérification** | **Point de départ** | **Critère après import** |
|---|---|---|
| Identifiants | Valeur brute, clé et type de ligne | La clé cible renvoie à un enregistrement et ne provoque pas de collision |
| Poids et structure | Carats, pierres seules, lots | Les totaux concordent par groupe à la précision retenue, sans double comptage |
| Statut et garde | Réservations, sortie sous mémo, site, détenteur | L’état concorde avec les justificatifs et les flux de vente l’interprètent correctement |
| Conditions commerciales | Devise, montant, prix total ou au carat | L’unité commerciale est intacte, sans conversion non justifiée |

## Cas fictif MIG-080 : un identifiant perdu et un statut trompeur

Le stock figé contient 120 enregistrements logiques : 112 pierres seules et 8 lots, pour un total de 108,46 ct. Le premier export obtenu après un import d’essai présente 119 enregistrements et 107,21 ct. En comparant la liste des clés et le poids associé à chacune, l’équipe trouve une pierre de 1,25 ct absente de l’export. Sa référence historique commençait par un zéro. Le fichier de préparation avait converti cette référence en nombre ; après conversion, elle entrait en collision avec une référence qui existait déjà. Le relevé des écarts permet de distinguer cette omission concrète d’une simple différence d’arrondi.

Un autre contrôle révèle une anomalie indépendante : un diamant de 0,74 ct est indiqué comme disponible alors qu’il est sorti sous mémo. Cette pierre figure dans les deux exports et contribue au même poids total. Réintégrer la pierre de 1,25 ct ne corrigerait donc pas le statut de l’autre diamant. L’équipe vérifie le justificatif de mémo et date le changement. Elle conserve l’état trouvé et l’état correct dans le registre de vérification, séparément de la correction de l’identifiant.

Avant de relancer un traitement, l’équipe vérifie ce que le premier essai a réellement créé. Elle corrige les règles de typage, ajuste la correspondance des clés et teste la correction sans charger aveuglément le même fichier dans une base où certaines lignes existent déjà. Un nouvel export indique 120 enregistrements et 108,46 ct. L’équipe vérifie ensuite les ventilations par catégorie, par statut et par garde. Une personne prépare le relevé et une deuxième examine les écarts corrigés ainsi que le justificatif de sortie. Les flux de vente ne sont ouverts qu’après cet accord. Les nombres illustrent une méthode, pas un seuil de tolérance à reprendre.

## Comparer dans les deux sens et consigner les écarts

Cherchez les identifiants du stock de départ absents de la cible, puis les identifiants cibles qui ne se rattachent à aucune ligne source autorisée. Comparez ensuite les champs pour les clés présentes des deux côtés. Un nouveau logiciel peut recoder un statut ou générer une nouvelle clé ; la différence est acceptable si la correspondance est justifiée, traçable et approuvée. En revanche, une ligne cible inexpliquée ne doit pas être laissée en stock au seul motif que le compte final correspond au total attendu.

Un registre simple comporte la référence du cas, la valeur source, la valeur cible, la conséquence et la personne chargée de vérifier la correction. Ajoutez la date et le justificatif de la décision. Évitez d’effacer un écart après correction : il est utile de voir ce que montrait le premier export, ce qui a changé et comment le second contrôle a confirmé le résultat. Un même identifiant peut avoir deux anomalies, comme un poids inversé et une devise absente ; enregistrer ces écarts séparément aide à vérifier que chacun a été traité.

Définissez à l’avance les anomalies qui empêchent de rouvrir un flux de vente. Une clé non résolue, une garde incompatible avec un mémo ou un prix dont la base est inconnue peuvent justifier une retenue selon votre procédure. Un changement descriptif validé n’a pas nécessairement les mêmes conséquences. Si l’entreprise autorise la mise à disposition d’un sous-ensemble, identifiez précisément quelles lignes restent retenues et empêchez la publication d’une disponibilité incertaine. La signature finale doit porter sur le périmètre contrôlé, pas sur une promesse générale que toute donnée historique est correcte.

## Tester Carat Logic avec des cas représentatifs

La page [gestion du stock de diamants de Carat Logic](/fr/features/diamond-inventory) décrit un import CSV avec mise en correspondance des colonnes, ainsi que des fonctions liées aux caractéristiques, à la disponibilité et aux exports avec choix de colonnes. Conservez votre classeur d’origine et construisez un CSV préparé pour la correspondance. Ces fonctions ne signifient pas que le logiciel reprend nativement n’importe quel XLSX, tous les historiques de mémo ou toutes les images d’un ancien fichier. Elles ne remplacent pas la décision sur une collision, la vérification physique ni le rapprochement commercial.

Pour une [démonstration de Carat Logic](/fr/contact-us?tab=demo), utilisez quelques lignes fictives inspirées de MIG-080. Vérifiez qu’un identifiant à zéro initial garde sa valeur, qu’un lot ne se superpose pas à ses détails, et que l’export vous laisse contrôler le statut d’une pierre sortie sous mémo. Demandez quel fichier permettrait à une seconde personne de reproduire le rapprochement. Ces vérifications sont plus instructives qu’un essai avec des données toutes au même format.

## Questions fréquentes

### Pourquoi le même nombre de lignes ne valide-t-il pas l’import ?

Une ligne absente peut être compensée par un doublon. Et même si toutes les clés sont présentes, un statut ou une devise peut avoir changé. Vérifiez les clés dans les deux sens et comparez les champs critiques.

### Quel fichier garder comme référence ?

Gardez le classeur de travail figé à la date de référence, accompagné de tout extrait CSV et de la correspondance des champs. Le CSV ne conserve pas forcément les onglets, formules et conventions de départ.

### Comment protéger les zéros initiaux ?

Traitez la référence comme du texte dans tout le trajet, puis vérifiez la valeur brute et la valeur exportée. N’ajoutez pas de zéro par déduction si la référence d’origine est incertaine.

### Faut-il compter chaque diamant d’un lot sur une ligne ?

Cela dépend de ce que le lot représente dans votre gestion. Lorsqu’il s’agit d’un seul enregistrement de stock, comptez-le une fois et évitez de totaliser à nouveau ses détails descriptifs.

### Un résultat GIA Report Check confirme-t-il la pierre physique ?

Non. Le service compare les informations du rapport aux données de référence du GIA. Il ne confirme ni l’identité de la pierre présentée, ni sa garde, ni la propriété.

### Comment rapprocher les pierres sorties sous mémo ?

Comparez leur statut et leur garde aux justificatifs correspondants. Une pierre peut rester dans le stock suivi tout en étant indisponible à la vente immédiate.

### Comment vérifier des prix exprimés dans plusieurs devises ?

Comparez les montants et leurs devises par ligne, ainsi que leur base : prix total ou prix au carat. Ne validez pas la migration avec un total mélangeant devises et bases.

### Que faire des ventes pendant le gel de référence ?

Si les opérations se poursuivent, enregistrez les mouvements après le gel et rapprochez-les d’un seul report dans la cible. Comparez ensuite les deux jeux de données à un point de référence commun.

### Peut-on réimporter tout le CSV pour corriger une erreur ?

Pas avant de savoir ce que le premier import a créé et comment le logiciel traite une clé déjà présente. Testez le correctif dans un périmètre contrôlé et produisez un nouvel export.

### Qui donne l’accord pour remettre les flux en service ?

Appliquez votre procédure d’approbation. Dans le cas illustré, une personne présente les écarts et une autre vérifie les données et autorise la remise en service pour le périmètre contrôlé.
