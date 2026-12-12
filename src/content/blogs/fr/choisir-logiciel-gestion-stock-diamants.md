## Résumé

Pour choisir un logiciel de gestion de stock de diamants, faites rejouer vos opérations les plus difficiles avec les mêmes données chez chaque éditeur. Une démonstration utile doit permettre de retrouver une pierre sans ambiguïté, de vérifier qui en est propriétaire et où elle se trouve, puis de décider si elle peut être proposée à un acheteur. Elle doit aussi suivre un confié partiellement retourné, rattacher le coût à la bonne pierre et expliquer le solde d’une facture après encaissement. La présence d’une fonctionnalité dans un catalogue ne dit pas si elle tient dans ces situations.

Ce guide s’adresse aux diamantaires, grossistes et courtiers francophones qui évaluent un outil de négoce. Les douze questions couvrent les fiches pierre, les rapports de laboratoire, les lots, les dépôts, la tarification, les inventaires, la facturation, le partage de stock, les intégrations, les accès et le coût total. Chaque question contient un test à reproduire avec un jeu de données fictif ou anonymisé. Une grille pondérée permet ensuite de comparer plusieurs logiciels sans oublier les critères éliminatoires. Un éditeur doit notamment pouvoir prouver qu’un diamant déjà confié à un client n’est pas proposé comme libre à un autre, même si la pierre reste la propriété de votre entreprise.

## Quel problème le logiciel doit-il résoudre

Un atelier parisien vous demande un ovale naturel de 1,20 à 1,50 ct, de couleur G ou H et de pureté VS. La liste commerciale renvoie trois pierres. L’une est entre les mains d’un client à Anvers, la deuxième attend un rapprochement après un salon et la troisième a changé de prix dans un fichier que votre collègue n’a pas encore reçu. Un filtre performant retrouve les trois références en une seconde. La véritable question est de savoir laquelle vous pouvez engager, à quel prix et sur quelle preuve.

Un logiciel de stock pour diamantaires associe à une fiche pierre ses caractéristiques, son emplacement, son statut commercial et, selon l’outil, ses transactions. Un ERP ajoute généralement d’autres fonctions, comme les achats, la facturation ou la production, sans périmètre uniforme d’un éditeur à l’autre. Ne partez pas du nom de la catégorie : définissez les décisions que le système doit permettre à votre équipe de prendre, sans devoir appeler trois personnes ou consulter une feuille parallèle.

## 1. Chaque diamant a-t-il une identité stable

Un diamant suivi individuellement doit garder un identifiant interne stable, y compris lorsque son prix, son lieu de stockage ou le numéro de son rapport changent. Vérifiez les champs nécessaires à votre activité : naturel ou de laboratoire, forme, poids en carats, couleur, pureté, dimensions, taille lorsqu’elle est applicable, fluorescence, poli et symétrie. Une valeur inconnue doit rester indéterminée plutôt que d’être remplacée automatiquement par une valeur qui ressemble à un grade.

Distinguez poids et quantité. Un carat métrique correspond à 200 milligrammes ; un lot de 5,00 ct ne contient pas forcément cinq pierres. Vérifiez aussi que le fichier d’import francophone interprète correctement « 1,25 » et qu’une référence comportant des zéros initiaux n’est pas convertie en nombre. Ces erreurs discrètes peuvent déformer un catalogue et se propager jusque dans une offre client.

**Test en démonstration.** Créez deux ovales de 1,25 ct présentant des rapports et des coûts différents. Filtrez par poids et forme, puis par référence interne. Réimportez une correction sur un seul diamant et vérifiez que l’autre fiche n’a pas changé.

## 2. Comment le rapport de laboratoire reste-t-il lié à la bonne pierre

Enregistrez le laboratoire émetteur et le numéro de rapport à côté de l’identifiant interne. Le numéro seul ne devrait pas être la clé de votre stock. Si une pierre repasse au laboratoire après une retaille, le vendeur doit pouvoir retrouver l’ancien et le nouveau rapport ainsi que les transactions antérieures. Vérifiez également la conduite à tenir en cas de document manquant ou d’une association douteuse.

