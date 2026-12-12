## En bref

Une **balance âgée clients** classe les soldes encore dus à une date donnée selon le retard calculé à partir de l’échéance. Pour décider quoi faire, ajoutez au délai le montant restant, l’existence d’un litige et le résultat du dernier échange. Dans le cas fictif AR-044 au **30 novembre 2026**, quatre factures représentent **12 600 € ouverts**, dont **5 100 € échus** et **3 900 € échus non contestés**. Une dette de 900 € ancienne et liée à une promesse non tenue mérite un examen interne, tandis qu’un solde de 1 200 € contesté nécessite d’abord de retrouver une preuve de livraison. La plus grosse facture, de 7 500 €, n’est pas encore échue.

## Pourquoi une balance âgée n’est pas un ordre de relance

Le rapport indique ce qui reste dû et depuis combien de temps selon des règles de calcul explicites. Il ne dit pas à lui seul pourquoi un client n’a pas payé ni qui est le mieux placé pour agir. Dans le négoce de diamants, l’une des factures peut couvrir une livraison déjà acceptée, tandis qu’une autre fait l’objet d’un désaccord sur le contenu d’un colis. Deux montants qui figurent dans la même colonne de retard peuvent ainsi demander des démarches opposées.

Un tri par ancienneté révèle les lignes qui ne se résolvent pas. Un tri par montant aide à concentrer le temps de l’équipe. Ni l’un ni l’autre ne distingue une promesse de règlement manquée, une erreur d’affectation ou une échéance qui n’est pas passée. Le travail consiste à combiner ces repères puis à affecter une action vérifiable à une personne. À la prochaine revue, cette personne doit pouvoir dire ce qui a changé, sur quelle pièce elle s’appuie et quelle décision reste à prendre.

Une liste de factures n’est donc qu’un point de départ. Pour décider d’une relance, distinguez une ligne prête à être traitée d’une ligne à documenter. Un solde incontesté avec preuve de livraison et historique clair peut être confié au responsable du compte. Un autre peut rester échu tout en étant orienté vers la personne qui instruit une contestation. Faire disparaître cette seconde ligne masquerait l’exposition sans résoudre le désaccord.

## 1. Partir d’un état à une seule date d’arrêté

Fixez la date du rapport avant d’extraire les données. Dans cet article, la même date sert à déterminer quelles factures et écritures entrent dans le solde et à compter les jours de retard. La [documentation de Microsoft sur le rapport de balance âgée](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging) distingue ces deux paramètres et indique que le rapport peut notamment se baser sur la date d’échéance. Ici, les deux paramètres sont volontairement alignés pour répondre à une question simple : que restait-il dû et avec quel retard au jour retenu ?

Pour la relance, utilisez l’échéance justifiée et non la date d’émission de la facture. Une pièce émise tôt dans le mois peut encore être dans le délai convenu, tandis qu’une facture plus récente avec une échéance courte peut déjà être en retard. Conservez la source de l’échéance. Si elle a été modifiée, relevez l’accord qui le confirme et la date de cette modification ; une simple promesse de paiement ne suffit pas à réécrire la date dans l’historique.

Classez les lignes dans les tranches **non échues ou échues aujourd’hui**, **1 à 30 jours**, **31 à 60 jours**, **61 à 90 jours**, et **91 jours ou plus**. Dans cette convention, une facture dont l’échéance tombe le jour du rapport n’a pas de jour de retard. Pour une facture échue, soustrayez la date d’échéance de la date d’arrêté, en jours calendaires. Contrôlez les limites : 30 jours et 31 jours ne relèvent pas de la même tranche. Une échéance inconnue reste une anomalie à traiter. Ne la classez ni en retard ni parmi les factures dont on sait qu’elles ne sont pas en retard.

Vérifiez aussi le périmètre. Un rapport pour une entité ne doit pas mélanger sans explication les comptes d’une autre société du groupe. Un total dans la devise de reporting doit avoir une base de conversion documentée, et les lignes d’origine doivent rester identifiables dans leur propre devise. Le cas AR-044 n’exige aucune conversion : tous les montants sont en euros.

## 2. Retenir le solde ouvert, pas le montant d’origine

Calculez la somme restant due sur les factures émises à la date d’arrêté. Pour cet exemple, il s’agit du montant de facture, taxes comprises lorsqu’elles figurent sur la pièce, après déduction des avoirs comptabilisés et affectés et des paiements confirmés et affectés à cette date. Une facture de 4 800 € dont 1 800 € ont été encaissés et affectés ne pèse plus que 3 000 € dans la tranche pertinente. L’âge s’applique au solde restant, pas à la somme déjà réglée.

Ne déduisez pas un paiement qui n’a pas été rapproché en devinant quelle facture il couvre. Vous pouvez afficher séparément les encaissements non affectés, avec le compte concerné s’il est connu et une action de clarification. Le même virement peut couvrir plusieurs factures ou provenir d’un payeur différent du nom commercial. Cherchez la référence, la confirmation ou le détail de règlement avant de réduire le montant d’une facture dans la liste de travail. Lorsque le doute risque de provoquer une relance injustifiée, confiez la ligne à la personne qui rapproche les paiements avant tout nouveau contact.

