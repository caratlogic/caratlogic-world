## En bref

Donnez à chaque tarif une portée précise : acheteur ou groupe, pierres concernées, unité, devise, quantité minimale, période et conditions. Fixez ensuite l’ordre dans lequel comparer les règles qui correspondent au devis. Dans le cas fictif CP-048, l’accord nominatif d’Atelier A passe avant le tarif de groupe, mais seulement s’il s’applique exactement à la commande. Douze saphirs admissibles coûtent 185 EUR pièce, soit 2 220 EUR ; vingt saphirs le même jour coûtent 175 EUR pièce, soit 3 500 EUR. Après expiration de l’accord, la commande de vingt pierres revient à 3 700 EUR si le tarif de groupe est toujours valable. Un prix différent ne demande pas forcément une nouvelle remise : il peut simplement résulter d’un accord différent.

## Ce que doit résoudre une grille par client

Une grille de tarifs n’est utile que si deux personnes peuvent arriver au même prix à partir du même dossier. La vendeuse qui connaît l’acheteur depuis dix ans sait pourquoi il bénéficie de certaines conditions. Son collègue qui prépare un devis lundi matin a besoin de retrouver cet accord, de savoir à quelles pierres il s’applique et de constater qu’il n’a pas expiré. Le prix « habituel » retenu de mémoire ne donne aucune de ces garanties. Il peut correspondre à un ancien lot, à une quantité plus importante ou à une autre société du même groupe.

Séparez trois objets. Le **tarif standard** sert de base aux acheteurs et aux commandes sans condition spéciale. Le **tarif de groupe** s’applique aux clients admissibles qui remplissent ses conditions. Le **tarif nominatif** dépend d’un accord avec un acheteur précisément identifié. Une dérogation ponctuelle peut exister en dehors de ces trois objets, mais elle ne devient pas une nouvelle règle permanente à moins d’une décision distincte. Cette distinction rend le prix plus facile à expliquer au client et la prochaine vente plus facile à préparer.

Il est tentant de prendre systématiquement le prix le plus bas parmi toutes les lignes disponibles. Or une ligne peut être réservée à une autre société, à une autre période ou à une catégorie de pierres différente. Fixez d’abord l’admissibilité, puis la priorité. La [documentation Microsoft sur les groupes de prix clients](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-set-up-customer-price-groups) fournit un exemple de champs à examiner, dont le client ou le groupe, l’article, la quantité minimale et les dates. Elle décrit une autre solution : elle n’établit ni la règle de priorité de votre entreprise ni le comportement de Carat Logic.

## Décrire les conditions qui déterminent le prix

Commencez par identifier le cocontractant. Le nom commercial d’un atelier n’est pas forcément la société qui signe et paie. Un compte utilisé pour expédier des pierres à un point de vente peut aussi appartenir à une entité différente de celle qui bénéficie de l’accord. Consignez l’identifiant du client, ou le groupe et sa période de rattachement, dans la fiche tarifaire. Si deux filiales achètent séparément, ne transférez pas un tarif d’une filiale à l’autre sur la seule base du nom du groupe commercial.

Décrivez ensuite les pierres admissibles. Pour des saphirs calibrés, l’accord peut lier le prix à un code d’article et à une qualité homogène, et préciser si plusieurs calibrages ou variantes peuvent être regroupés. Pour des diamants uniques, il est souvent plus clair de rattacher le devis à chaque identifiant de pierre. Un même poids ou une apparence similaire ne garantit pas que deux diamants répondent aux mêmes conditions ; le prix peut dépendre notamment des caractéristiques, du rapport et de ce qui a été expressément approuvé. Une règle de groupe n’exige pas que toutes les pierres du catalogue soient interchangeables.

L’unité mérite une vérification distincte. Un prix en euros par pierre ne vaut pas un prix en euros par carat, même si les pierres du lot paraissent homogènes. Le nombre minimum s’exprime dans l’unité prévue par l’accord : pierres admissibles, poids ou lots, selon les termes convenus. Dès la définition de la règle, choisissez aussi une base de prix et une devise, et notez si les conditions de livraison ou de paiement sont identiques à celles du tarif de départ. Dans CP-048, toutes les règles portent sur le même grade, s’expriment en euros par pierre et se comparent hors taxes, à conditions de base identiques.

Enfin, choisissez l’événement qui détermine la période. Est-ce la date d’émission du devis, la date d’acceptation ou un autre événement défini par l’accord ? Distinguez cette date de la durée de validité d’un devis déjà émis. Précisez si les bornes sont incluses et qui tranche en cas d’écart entre l’accord et la fiche de prix. Ajoutez une source, un responsable, un statut de validation et un identifiant de version. Sans cela, une règle ayant la bonne date peut être un brouillon qu’aucun client n’a le droit d’utiliser.

## Cas CP-048 : un client, trois niveaux de prix