Le service [GIA Report Check](https://www.gia.edu/report-check-landing) sert à comparer les données d’un rapport avec celles enregistrées par le GIA. Une concordance ne démontre pas, à elle seule, que la pierre dans la pochette est celle qui a été examinée. Votre procédure de réception reste responsable de ce rapprochement, avec les contrôles physiques adaptés. Les règles de partage des fichiers de laboratoire doivent aussi être respectées.

**Test en démonstration.** Importez une combinaison laboratoire/numéro déjà présente, une fiche sans rapport et une pierre dont le rapport a été remplacé. Demandez qui peut valider les exceptions et si l’historique reste consultable.

## 3. Les naturels, les diamants de laboratoire et les lots restent-ils distincts

La catégorie de la pierre doit être visible de la réception au devis, y compris dans les exports. Si vous négociez des diamants de laboratoire, vérifiez que la méthode de croissance peut être enregistrée lorsqu’elle est documentée, sans rendre obligatoire une information manquante. Pour des mêlées, lots ou paires appariées, rendez explicite ce que vous suivez : la pièce, le lot, le nombre de pierres, le poids global ou une combinaison de ces unités.

Exemple fictif : un lot homogène de 10,00 ct vous coûte 5 000 €. Après division sans perte, il reste deux sous-lots de 3,80 ct et 6,20 ct. Si une ventilation au carat reflète correctement le lot, le coût se répartit en 1 900 € et 3 100 €. Cette clé ne convient pas nécessairement à un lot mêlant des qualités différentes. Dans ce cas, définissez et documentez une base de répartition adaptée plutôt que de laisser l’outil appliquer une règle invisible.

**Test en démonstration.** Fractionnez le lot et vérifiez le total de 10,00 ct et 5 000 €. Essayez ensuite de proposer le lot parent à un acheteur : il ne doit plus être présenté comme disponible en plus des deux sous-lots.

## 4. Propriété, détention et disponibilité sont-elles séparées

Ces trois informations répondent à trois questions distinctes : à qui appartient la pierre, qui la détient et est-il permis de la proposer ? Une pierre qui vous appartient peut être au coffre d’un partenaire. Une autre, reçue d’un fournisseur, peut se trouver dans vos locaux sans être à vous. Une pierre présente et détenue peut, par ailleurs, être réservée pour une transaction en cours.

Dans un négoce qui travaille entre plusieurs bureaux, un champ unique « en stock » ne suffit donc pas. Demandez quel statut porte une réservation, qui peut la lever et ce que l’acheteur voit pendant son maintien. Pour les pierres en copropriété, il faut aussi établir si le système peut conserver les informations nécessaires au partage de la transaction, sans présumer des droits de chaque partenaire.

**Test en démonstration.** Créez une pierre détenue et disponible, une pierre vous appartenant mais confiée à un acheteur et une pierre reçue d’un fournisseur. Comparez le résultat de la recherche commerciale avec l’état du stock propre et la liste des biens physiquement présents.

## 5. Les confiés entrants et sortants se rapprochent-ils après un retour partiel

Dans le négoce, un confié sortant ou Memo Out enregistre des pierres remises à une contrepartie selon des conditions convenues ; un confié entrant ou Memo In suit les pierres reçues. Les modalités de retour, de vente et de transfert de propriété dépendent de l’accord applicable. N’assimilez ni la sortie physique à une vente ni le retour à une disponibilité immédiate si la pierre doit être contrôlée.

Dans ce scénario fictif, votre stock propre comporte trois pierres de 2 500 €, 2 900 € et 3 100 € au coût, soit 8 500 €. Vous confiez les deux dernières. Le client renvoie celle qui coûte 2 900 € et achète l’autre pour 3 900 € hors taxe. Au départ, 6 000 € de coût sont entre ses mains. Après le contrôle du retour, la pierre à 2 900 € rejoint le disponible. La facture de 3 900 € et le coût de la pierre vendue, 3 100 €, donnent 800 € de bénéfice brut avant frais généraux, taxes et autres charges éventuelles. Il reste 5 400 € de stock propre au coût en l’absence d’autres mouvements. Si le client n’a rien payé, les 3 900 € constituent une créance et non de la trésorerie.

**Test en démonstration.** Lancez le confié, retournez une ligne et facturez l’autre sans ressaisie de la fiche. Vérifiez qu’un PDF et un écran de suivi ne racontent pas deux histoires différentes sur le restant dû, les pierres détenues et les échéances.

## 6. Le logiciel conserve-t-il le coût quand le prix change

Le prix d’achat, le coût avec frais attribuables, le prix demandé, le prix de référence et le prix réalisé sont des données différentes. Une baisse du tarif de vente ne doit pas effacer le montant investi. Demandez comment sont affectés les frais de transport, d’assurance, de laboratoire ou de retaille, et sur quelle base ils entrent dans la valorisation retenue. Faites valider cette base et le traitement des devises par votre conseiller comptable.

Supposons qu’un diamant de 1,40 ct coûte 3 500 €/ct, avec 140 € de frais directement affectés. Le coût retenu dans cet exemple est de 5 040 €. À 5 600 € hors taxe, le bénéfice brut est de 560 €. Il représente 10 % du prix de vente, contre environ 11,11 % du coût. Explicitez le dénominateur dans les rapports, surtout entre les équipes francophones où les intitulés de marge peuvent varier. Si vous utilisez un prix de référence sous licence, contrôlez sa date, sa devise et son périmètre. Une référence ne garantit pas le prix de la transaction.

**Test en démonstration.** Appliquez deux changements de prix, affectez un nouveau frais puis saisissez une vente remisée. Refaites le calcul à la main et vérifiez que l’historique du coût n’a pas été remplacé par le dernier prix affiché.

## 7. Peut-on expliquer un écart entre le coffre et le système

Un inventaire physique devrait partir d’un périmètre défini : coffre, établissement, voyage ou salon. La liste de contrôle doit faire apparaître les pochettes attendues, celles qui manquent et celles qui n’étaient pas prévues. Pour un lot, vous pouvez avoir besoin d’un contrôle de poids en plus du comptage. Pour des articles déplacés entre bureaux, la personne qui réceptionne doit pouvoir signaler un écart au lieu d’être forcée de confirmer l’envoi initial.

Un code-barres identifie une étiquette lue par un scanner. Avec un dispositif RFID compatible, la lecture peut se faire sans la même contrainte de visibilité directe. Ce choix dépend de vos équipements, du conditionnement et du contexte de lecture. Aucun des deux ne prouve le contenu de la pochette. Établissez des règles sur le réétiquetage et le traitement d’un tag inattendu avant de compter en production.

**Test en démonstration.** Préparez dix références attendues ; omettez-en une et ajoutez une pochette qui ne figure pas sur la liste. Simulez ensuite un transfert entre deux lieux. L’écart doit être visible et la réception pouvoir être confirmée indépendamment.

## 8. Le stock se réconcilie-t-il avec les devis et les règlements

Sur une vente de diamants, les équipes de stock, de vente et de finance devraient pouvoir suivre la même référence depuis le devis jusqu’à la facture et aux paiements. Les corrections et avoirs doivent préserver l’historique, sans rendre disponible une pierre qui n’est pas revenue. Si une entreprise règle plusieurs factures en un versement, demandez comment l’affectation est enregistrée et exportée.

Une facture fictive de 12 400 € sur laquelle 4 600 € ont été encaissés laisse 7 800 € à recouvrer en l’absence d’avoir ou d’autre ajustement. Ce solde doit être identique dans la fiche client et dans le suivi des créances. Pour une vente entre un négociant suisse facturant en CHF et un fournisseur en EUR, demandez aussi à voir la devise d’origine, le taux appliqué et sa date. Ne supposez pas que le suivi opérationnel remplace la comptabilité réglementaire.

**Test en démonstration.** Transformez un devis en facture, enregistrez un règlement partiel et créez un avoir selon votre processus. Comparez la disponibilité, le détail de la facture, l’historique et le restant dû.

## 9. Que voit réellement l’acheteur lorsque vous partagez le stock

Un acheteur professionnel doit pouvoir lire les caractéristiques, le rapport auquel vous êtes autorisé à donner accès et le prix convenu. Il n’a pas à voir votre coût, vos fournisseurs ni la marge interne. Contrôlez les fichiers, les liens de sélection et les droits du collaborateur qui les envoie. Un champ caché en écran interne peut encore se retrouver dans un export mal configuré.

Demandez comment un lien externe se comporte après une réservation ou un changement de prix. Certains systèmes reflètent les changements, d’autres gardent une photographie de l’offre. L’un ou l’autre peut convenir si le destinataire voit clairement la date, le statut et les conditions de validité, et si votre équipe sait quand retirer ou actualiser une sélection.

**Test en démonstration.** Partagez une sélection depuis un compte commercial. Ouvrez-la en tant qu’acheteur dans une session séparée. Testez le lien et le fichier téléchargé, puis réservez une pierre pour vérifier ce qui reste visible.

## 10. Comment sont gérées les connexions aux places de marché

Une intégration doit être évaluée par opération et non par logo. Identifiez la source qui fait foi, les champs échangés, le sens de la synchronisation, la fréquence et la gestion des rejets. Si deux plateformes présentent la même pierre, il faut savoir ce qui se passe lorsque l’une indique une réservation tandis que l’autre affiche encore un article disponible. Demandez qui reçoit l’alerte et comment corriger la fiche sans créer de doublon.

CaratLogic présente des connexions à Rapaport Trade/RapNet, VDB, Nivoda et IDEX sur son [site officiel](/fr). Il faut confirmer les flux disponibles, les éventuelles licences, les conditions d’accès et leur inclusion dans l’offre retenue. Les connexions d’e-facturation, comme Peppol lorsqu’elle est pertinente, doivent être évaluées indépendamment des places de marché. Demandez une validation spécifique à votre entreprise et à votre juridiction, sans extrapoler entre la France, la Belgique et la Suisse.

**Test en démonstration.** Dans un environnement autorisé, marquez une pierre comme réservée. Relevez le délai et le statut sur la destination, provoquez un rejet non destructif dans la démo et vérifiez ce que l’utilisateur peut faire pour le résoudre.

## 11. Qui peut consulter les coûts et les dossiers clients

Attribuez les accès aux tâches. Un commercial a besoin de répondre à une demande sans que tous les coûts, fournisseurs ou documents d’identification lui soient exposés. Demandez comment sont gérés les rôles, les départs, les journaux d’activité et les exports. Obtenez des réponses écrites sur les sauvegardes, les essais de restauration, la conservation, les conditions d’hébergement et les procédures d’incident. Une promesse générale de sécurité ne remplace pas ces engagements.

Si vous utilisez un module de connaissance client ou fournisseur (KYC), vérifiez quelles pièces sont collectées, qui les examine et comment les renouvellements sont traités. Un flux de collecte et de revue ne prouve pas une conformité réglementaire ni un filtrage automatique. Les exigences applicables dépendent de l’activité et du pays ; faites-les confirmer par vos spécialistes et ne donnez à la démonstration que des dossiers fictifs.

**Test en démonstration.** Connectez-vous avec un rôle ventes puis un rôle administrateur. Vérifiez la visibilité des coûts et des pièces sensibles, y compris dans les fichiers exportés. Demandez un exemple d’export autorisé et les conditions écrites de sortie.

## 12. Que coûtent le déploiement et la sortie

Comparez le coût total sur la durée envisagée : abonnement, utilisateurs, modules, accès API, intégrations, reprise des données, formation, matériel et assistance. Comparez des devis détaillés portant sur les mêmes périmètres et séparez les frais récurrents de la mise en service. Le tarif public de départ peut servir de repère ; il ne remplace pas un devis, notamment pour une équipe répartie entre bureaux ou plusieurs types de stock.

Par exemple, un abonnement fictif de 180 € par mois, un service de connexion à 40 € par mois et une migration ponctuelle de 900 € donnent 3 540 € la première année et 2 640 € par an ensuite, hors taxe et sans autre frais. Mesurez les éventuels gains sur vos tâches pendant un pilote, plutôt que de les déduire d’un argument commercial. Demandez également quels historiques sont exportables, dans quel format et avant quelle échéance lorsque le contrat prend fin.

**Test en démonstration.** Obtenez un devis pour votre configuration et un export d’essai. Vérifiez que l’export contient assez d’informations pour reconstituer les fiches, les transactions et les liens essentiels dans un autre système.

## Une grille pour décider après les démonstrations

Donnez 0 point à un flux absent ou non vérifié, 1 à un résultat qui exige un contournement bloquant, 2 à un flux qui fonctionne avec des limites acceptables et 3 à un flux démontré sans réserve importante. Pour chaque ligne, multipliez la note par son poids. Le maximum pondéré vaut 300. Divisez la somme par trois pour obtenir la note sur 100. À titre d’exemple, des notes de 3, 2, 2, 3, 1 et 2 dans l’ordre du tableau donnent 225 sur 300, soit 75 sur 100. La pondération est un modèle de travail, pas une norme du secteur.

| **Critère** | **Poids** | **Élément à contrôler** |
|---|---|---|
| Identité des pierres et rapports | 15 | Fiches distinctes, import, historique |
| Propriété, disponible et confiés | 25 | Trois états visibles et retour partiel |
| Inventaire physique et transferts | 15 | Écarts visibles, réception confirmée |
| Coût, factures et encaissements | 20 | Coût conservé, solde exact après règlement |
| Partage externe et intégrations | 10 | Champs privés masqués et rejet traçable |
| Accès, migration et coût total | 15 | Rôles, export exploitable et devis |

Fixez les critères éliminatoires avant de noter. Si votre entreprise prend régulièrement des pierres de fournisseurs en confié, l’incapacité de distinguer ces marchandises du stock propre peut éliminer une solution même très bien notée ailleurs. Faites participer l’équipe qui réceptionne, celle qui facture et une personne chargée du suivi des créances. Demandez une preuve ou une réponse écrite pour les cas restés ouverts.

## Évaluer CaratLogic à partir de vos propres flux

Le [module de stock de diamants CaratLogic](/fr/features/diamond-inventory) documente les fiches de diamants naturels et de laboratoire, les rapports, les importations CSV, les emplacements et les inventaires physiques. Les [opérations financières](/fr/features/invoicing-transactions) décrivent les confiés entrants et sortants, les retours partiels, les devis, les factures et l’enregistrement des paiements. Vérifiez en démonstration le périmètre exact des fonctions, la langue de l’interface, les modalités de support et les conditions du [tarif en vigueur](/fr/pricing).

Avant de [réserver une démonstration CaratLogic](/fr/contact-us?tab=demo), préparez un petit stock anonymisé, deux rapports fictifs, un confié partiellement retourné et une facture avec règlement partiel. Ajoutez un transfert et un export sans prix d’achat. Une bonne évaluation doit permettre à votre équipe d’expliquer chaque mouvement, de l’entrée d’une pierre jusqu’au règlement, sans reconstruire l’opération en dehors du système.

## Questions fréquentes

### Quel logiciel choisir pour une activité de diamantaire

Choisissez celui qui réussit vos tests de stock réel : identité, propriété, disponible, confiés, coûts, inventaires et ventes. Un logiciel de caisse destiné à une bijouterie peut suffire au détail, mais ne prouve pas qu’il traite correctement des pierres en confié ou des lots fractionnés.

### Peut-on débuter avec Excel

Oui, avec un petit stock et peu de mouvements, si les identifiants et l’historique sont maîtrisés. Si plusieurs personnes vendent le même stock, si les confiés se multiplient ou si les fichiers se contredisent, testez un système qui centralise les mises à jour et garde une trace des corrections.

### Quelle différence entre ERP et logiciel de gestion de stock

La gestion de stock suit les articles et leurs mouvements. Un ERP relie généralement ce suivi à d’autres opérations comme les ventes, les achats ou la production. Demandez la liste des modules du devis : le mot ERP ne garantit ni comptabilité complète ni connecteur particulier.

### Faut-il deux outils pour les naturels et les diamants de laboratoire

Pas nécessairement. Un seul outil convient s’il distingue les catégories dans les fiches, recherches, devis et exports. Vérifiez le périmètre de l’abonnement et testez les contrôles qui empêchent une confusion commerciale.

### Une fiche avec un numéro GIA authentifie-t-elle la pierre

Non. Report Check compare les données avec la base GIA. L’identification du diamant physique reste une opération distincte ; définissez les contrôles à réception avec les personnes qualifiées de votre équipe.

### Que faire d’une pierre dont le rapport change

Conservez l’identifiant interne et l’historique de la relation entre la pierre et ses rapports. Une retaille ou une nouvelle analyse ne justifie pas de supprimer l’ancienne référence liée à des transactions passées.

### Un confié peut-il faire l’objet d’un retour partiel

Oui, si votre accord et votre système le permettent. La pierre retournée et la pierre achetée doivent suivre des états différents, avec un contrôle de réception et une facture limitée aux éléments effectivement vendus.

### Comment suivre un diamant déposé chez un partenaire

Enregistrez séparément sa propriété, son lieu de détention et son état commercial. Assignez chaque transfert à un expéditeur et à un réceptionnaire, avec une exception visible si la remise physique n’a pas été confirmée.

### Le prix proposé peut-il changer sans modifier le coût

Oui. Le coût doit garder sa provenance et ses frais attribués, indépendamment du prix demandé. Demandez que l’outil conserve l’historique des prix et précise si un ratio est calculé sur le prix de vente ou sur le coût.

### Peut-on importer ses fiches depuis un fichier

Souvent oui ; CaratLogic documente l’import CSV avec correspondance des colonnes. Testez un échantillon contenant virgules décimales, références avec zéros, contreparties différentes et rapports manquants avant de reprendre tout le stock.

### La facturation intégrée remplace-t-elle le logiciel comptable

Pas nécessairement. Le suivi commercial de la vente et du paiement est distinct des obligations comptables et fiscales locales. Vérifiez les exports, intégrations nécessaires et exigences propres à votre organisation.

### Qu’apporter à une démonstration de logiciel pour diamantaires

Apportez un jeu de données anonymisé et quelques exceptions : une pierre sans rapport, un retour partiel, une facture partiellement payée et un écart d’inventaire. Examinez le résultat de ces opérations plutôt qu’une présentation de fonctionnalités.