Les avoirs en cours d’examen sont un autre cas à isoler. Si un client réclame un avoir, ne retranchez pas le montant de la créance tant que la correction n’a pas été constatée et appliquée dans la situation analysée. Notez le litige pour adapter l’action. De même, un avoir émis ou imputé après la date d’arrêté n’a pas à changer en silence le rapport historique. Lors de la revue suivante, expliquez le mouvement entre les deux états au lieu de remplacer le premier.

Un lot sorti en confié mais non transformé en facture reste une exposition distincte liée à la garde des pierres. L’échéance de retour d’un confié ne constitue pas à elle seule une échéance de paiement. Gardez les pièces confiées non facturées dans un suivi séparé, même si le responsable du compte est le même. Lorsque seule une partie du lot est facturée, distinguez la créance émise des pierres toujours en confié. Cela évite de compter deux fois la même valeur ou de réclamer le paiement de biens qui n’ont pas été facturés.

## AR-044 : quatre décisions au 30 novembre 2026

Le tableau ci-dessous présente quatre factures fictives. Toutes les dates sont en 2026. Les soldes ouverts sont ceux de l’arrêté, après les déductions applicables. Aucune conversion et aucun montant en attente d’affectation n’entrent dans les calculs.

| **Facture et échéance** | **Solde ouvert** | **Retard et tranche** | **Situation** |
|---|---|---|---|
| A · 20 novembre | 3 000 € | 10 jours · 1 à 30 | Non contestée |
| B · 15 octobre | 1 200 € | 46 jours · 31 à 60 | Livraison contestée |
| C · 5 décembre | 7 500 € | Non échue | Compte stratégique |
| D · 20 août | 900 € | 102 jours · 91 et plus | Créance vérifiée, promesse non tenue |

Pour A, la facture initiale s’élève à **4 800 €**. Le paiement confirmé et affecté de **1 800 €** laisse **3 000 €**, et ce solde figure dans la tranche de 1 à 30 jours. Pour B, l’équipe attend une preuve de livraison : le montant reste dans les soldes échus mais doit être signalé comme contesté. C est à cinq jours de l’échéance. D reste ouverte malgré une promesse antérieure dont la date est passée. Aucune des quatre factures n’alimente la tranche de 61 à 90 jours.

Le rapprochement donne **3 000 € + 1 200 € + 7 500 € + 900 € = 12 600 € ouverts**. Les factures A, B et D représentent **5 100 € échus**. Le sous-total des échus non contestés s’obtient en retirant les **1 200 €** de B de ce total, soit **3 900 €**. Il ne s’agit pas d’effacer B du solde ouvert : les deux sous-totaux répondent à des questions différentes.

La première décision exceptionnelle porte sur D. Le responsable du recouvrement revoit l’historique, constate la promesse manquée et décide de la suite selon la politique interne. Le faible montant ne justifie pas de l’ignorer ; inversement, son âge n’entraîne pas à lui seul une sanction ou une mesure automatique. L’action attendue est d’abord une revue documentée.

Pour A, le chargé de compte prend en charge une relance habituelle sur un montant plus élevé et incontesté. Il vérifie que le solde de 3 000 € est celui communiqué et que le paiement partiel n’est pas réclamé une seconde fois. Pour B, la personne responsable des litiges recherche la pièce de livraison ou fait préciser ce qui manque. Le bon indicateur de progrès est ici l’obtention d’une preuve ou une clarification de l’écart, non le nombre de relances envoyées. Enfin, C demeure dans les non échus. Sur ce compte stratégique, une vérification facultative de la réception de la facture peut éviter un blocage, sans la présenter comme une demande de régularisation.

## 3. Transformer le rapport en liste de travail

À côté de chaque facture, inscrivez un responsable, la dernière information vérifiée, la prochaine action et sa date de revue. La date de revue indique quand votre équipe doit repasser sur le dossier. Elle ne change pas l’échéance et ne doit pas être confondue avec la date annoncée par le client. Conserver les trois dates séparées permet de voir un retard ancien même si le dossier est suivi activement aujourd’hui.

Un responsable peut avoir besoin de l’appui d’un autre métier. Par exemple, en cas de contestation, le chargé de compte peut recueillir l’objection précise, tandis que l’équipe logistique retrouve le justificatif correspondant. Désignez néanmoins une seule personne qui doit rendre compte du dossier et s’assurer que le prochain jalon est tenu. Une étiquette « transmis » sans nom ni action attendue laisse la facture dans la balance sans rendre sa résolution plus probable.

Un contrôle simple consiste à séparer les actions en dossiers prêts pour une relance, dossiers à vérifier, litiges et exceptions à examiner. Dans chaque groupe, choisissez une logique cohérente : montant significatif, délai écoulé, promesse dépassée ou impact sur une relation commerciale. Si un même client a plusieurs factures, analysez au niveau de la facture puis préparez une vue par compte. Une vérification commune évite que plusieurs personnes relancent le même client avec des montants contradictoires.

