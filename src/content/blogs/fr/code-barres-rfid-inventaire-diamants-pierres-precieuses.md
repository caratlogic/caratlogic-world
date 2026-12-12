## Résumé

Choisissez le code-barres si vous voulez contrôler chaque sachet au moment de la lecture et que ce passage unitaire reste compatible avec votre cadence. Testez la RFID si vous comptez souvent des plateaux denses et que vous pouvez délimiter une zone de lecture fiable. Pour trancher, comptez deux fois la même liste de sachets, comparez les identifiants attendus et réellement lus, puis chronométrez le travail jusqu’à la résolution des écarts. Une lecture confirme qu’un identifiant a été détecté. Elle ne prouve pas que l’étiquette est sur le bon sachet ni que le nombre de pierres et leur poids en carats sont exacts.

## Choisir en fonction du contrôle, pas de la vitesse annoncée

Sur une table de négoce, un lecteur peut afficher 120 enregistrements en quelques minutes. Ce nombre ne dit pas encore si les 120 sachets attendus ont été retrouvés. Un sachet a pu passer deux fois devant le scanner. Une radio-étiquette a pu être détectée dans le plateau voisin. Et si deux étiquettes ont été échangées, les deux identifiants attendus seront là malgré une erreur d’affectation. La bonne question n’est donc pas « combien d’objets l’appareil lit-il à la minute ? », mais « combien de temps faut-il pour établir quels sachets sont réellement présents et expliquer les écarts ? ».

L’inventaire des diamants et des pierres précieuses a une particularité : le support que vous scannez n’est pas nécessairement la pièce que vous vendez. Une enveloppe peut correspondre à une pierre certifiée, à un assortiment ou à un lot défini par un nombre de pierres et un poids total. Une équipe qui teste deux méthodes sans définir cette unité risque de comparer le nombre de lignes du logiciel avec le nombre de pierres physiques. Le résultat ne permet pas de choisir un équipement.

Avant de modifier le matériel, écrivez donc ce qu’une clôture acceptable exige. Par exemple : liste de départ datée, références retrouvées, exceptions expliquées et second contrôle des sachets qui présentent un risque d’erreur d’identité. Si un écart reste ouvert, il doit être visible, affecté à un responsable et ne pas être présenté comme résolu. Les deux méthodes doivent respecter le même niveau de vérification.

## Ce qu’un code-barres et une radio-étiquette permettent de lire

Un code-barres, linéaire ou bidimensionnel, se lit optiquement. Le lecteur doit pouvoir voir correctement le symbole. Avec des pochettes isolées, des étiquettes bien imprimées et un espace pour séparer les sachets traités des autres, cette contrainte peut être utile : chaque passage correspond à une manipulation choisie. Elle devient coûteuse quand les sachets doivent être tirés de plusieurs rangées, retournés ou déplacés pour rendre leur code accessible. Un pli, une impression pâle ou un mauvais contraste peut demander une nouvelle lecture, voire une résolution manuelle.

