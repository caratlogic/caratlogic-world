## Résumé

Pour gérer un stock de pierres précieuses dans Excel, consacrez une ligne à chaque unité suivie : une pierre à l’unité, un lot indivis ou une paire conservée ensemble. Prévoyez des champs distincts pour le nombre de pierres, le poids total en carats, le propriétaire, le lieu de garde et la disponibilité commerciale. Une pierre chez un client peut encore vous appartenir ; une paire au coffre peut appartenir à un fournisseur et ne pas pouvoir être proposée. Copiez les tableaux ci-dessous, reliez-les par l’identifiant de stock, puis vérifiez les quatre totaux de l’exemple. Vous saurez si votre classeur sépare correctement le stock actif, le stock détenu en propre, les pierres présentes sur site et celles que vous pouvez proposer.

## Pourquoi une colonne « En stock » ne suffit pas

À l’ouverture du bureau, un acheteur demande une pierre que votre collègue croit avoir remise au coffre la veille. Le tableur dit qu’elle est « en stock ». Ce n’est pas forcément faux : elle peut appartenir à la société, figurer dans l’inventaire et se trouver encore chez le client qui l’examine. C’est surtout une réponse à la mauvaise question. Avant de communiquer un délai, il faut savoir qui a la garde physique de la pierre et si quelqu’un a autorisé sa remise en vente.

Le modèle distingue quatre questions. La fiche représente-t-elle une unité de stock actuelle ? La pierre vous appartient-elle ? Est-elle physiquement chez vous ? Pouvez-vous la proposer maintenant selon les conditions convenues et vos vérifications internes ? Ne choisissez pas un statut unique qui mélange ces réponses. Une valeur « chez le client » renseigne le lieu de garde ; elle ne dit rien, en elle-même, du transfert de propriété. De même, « au coffre » ne donne pas le droit de vendre une pierre confiée pour examen. Écrivez ces définitions dans un onglet « Règles » avant la première saisie, avec le nom de la personne habilitée à lever un blocage.

## Modèle Excel à copier : un identifiant de stock, plusieurs blocs

Créez un onglet principal « Stock », puis un onglet « Mouvements » et un onglet « Contrôles ». Copiez les tableaux d’exemple dans des zones provisoires, en conservant une colonne par en-tête. Assemblez ensuite les blocs sur l’identifiant de stock, et non sur la position des lignes. Si vous préférez les placer côte à côte, ne triez jamais un bloc indépendamment après assemblage. Convertissez la plage entière de l’onglet Stock en tableau Excel pour que filtres et formules portent sur les mêmes lignes. La colonne d’identifiants doit être au format texte avant la saisie ou le collage.

### Bloc identité : quel objet suit-on ?

| **ID stock** | **ID parent** | **Type d’unité** | **Fiche** |
|---|---|---|---|
| P-120 | — | Lot d’origine | Retirée |
| P-121 | P-120 | Lot restant | Active |
| S-122 | P-120 | Pierre à l’unité | Active |
| PAIR-123 | — | Paire intacte | Active |

Les tirets signalent ici des cellules à laisser vides, pas des identifiants à enregistrer. Retirez une fiche par changement d’état, sans la supprimer. P-120 conserve la référence d’origine et relie le lot restant et la pierre sortie à leur dossier de réception. En revanche, sa ligne n’ajoute plus de poids au stock courant. Une ligne correspond à ce qu’on veut suivre comme unité, pas forcément à ce qu’on peut compter entre deux doigts. Une paire intacte est une seule unité de suivi, mais elle représente deux pierres. Si chacune reçoit sa propre fiche, choisissez une seule base de comptage pour le récapitulatif. La fiche de paire peut servir de regroupement sans doubler les pièces ni les carats.

### Bloc quantité : combien de pierres et combien de carats ?

| **ID stock** | **Variété** | **Nombre de pierres** | **Poids total (ct)** |
|---|---|---|---|
| P-120 | Saphir | 6 | 7,80 |
| P-121 | Saphir | 5 | 6,50 |
| S-122 | Saphir | 1 | 1,30 |
| PAIR-123 | Saphir | 2 | 2,00 |

Saisissez des nombres, pas du texte comme « 6,50 ct ». L’unité appartient à l’en-tête. Dans un classeur paramétré en français, la virgule est souvent le séparateur décimal ; vérifiez que les valeurs collées sont bien reconnues comme des nombres. Si votre équipe échange des CSV avec des fournisseurs étrangers, testez aussi l’import de « 6.50 » avant de laisser Excel interpréter toute la colonne. Si le poids de chaque pierre d’une paire est connu, ajoutez-le dans une colonne dédiée pour chaque membre ou dans un tableau de composition lié. Ne déduisez pas deux poids de 1,00 ct du seul total de 2,00 ct.