Le cas est fictif et porte sur un seul grade de saphirs calibrés, approuvé comme homogène. Le tarif de gros standard est de 200 EUR par pierre. Le tarif du groupe professionnel est de 185 EUR par pierre à partir de dix pierres admissibles. Atelier A, client juridiquement identifié et membre du groupe, dispose d’un accord à 175 EUR par pierre à partir de vingt pierres admissibles. Cet accord est autorisé du 1er au 30 novembre inclus. Les conditions correspondent à l’article, à la devise et à l’unité indiqués, et les réductions ne se cumulent pas.

L’ordre retenu pour cet exemple est le suivant : accord nominatif approuvé si toutes ses conditions sont remplies ; à défaut, groupe admissible ; sinon, standard. En cas de conflit entre deux accords au même niveau, la personne qui prépare le devis ne choisit pas sur la seule base du prix. Elle suspend la validation et fait examiner les règles qui se chevauchent. Il s’agit d’un choix de gouvernance fictif, pas d’un réglage par défaut d’un logiciel.

| **Commande** | **Règle applicable** | **Prix unitaire** | **Total hors taxes** |
|---|---|---|---|
| Atelier A, 12 pierres admissibles le 25 novembre | Groupe ; le seuil nominatif de 20 n’est pas atteint | 185 EUR | 2 220 EUR |
| Atelier A, 20 pierres admissibles le 25 novembre | Accord nominatif autorisé | 175 EUR | 3 500 EUR |
| Atelier A, 20 pierres admissibles le 1er décembre | Groupe, s’il reste valide ; accord expiré | 185 EUR | 3 700 EUR |
| Atelier A, 8 pierres admissibles | Standard ; seuils spéciaux non atteints | 200 EUR | 1 600 EUR |

Le devis de douze pierres ne passe pas au tarif nominatif au seul motif qu’il porte le nom d’Atelier A. Le client bénéficie du groupe parce qu’il remplit le seuil de dix, sans satisfaire celui de vingt. Sur la commande de vingt, l’accord à 175 EUR n’est pas une réduction supplémentaire à appliquer au prix de groupe : c’est le prix de la règle prioritaire. Le 1er décembre, le volume n’a pas changé mais la date a changé. Avant de confirmer 3 700 EUR, vérifiez que le groupe s’applique toujours à ce client et à ces pierres. Si le devis a été émis avant l’expiration et est encore valide, vérifiez séparément les engagements convenus sur ce devis.

Un autre client du même groupe peut obtenir 185 EUR avec vingt pierres admissibles, sans obtenir le prix de 175 EUR d’Atelier A. De même, une commande de vingt pierres de qualités différentes n’ouvre pas automatiquement droit à l’accord nominatif. Si seules douze correspondent au grade défini, comptez douze pour l’accord concerné, à moins que celui-ci ne prévoie expressément le mélange. Vous devrez alors déterminer séparément le prix des autres lignes selon leurs propres conditions.

## Éviter le cumul accidentel et les dérogations implicites

Inscrivez clairement si un tarif est un prix final applicable avant taxes, un prix de base sur lequel une réduction autorisée peut encore s’appliquer ou une réduction calculée par rapport à un tarif précis. Les formulations vagues provoquent des écarts difficiles à repérer. Si un devis reprend d’abord 175 EUR comme prix nominatif puis retranche une réduction réservée au groupe, l’acheteur obtient un résultat qui ne figure dans aucun accord du cas CP-048. Même avec une facture calculée correctement, la décision de départ reste fausse.

Séparez la demande de dérogation de la règle normale. Une personne peut demander une exception pour une commande documentée en expliquant la quantité, les conditions et le motif. L’autorisation, si elle est donnée, doit identifier la version du devis, la portée et la durée. N’appliquez pas cette exception aux ventes suivantes par simple copie. Lorsque le client demande un autre emballage, un délai différent ou une livraison assurée, vérifiez si le tarif approuvé présuppose des conditions différentes. Un prix ne se détache pas forcément des conditions qui le rendent applicable.

Prenez aussi en compte les modifications entre devis et commande. Si le client retire des pierres et passe de vingt à dix-neuf, le seuil nominatif initial peut ne plus correspondre au nouveau panier. Ne corrigez pas silencieusement un devis déjà transmis et n’appliquez pas sans contrôle le tarif de vingt pierres à une quantité différente. Préparez la nouvelle version et clarifiez la base applicable avec le responsable de l’accord, selon le statut du document et les engagements déjà pris.

## Organiser le contrôle avant publication d’un nouveau tarif

Avant activation, testez un volume juste en dessous du seuil, au seuil et au-dessus ; puis essayez la veille du début, le dernier jour et le lendemain de l’expiration. Testez un autre acheteur du groupe, un article non admissible et une commande mélangeant deux qualités. Pour CP-048, faites confirmer le résultat de la commande à douze et de celle à vingt, puis vérifiez le retour au groupe après expiration. Ajoutez un cas de chevauchement volontaire : le test est réussi non pas si le système choisit un prix arbitraire, mais si votre procédure bloque la validation et désigne le responsable qui doit trancher.