Relisez les anomalies avant d’utiliser des automatismes ou des listes de diffusion. Une date manquante, un paiement arrivé après l’arrêté ou une erreur d’identité du compte peut suffire à rendre une relance inexacte. Laissez la visibilité sur le montant gelé à l’arrêté et ajoutez, si nécessaire, une information opérationnelle datée indiquant ce qui s’est passé depuis. Ainsi, le rapport historique reste reproductible sans obliger l’équipe à agir sur une situation devenue obsolète.

## 4. Contrôler l’évolution d’une revue à l’autre

Comparez les balances selon la même définition. Demandez ce qui explique les entrées en retard, les montants sortis après paiement, les corrections après affectation et les changements de tranche dus au passage du temps. Un solde de la tranche 31 à 60 peut monter simplement parce qu’une facture existante a vieilli. Ce mouvement n’est pas une nouvelle vente et n’indique pas en lui-même que l’équipe a envoyé trop peu de relances.

Si vous suivez la performance interne, comptez aussi les dossiers qui ont un prochain jalon et ceux qui restent bloqués par un justificatif. Une amélioration tangible peut être la diminution des soldes dont l’échéance est inconnue ou la résolution de litiges qui se répétaient pour le même type de livraison. Pour éviter une interprétation optimiste, gardez les créances litigieuses visibles et vérifiez les causes de sortie, qu’il s’agisse d’un paiement, d’un avoir ou d’une autre correction justifiée.

Une balance âgée est une photographie : elle ne prévoit pas les encaissements et ne tranche pas une question de dépréciation comptable. Elle ne fixe pas non plus de délai légal, de pénalité ni de procédure applicable à un marché. Utilisez-la pour orienter la prochaine action interne vers la bonne personne et les bonnes pièces, sans transformer les seuils du tableau en conclusions automatiques.

## Vérifier la chaîne facture, paiement et solde dans Carat Logic

La page [Carat Logic dédiée aux opérations financières](/fr/features/invoicing-transactions) décrit la gestion des factures et des avoirs, les soldes clients ainsi que l’enregistrement et l’affectation des paiements. Elle présente aussi le suivi des sorties en confié et la facturation des articles acceptés, ce qui permet de poser, en démonstration, la question de la séparation entre biens confiés et factures émises.

Pour une [démonstration Carat Logic](/fr/contact-us?tab=demo), apportez un export anonymisé avec une échéance, un paiement partiel, un compte avec litige et un mouvement postérieur à l’arrêté. Demandez comment vérifier le solde par facture et quelles données peuvent alimenter votre méthode de revue. Faites préciser si vos tranches, dates de référence, indicateurs de litige et responsables peuvent être traités dans votre configuration ou dans un rapport séparé. L’existence de fonctions de facturation et d’affectation ne garantit pas qu’un scénario de relance ou d’escalade soit automatisé.

## Questions fréquentes

### Qu’est-ce qu’une balance âgée clients ?

C’est un état des soldes clients encore dus, présentés par tranche d’ancienneté à une date donnée. Cette méthode de relance mesure l’ancienneté à partir de l’échéance.

### Comment calculer le nombre de jours de retard ?

Soustrayez la date d’échéance de la date d’arrêté en jours calendaires pour une facture échue. Si les dates sont identiques, la facture appartient ici à la tranche échue aujourd’hui sans jour de retard.

### Quelle est la différence entre un montant ouvert et un montant échu ?

Un montant ouvert est encore dû. Il n’est échu au sens du sous-total de retard de cet exemple que si sa date d’échéance est antérieure à la date d’arrêté.

### Comment un règlement partiel change-t-il la balance ?

Le rapport retient le solde restant après le règlement confirmé et affecté à la date d’arrêté. Dans A, 4 800 € moins 1 800 € laissent 3 000 €.

### Où placer une facture dont l’échéance manque ?

Dans une liste d’exceptions à corriger. L’absence d’échéance ne justifie ni un calcul de retard ni un classement parmi les factures à jour.

### Faut-il exclure une facture contestée ?

Non, si elle reste ouverte et que les pièces et écritures à l’arrêté le justifient. Signalez le litige et affectez la recherche de preuves plutôt que de traiter la facture comme un dossier ordinaire.

### Pourquoi D passe-t-elle en examen avant la plus grosse facture ?

D est en retard de 102 jours et une promesse antérieure n’a pas été tenue. La facture la plus grosse, C, n’est pas échue et ne relève pas d’une relance pour retard.

### Un confié non facturé entre-t-il dans ce rapport ?

Non. Dans cette méthode, les biens en confié non facturés relèvent d’un contrôle distinct de conservation et de retour.

### Comment traiter un virement non affecté à la date d’arrêté ?

Gardez-le visible à part pour rapprochement. N’en réduisez pas arbitrairement le solde d’une facture sans avoir confirmé l’affectation.

### Que montrent les totaux du cas AR-044 ?

Ils montrent 12 600 € ouverts, 5 100 € échus et 3 900 € échus non contestés au 30 novembre 2026. Ce ne sont pas des prévisions de règlement.