### Bloc garde et disponibilité : que peut-on promettre au client ?

| **ID stock** | **Propriétaire** | **Lieu de garde** | **Disponibilité** |
|---|---|---|---|
| P-120 | Notre société | — | Hors stock courant |
| P-121 | Notre société | Coffre | Disponible |
| S-122 | Notre société | Chez un client | Non disponible |
| PAIR-123 | Fournisseur | Coffre | Bloquée pour examen |

Les quatre lignes sont fictives. Pour cet exemple, la société propose uniquement les unités actives présentes sur site qui ont obtenu leur validation commerciale. Certaines entreprises proposent des biens hors site sur engagement, ou des biens de tiers lorsque le contrat le permet. Ne copiez pas la règle de l’exemple sans indiquer vos propres conditions. Pour PAIR-123, la présence physique au coffre ne change ni la propriété ni l’autorisation : l’accord illustratif ne permet que l’examen et le justificatif de traitement est attendu.

### Bloc confiés : quel engagement suit-on et jusqu’à quand ?

| **ID stock** | **Sens du confié** | **Référence fictive** | **Retour attendu** |
|---|---|---|---|
| S-122 | Sortant | CS-122 | 04/12/2026 |
| PAIR-123 | Entrant | CE-123 | 07/12/2026 |

Complétez par « Contrepartie », « Date de remise », « Conditions autorisées » et « Responsable ». Les références de l’exemple ne sont pas des numéros de factures. Un confié, parfois désigné par le terme « mémo » dans le négoce, se suit ici dans le sens du déplacement convenu. Il n’est pas nécessairement une vente. Un lot peut revenir en deux fois : chaque retour mérite alors sa propre écriture dans le journal avec quantité, poids et référence, plutôt qu’un changement silencieux de la date initiale. Si une valeur est convenue sur le bordereau de confié, placez-la dans un champ séparé avec sa devise, distinct du coût du stock détenu en propre. Demandez à la comptabilité de valider l’usage de ces données dans ses propres états.

## Les quatre totaux qui valident le classeur

Le premier essai n’a pas besoin d’un millier de fiches. Les quatre lignes ci-dessus suffisent pour détecter un mélange entre propriété, garde et disponibilité. Appliquez le critère « Active » à chaque total de stock, puis ajoutez les filtres propres à chaque question. Comptez les pierres en additionnant la colonne de quantité, et non en comptant les lignes. Additionnez séparément les poids. Pour l’exemple, « Coffre » désigne le seul lieu sur site ; si vous avez plusieurs emplacements internes, ajoutez une colonne de classification « Sur site » plutôt que de chercher le nom du coffre dans du texte libre.

| **Indicateur à contrôler** | **Règle de l’exemple** | **Pierres** | **Total (ct)** |
|---|---|---|---|
| Stock actif | Fiche active | 8 | 9,80 |
| Stock en propre | Active et propriétaire « Notre société » | 6 | 7,80 |
| Stock physiquement sur site | Active et lieu « Coffre » | 7 | 8,50 |
| Stock disponible à la vente | Active, sur site et disponibilité « Disponible » | 5 | 6,50 |

Dans Excel, vous pouvez employer la fonction SOMME.SI.ENS pour chaque valeur filtrée. Pour obtenir le poids détenu en propre, par exemple, additionnez « Poids total (ct) » uniquement si « Fiche » vaut « Active » et « Propriétaire » vaut « Notre société ». Répétez la même logique sur « Nombre de pierres » pour obtenir la quantité. Si vous additionnez toutes les lignes sans filtre, le classeur renvoie 14 pierres pour 17,60 ct. Ce résultat inclut le lot P-120 déjà divisé. Le poids n’a pas disparu et il n’a pas augmenté : votre formule a simplement compté la même matière deux fois.

Testez ensuite un retour fictif de S-122. Consignez sa reprise dans Mouvements, vérifiez le sachet et enregistrez son retour au coffre. Placez la fiche en statut « Contrôle retour » tant que l’examen n’est pas terminé. Le total sur site passe à 8 pierres pour 9,80 ct ; le stock en propre reste à 6 pierres pour 7,80 ct, et le disponible reste à 5 pour 6,50 ct. Si votre responsable autorise ensuite la remise en vente, le disponible passe à 6 pour 7,80 ct. L’exercice est réussi seulement si le tableau sait enregistrer la reprise physique sans libérer la pierre au même instant.