La RFID est une famille de technologies. Pour cette comparaison, l’option de lecture groupée est la RFID UHF passive de type RAIN, et non n’importe quel badge de proximité. Un lecteur adapté récupère des identifiants par radio, sans avoir à viser visuellement chaque étiquette. [GS1 explique cette différence pour les inventaires](https://support.gs1.org/support/solutions/articles/43000734236-what-are-the-advantages-of-rain-rfid-for-inventory-). La possibilité de capter plusieurs identifiants ne veut pas dire que chaque sachet d’un plateau sera détecté, ni que seules les pochettes du plateau seront lues.

La zone radio ne s’arrête pas au bord d’un tapis de comptage. La densité des étiquettes, leur orientation, les accessoires et les surfaces métalliques peuvent changer le résultat. [GS1 donne des repères sur le métal et les liquides](https://support.gs1.org/support/solutions/articles/43000734154-does-rfid-work-around-metal-and-water-) et propose des [configurations de test pour les objets étiquetés](https://ref.gs1.org/guidelines/tipp/test-configuration/). Le fabricant Impinj décrit également le problème des [lectures en dehors de la zone visée](https://www.impinj.com/about-us/news-room/2025/impinj-expands-gen2x-to-unlock-new-enterprise-rain). Ce sont des raisons de tester votre propre poste avec son coffre et ses plateaux habituels, non de supposer une distance de lecture ou un taux de détection universels.

| **Critère** | **Code-barres** | **RFID UHF passive** |
|---|---|---|
| Mode de capture | Visée optique, passage sachet par sachet dans ce pilote | Détection radio de plusieurs étiquettes dans la zone |
| Point fort | Lecture volontaire, associée au sachet que l’opérateur manipule | Moins de manipulations lorsque le plateau est adapté |
| Écart typique à tester | Code masqué, abîmé ou lu deux fois | Étiquette non détectée, lectures répétées ou lecture du plateau voisin |
| Vérification indépendante | Contrôle du sachet et de son contenu selon le protocole | Même contrôle, même si toutes les références attendues apparaissent |
| Équipement | Lecteur optique, impression, étiquettes compatibles | Lecteur et étiquettes compatibles, zone et paramétrage testés |

## Une fiche de stock, deux moyens de la retrouver

L’identifiant interne représente l’unité à contrôler. Le code imprimé et la référence RFID en sont des points d’accès. Les deux doivent renvoyer à la même fiche. Au moment de l’étiquetage, vérifiez que le support imprimé, la radio-étiquette et la référence lisible par une personne correspondent bien au même sachet. Si le lecteur RFID ne détecte pas la pochette, vous devez pouvoir contrôler son code-barres en secours sans faire apparaître une deuxième ligne de stock. Même principe quand une étiquette est remplacée : contrôlez la nouvelle association, retirez l’ancienne et gardez l’historique du remplacement.

Un code de référence produit qui désigne un modèle n’identifie pas automatiquement chaque exemplaire. Si votre activité utilise des identifiants GS1, la [distinction entre identification et sérialisation](https://support.gs1.org/support/solutions/articles/43000734238-how-does-serialisation-differ-from-unique-identification-in-the-gs1-system-) aide à comprendre pourquoi un identifiant individuel est nécessaire dans certains aménagements. Cela ne veut pas dire qu’un négociant doit remplacer son référentiel interne, ni que son logiciel prend en charge tout encodage GS1. Vérifiez l’interopérabilité attendue avant de définir les étiquettes et les lecteurs.

Si une enveloppe contient plusieurs pierres, sa présence et son contenu doivent rester deux contrôles distincts. À la réception d’un lot, l’équipe peut par exemple enregistrer le sachet, son scellé, le nombre de pièces et le poids total selon sa procédure. Au comptage, la lecture peut établir que la référence se trouve dans le poste contrôlé. Elle ne pèse pas le lot et ne vérifie pas les pierres. Si vous divisez le lot, mettez à jour les nouvelles fiches et leur lien avec le lot initial avant d’imprimer ou d’associer de nouvelles étiquettes.

## Préparer un pilote qui ressemble à un vrai inventaire

Extrayez une seule liste de départ. Pour ce pilote, elle contient **120 sachets attendus**, chacun repéré par un identifiant distinct. Indiquez le coffre ou la zone, les plateaux, les catégories ou propriétaires concernés et l’heure de coupure des mouvements. Utilisez la même liste pour les deux essais. Si une livraison ou un transfert intervient après la coupure, consignez-le à part et faites le rapprochement selon la même règle. Ne supprimez pas une ligne de la liste initiale pour obtenir un meilleur résultat.

Installez une disposition réaliste : nombre habituel de sachets par plateau, enveloppes de matières variées et accessoires utilisés au poste. Gardez à proximité un sachet de test dont l’identifiant ne figure pas dans le périmètre, afin de voir si la lecture radio déborde de la zone. Préparez, avec du matériel de test, une étiquette optique difficile à lire, une orientation RFID défavorable et une erreur d’association entre sachet et étiquette. Faites valider les scénarios par la personne chargée de superviser le pilote. N’introduisez pas ces anomalies sur des biens réels disponibles à la vente.

Fixez également une règle de chronométrage. Lancez le relevé quand l’opérateur commence le travail prévu, pas après l’installation difficile ou la séparation des plateaux. Marquez la fin du relevé initial puis la fin des reprises et de la revue. Incluez ces reprises au total. Si deux personnes travaillent en même temps, conservez le temps écoulé et les minutes-personnes : vingt minutes à deux représentent quarante minutes-personnes. Les deux mesures répondent à des questions différentes, coût de main-d’œuvre d’un côté et disponibilité du poste de l’autre.

Alternez l’ordre des méthodes quand vous répétez le test. Si la première équipe commence par le code-barres et remet les plateaux en ordre en réglant les écarts, le passage RFID peut profiter de ce rangement. Remettez le scénario de départ en place ou répartissez des ensembles équivalents. Faites ensuite passer un autre opérateur, avec les mêmes consignes. Un résultat rapide obtenu une seule fois par la personne qui a configuré le matériel n’est pas une mesure de votre cadence ordinaire.

## Exemple : deux écrans affichent 120, aucun ne clôt le comptage

Au premier passage au code-barres, l’opérateur déclenche **120 événements de lecture**. Parmi eux, un sachet est scanné deux fois et un code illisible n’a pas été capté. En dédoublonnant les événements de cette session, on obtient **119 identifiants attendus distincts**, aucun identifiant hors périmètre et **un attendu manquant**.

Au premier passage RFID, le lecteur relève **120 identifiants distincts** après dédoublonnage de ses lectures répétées. Il enregistre **119 identifiants attendus** et **un identifiant provenant du plateau voisin**. Un identifiant attendu est donc toujours manquant. Dans les deux cas, le taux de correspondance initial est **119 ÷ 120 = 99,17 %**, à deux décimales. Les deux nombres égaux à 120 ne mesurent pas la même chose : événements bruts pour le code-barres, identifiants distincts pour la RFID. Ni l’un ni l’autre n’est le nombre de sachets attendus retrouvés.

Le plateau voisin n’annule pas la référence manquante. Écartez l’identifiant hors périmètre dans le résultat expliqué, tout en le conservant dans le relevé brut. Recherchez séparément le sachet attendu. Pour la radio, vérifiez sa présence par un contrôle dirigé et testez à nouveau l’isolation du poste. Pour le code-barres, lisez la référence écrite, rapprochez-la de la fiche et remplacez le support défectueux selon la procédure approuvée. Ne créez pas un second article pour le même sachet.

Conservez aussi le résultat du contrôle d’identité. Dans une variante du pilote, deux étiquettes sont assignées aux mauvais sachets. Tous les identifiants peuvent être lus et pourtant les deux fiches ne correspondent pas aux bons objets. Ce cas se résout grâce aux références contrôlables indépendamment des étiquettes, à la chaîne de garde et aux vérifications de contenu prévues. Si l’équipe ne peut pas établir l’identité, elle laisse le doute visible et met le sachet concerné à l’écart selon sa procédure.

| **Mesure du pilote, à recopier** | **Code-barres** | **RFID** |
|---|---|---|
| Identifiants attendus au début | 120 | 120 |
| Attendus uniques au premier passage | 119 | 119 |
| Attendus manquants au premier passage | 1 | 1 |
| Identifiants hors périmètre | 0 | 1 |
| Relevé avant contrôle des écarts | 120 événements dont 1 doublon | 120 identifiants uniques dont 1 hors zone |
| Taux de correspondance initial | 99,17 % | 99,17 % |
| Temps de capture dans l’exemple | 32 min | 6 min |
| Temps de traitement des écarts | 4 min | 11 min |
| Temps total jusqu’à la clôture | 36 min | 17 min |
| Identité ou contenu non résolus à la clôture | À renseigner après contrôle | À renseigner après contrôle |
| Conclusion et validation | Motif, responsable, date | Motif, responsable, date |

Pour votre propre grille, archivez aussi la référence de la liste initiale, le poste, l’opérateur, la version du matériel ou du profil utilisé et la preuve de clôture. Dans les temps fictifs ci-dessus, la RFID épargne **19 minutes sur 36**, soit **52,8 %** après arrondi. Le gain de lecture était de 26 minutes, mais le traitement des écarts a pris 7 minutes de plus. Cette différence montre l’intérêt de chronométrer les deux étapes. Elle ne constitue ni un objectif à promettre ni un rendement mesuré chez Carat Logic.

## Décider avec le coût complet et les exceptions

Dans un petit stock sensible, le code-barres peut rester le meilleur choix si les sachets sont facilement accessibles et que l’opérateur doit de toute façon inspecter chacun d’entre eux. Si l’équipe passe beaucoup de temps à sortir puis à remettre des lots correctement étiquetés, la lecture groupée mérite un test. Une configuration mixte peut avoir du sens : RFID pour le premier passage, code-barres et contrôle manuel lorsqu’une référence manque ou qu’il faut vérifier le sachet présent. Mieux vaut un parcours de secours éprouvé qu’une obligation de forcer toute exception dans le même lecteur.

Prenez les minutes-personnes réellement économisées par comptage clôturé, convertissez-les en heures, multipliez-les par la fréquence annuelle et le coût horaire interne. Comparez ce montant aux lecteurs, à l’impression ou à l’encodage, au remplacement des étiquettes, à l’installation, à la formation et au support. Si le personnel passe moins de temps au scan mais qu’un superviseur doit traiter deux fois plus d’écarts, les économies sur le premier passage surestiment l’intérêt de la solution. Fixez le seuil de décision avant le test, avec un niveau d’écarts non résolus acceptable et le coût maximal envisagé.

Ne généralisez pas trop vite le résultat d’un plateau vide ou d’un coffre ouvert. Les tests de réception, de comptage et de reprise n’ont pas forcément lieu au même poste. Vérifiez les exigences et bandes radio applicables au lieu de déploiement avec le fournisseur pour le matériel effectivement utilisé. N’achetez pas sur la seule base d’une étiquette annoncée compatible ou d’un témoignage provenant d’un autre secteur. Demandez une répétition sur vos dimensions de sachet, avec vos routines de rangement et vos règles de sécurité.

## Quoi vérifier dans une démonstration Carat Logic ?

Les pages [Gestion des stocks de diamants](/fr/features/diamond-inventory) et [Gestion des stocks de pierres précieuses](/fr/features/gem-inventory) décrivent des sessions de contrôle par entrepôt, coffre, catégorie de stock ou propriété, avec lecture par code-barres ou RFID. Elles indiquent que la session distingue les fiches rapprochées, en attente et en écart, et qu’une différence de poids en carats peut figurer parmi les écarts d’un lot. La page consacrée aux diamants décrit aussi la génération d’étiquettes code-barres et QR personnalisables. Cela ne préjuge pas de la prise en charge de chaque modèle de lecteur, de son comportement sans connexion ni des possibilités d’export dans votre configuration.

Pour [réserver une démonstration Carat Logic](/fr/contact-us?tab=demo), préparez un exemple fictif : un identifiant attendu, un identifiant voisin qui ne doit pas être accepté, une lecture répétée, un sachet à contrôler manuellement et, si pertinent, un lot à peser séparément. Demandez où apparaissent les exceptions et comment reprendre une lecture sans ouvrir une nouvelle fiche. Vérifiez aussi la trace du contrôle et de sa validation. L’objectif est de voir si votre équipe pourra expliquer le résultat du comptage, pas simplement reproduire une animation de lecture rapide.

## Questions fréquentes

### Le code-barres ou la RFID est-il plus rapide pour un stock de gemmes ?

La RFID peut réduire le temps de capture en lisant plusieurs étiquettes, mais le gain total dépend de la zone, des étiquettes et des écarts. Comparez la durée jusqu’à la clôture avec des critères identiques.

### Un inventaire RFID exige-t-il de déplacer tous les sachets ?

Pas toujours. La capture radio n’exige pas de visée optique, mais l’agencement du poste et le métal peuvent rendre certains sachets difficiles à lire. Testez la disposition utilisée en pratique.

### Que signifie une lecture RFID hors périmètre ?

Le lecteur a détecté une étiquette dont l’identifiant n’était pas attendu dans la zone comptée. Conservez l’événement, vérifiez sa provenance et ne l’utilisez pas pour compenser un attendu manquant.

### Comment calculer le taux de correspondance initial ?

Divisez les identifiants attendus distincts réellement lus par le nombre d’identifiants attendus au début. Avec 119 sur 120, le taux est de 99,17 %, qu’un identifiant voisin ou un doublon ait été enregistré ou non.

### Faut-il remplacer les codes-barres si on ajoute la RFID ?

Non. Vous pouvez garder un code optique en secours du lecteur radio, à condition que les deux références renvoient à une même fiche et que l’association puisse être contrôlée.

### La lecture confirme-t-elle le nombre et le poids des pierres ?

Non. Elle indique qu’un identifiant a été détecté. Vérifiez séparément le nombre de pièces ou le poids en carats chaque fois que le périmètre et la procédure d’inventaire l’exigent.

### Peut-on repérer une étiquette posée sur le mauvais sachet ?

Pas avec le seul rapprochement des identifiants. Un échange peut donner un total parfait. Prévoyez un contrôle indépendant de l’affectation entre fiche, sachet, justificatif et contenu.

### Comment traiter deux scans du même sachet ?

Gardez les deux événements dans l’historique, mais comptez une seule correspondance pour l’identifiant attendu dans le relevé. Examinez un doute sur deux étiquettes actives avant de conclure à un simple doublon de lecture.

### Le code QR est-il un type de RFID ?

Non. Le code QR est un symbole optique à deux dimensions. Il peut servir de support de secours à côté d’une étiquette RFID, avec une correspondance vers la même fiche.

### Quel résultat viser avant d’étendre un pilote RFID ?

Des essais répétés avec votre matériel, votre disposition et des opérateurs différents, des écarts expliqués et un temps total mesuré. Décidez avant de tester du coût et du niveau d’exception acceptables pour votre activité.