Fixez un responsable du renouvellement. Avant la fin de l’accord, comparez les termes approuvés avec la fiche active et demandez une décision plutôt qu’une reconduction automatique. Conservez la version expirée pour expliquer un ancien devis. Si l’accord est renouvelé avec de nouvelles conditions, ouvrez une version datée et contrôlez les périodes de recouvrement. Pour un compte qui n’appartient plus au groupe, vérifiez à quelle date ce changement prend effet et s’il touche la commande en cours. L’historique doit montrer ce qui était autorisé au moment pertinent, pas seulement la dernière règle disponible.

Pour un contrôle interne, partez de quelques devis effectivement émis. Sur chacun, un collègue devrait pouvoir retrouver l’acheteur exact, la date retenue, la pierre ou le grade, le seuil, la règle appliquée et le total. Si le devis est spécial, il devrait aussi retrouver l’autorisation sans lire des conversations éparses. Comparez ensuite le devis client à l’export interne. Le fichier envoyé au client présente son prix et ses conditions, pas les coûts de stock ni les accords d’autres acheteurs. Une grille qui facilite la préparation ne doit pas rendre ces informations visibles à des destinataires non autorisés.

Un prix admissible au regard de la grille ne prouve pas qu’il est rentable, ni qu’il faut l’accorder quel que soit le contexte. La finance ou le responsable désigné décide des contrôles de coût, de politique commerciale et de traitement fiscal nécessaires. N’utilisez pas un tarif client comme référence de valorisation du stock. Ne mesurez pas non plus la marge réelle avec un devis seul : ce dernier ne rend pas compte des conditions finalement facturées, des retours ou des coûts de la transaction.

Les pages [opérations financières](/fr/features/invoicing-transactions) et [inventaire de diamants](/fr/features/diamond-inventory) de Carat Logic présentent notamment les devis, remises et conditions, ainsi que les colonnes personnalisables et le contrôle d’accès à des informations sensibles comme le coût. Ces fonctionnalités ne prouvent pas que la configuration applique automatiquement les priorités et seuils décrits ici. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), apportez un exemple de grille et trois commandes limites. Demandez comment consigner la règle retenue, distinguer une dérogation, préserver l’historique de la version et limiter les champs de l’export client. Validez ce qui est géré dans l’outil et ce qui doit l’être par un contrôle distinct.

Un bon contrôle prévoit enfin une réponse simple aux données manquantes. Si l’identifiant du client ne correspond pas avec certitude à l’accord, n’appliquez pas son tarif par analogie. Si le prix standard n’est pas non plus documenté pour cette qualité, n’improvisez pas de prix de secours. Inscrivez la question dans le dossier du devis avec la personne chargée d’y répondre, puis reprenez le calcul une fois les conditions vérifiées. Une absence de règle est une information à traiter, pas un droit de décider à la place du responsable.

## Questions fréquentes

### Quelle différence entre un tarif de groupe et un tarif nominatif ?

Le premier couvre un groupe d’acheteurs admissibles ; le second est attribué à un acheteur précisément identifié. Pour les deux, vérifiez l’article, la période, la quantité et les autres conditions.

### Pourquoi Atelier A paie-t-il 185 EUR pour douze pierres ?

Douze dépasse le minimum de dix du groupe, mais n’atteint pas celui de vingt de l’accord nominatif. Le prix de groupe donne un total hors taxes de 2 220 EUR.

### Quel prix appliquer à vingt pierres le 25 novembre ?

Dans CP-048, l’accord nominatif valide s’applique à vingt saphirs admissibles. Vingt fois 175 EUR donnent 3 500 EUR hors taxes.

### Que se passe-t-il le 1er décembre ?

L’accord nominatif du cas a expiré. Si le groupe reste applicable, vingt pièces à 185 EUR donnent 3 700 EUR hors taxes sur la base de la date retenue dans l’exemple.

### Une commande de huit pierres bénéficie-t-elle encore du groupe ?

Non, pas dans CP-048. Le minimum du groupe est de dix. Huit unités au tarif standard de 200 EUR donnent 1 600 EUR hors taxes.

### Peut-on compter ensemble des grades différents ?

Uniquement si l’accord le prévoit. Sinon, comptez seulement les pierres qui satisfont les critères et vérifiez séparément les règles des autres lignes.

### Peut-on cumuler prix nominatif et remise de groupe ?

Pas dans l’exemple. Une autre politique pourrait l’autoriser explicitement, mais elle doit préciser le prix de départ et l’ordre de calcul pour éviter une réduction accidentelle.

### Qui décide entre deux règles qui se chevauchent ?

Le responsable désigné doit examiner les preuves et approuver la règle à retenir. Ne validez pas le devis avec un prix choisi arbitrairement tant que le conflit reste ouvert.

### Comment traiter les diamants uniques ?

Rattachez le prix au devis et à l’identifiant de chaque pierre lorsque les caractéristiques ne permettent pas de traiter les articles comme un lot homogène.

### Que doit voir l’acheteur sur le devis ?

L’acheteur doit pouvoir reconnaître les pierres, leurs quantités, son prix et les conditions qui lui sont proposées. N’exposez ni vos coûts internes ni les tarifs d’autres clients.