## Traitement, origine et rapport : distinguer la déclaration de la preuve

Ajoutez des champs « Traitement déclaré », « Justificatif de traitement », « Origine déclarée », « Justificatif d’origine », « Laboratoire » et « Référence de rapport ». Si vous utilisez de nombreux documents par pierre, conservez leur historique dans une liste liée par l’ID stock. Saisissez la référence au format texte pour garder les zéros initiaux et les éventuels séparateurs. Un nom de fichier peut aider à retrouver un PDF ; il ne vous dit pas qui a confirmé la concordance du rapport avec la pierre physique.

Pour PAIR-123, indiquez que le justificatif de traitement est en attente. Ne remplacez pas cette mention par « non traité ». Une déclaration écrite du fournisseur, une absence d’indication d’un traitement précis dans un rapport et un champ non renseigné ne sont pas équivalents. Notez pour chaque document la date, l’émetteur et le périmètre de l’information. Si le rapport concerne une seule des deux pierres, ne propagez pas son contenu à l’ensemble de la paire. La référence doit permettre de retrouver ce qui a réellement été vérifié.

La [CIBJO](https://cibjo.org/dos-donts-guide/) recommande notamment de disposer de descriptions écrites précises à la réception, de distinguer le poids total des poids individuels et de communiquer clairement les traitements avant et au moment de la vente. Son guide professionnel n’est pas un avis sur vos obligations locales. Le [GIA](https://www.gia.edu/gem-lab-service/colored-stone-analysis-report-service) distingue le rapport d’identification du service qui peut donner un avis sur l’origine géographique lorsque cela est possible. Cet avis n’établit pas la chaîne d’approvisionnement. Prévoyez des champs séparés pour ne pas transformer une affirmation documentaire limitée en promesse commerciale plus large.

## Saisie, contrôle et export : les règles qui tiennent dans la durée

### Tenir un journal sans créer de stock à chaque mouvement

Dans « Mouvements », enregistrez une date et une heure, un ID de mouvement, l’ID stock, le type d’événement, le lieu de départ et d’arrivée, les pièces et carats concernés et la référence du justificatif. Le tableau Stock décrit la situation actuelle ; le journal explique comment on y est arrivé. Une remise à un client change la garde et éventuellement la disponibilité, mais ne nécessite pas une deuxième fiche stock pour la même pierre. Donnez à votre équipe une règle simple : avant de créer une fiche, rechercher l’identifiant sur le sachet et dans l’historique de réception.

### Encadrer le collage et les corrections

Utilisez les [règles de validation d’Excel](https://support.microsoft.com/en-us/excel/more-on-data-validation) pour la saisie des états, des types et des quantités. Les listes déroulantes harmonisent l’écriture, sans remplacer la revue d’un fichier collé. Dans « Contrôles », recherchez les doublons d’ID, les parents introuvables, les nombres enregistrés comme texte, les confiés sans bordereau et les unités disponibles alors que leur contrôle reste ouvert. Une fois les quatre lignes testées, collez volontairement une ligne erronée dans une copie de travail. Si aucune alerte ne remonte, votre contrôle n’est pas prêt.

Choisissez un circuit pour corriger une erreur : conserver l’entrée d’origine ou son historique, noter la correction, la dater et identifier la personne qui la confirme. Par exemple, un poids mal transcrit se corrige sur la fiche et se documente ; un retour se trace dans Mouvements sans annuler la remise initiale. Protéger les cellules de calcul réduit les retouches involontaires, mais cela ne dispense pas de définir qui a accès au fichier ni qui décide d’une mise en vente. En cas de désaccord, donnez la priorité au rapprochement avec l’objet et les pièces d’origine, pas au chiffre qui arrange le récapitulatif.

### Envoyer une liste d’offre, pas le fichier maître

L’acheteur a besoin de la référence d’offre, de la variété, du nombre de pierres, du poids pertinent, des dimensions si utiles, du prix et de sa devise, ainsi que des informations applicables sur le traitement, l’origine et les rapports. Il n’a pas besoin de votre coût d’achat, des coordonnées de votre fournisseur, des échanges sur le confié ou de l’emplacement précis du coffre. Exportez uniquement les champs autorisés dans un nouveau fichier, horodatez l’offre et vérifiez son contenu avant envoi. Masquer des colonnes dans le classeur maître ne supprime pas leur contenu. Examinez aussi les onglets, commentaires, formules et liens des fichiers destinés aux clients.

## Passer de l’exemple à votre prochain arrivage

Testez le modèle sur un seul arrivage et désignez la personne qui valide les données. Vérifiez à réception que le nombre de pierres et les carats correspondent, associez le justificatif, puis décidez de la disponibilité séparément. Faites lire les quatre totaux à une personne qui n’a pas saisi les fiches : elle doit pouvoir expliquer, avec ses propres mots, pourquoi le stock dans le coffre n’est pas le stock immédiatement proposable. Si elle ne le peut pas, corrigez d’abord les libellés ou la règle qui décide du total.

Carat Logic documente la gestion des pierres à l’unité, des lots, des paires assorties et des compositions, ainsi que des opérations de confié entrant et sortant. Le modèle présenté ici décrit un point de départ Excel ; ce n’est pas le format d’import du logiciel. Pour évaluer le flux sur vos propres cas, apportez des exemples anonymisés d’un lot, d’un confié et d’une paire lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo).

## Questions fréquentes

### Quelles colonnes sont indispensables dans un inventaire de pierres précieuses ?

Commencez par l’ID stock, le type d’unité, l’état de fiche, la variété, le nombre de pierres, le poids total en carats, le propriétaire, le lieu de garde et la disponibilité. Ajoutez les champs de traitement, d’origine, de rapport et de confié selon les données et pièces à conserver.

### Faut-il une ligne par pierre ou par lot ?

Une ligne par unité suivie. Si vous relevez les mouvements et fixez les offres au niveau du lot, une ligne peut porter la quantité et le poids total de ce lot. Créez une fiche individuelle lorsqu’une pierre doit être suivie séparément et reliez-la à sa fiche d’origine.

### Comment enregistrer une paire de pierres assorties ?

Conservez une ligne pour la paire si elle s’offre et se déplace ensemble. Indiquez deux pierres et leur poids total. Si chaque membre est identifié séparément, faites apparaître le lien avec la paire et choisissez la source qui alimente les totaux pour éviter le double comptage.

### Que faire du lot d’origine après une division ?

Conservez P-120 comme fiche retirée dans l’exemple. Ses deux nouvelles unités référencent l’ID parent. Seules leurs fiches actives entrent dans les totaux actuels. Vérifiez que la somme des quantités et poids obtenus correspond au lot d’origine ou qu’un écart mesuré est expliqué.

### Une pierre confiée à un client entre-t-elle encore dans mon stock ?

Dans l’exemple, S-122 appartient toujours au négociant et reste dans le total en propre. Elle est exclue du total physiquement sur site et du disponible. Appliquez les conditions de votre accord, et ne déduisez pas la propriété du seul mouvement physique.

### Puis-je proposer une pierre en confié entrant ?

Seulement si les conditions convenues et vos contrôles le permettent. PAIR-123 est reçue pour examen uniquement ; la paire reste bloquée même si elle est présente au coffre. Vérifiez l’accord et les justificatifs nécessaires avant de changer la disponibilité.

### Comment enregistrer un traitement inconnu ?

Indiquez l’état exact, par exemple « justificatif en attente », et notez qui doit faire le suivi. Ne déduisez pas l’absence de traitement d’une cellule vide. Si un rapport est présent, reprenez son périmètre et la formulation précise plutôt qu’une mention commerciale plus large.

### Un rapport avec une origine vaut-il preuve de provenance commerciale ?

Non. L’avis d’un laboratoire sur l’origine géographique et les pièces documentant la chaîne d’approvisionnement répondent à des questions différentes. Donnez à chacun sa propre source dans le classeur et ne communiquez que ce que vous pouvez étayer.

### Comment tester une formule sans toucher au stock réel ?

Copiez les quatre lignes fictives dans un classeur d’essai. Vérifiez d’abord les quatre totaux. Simulez le retour de S-122 avec maintien en contrôle : le poids sur site augmente de 1,30 ct, tandis que le poids disponible ne change pas.

### Puis-je utiliser ce modèle dans Google Sheets ?

Les en-têtes et les règles de comptage restent utilisables, mais vérifiez les formules, les paramètres régionaux et les listes de validation dans l’outil choisi. Refaites le test de base et le test de retour avant de reprendre les fichiers de production.

### Pourquoi séparer le prix de vente, le coût et la valeur de confié ?

Ils ne répondent pas à la même question. Le prix est ce que vous proposez, le coût concerne l’acquisition selon vos règles et la valeur de confié dépend de l’accord qui accompagne le bien. Indiquez une devise et une base unitaire explicite dans chaque champ.
