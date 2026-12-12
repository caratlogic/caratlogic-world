## Résumé

Pour suivre les en-cours de taille et de polissage, donnez à chaque lot actif ou à chaque sous-lot issu d’une division un identifiant unique, un état confirmé, un détenteur et une prochaine action datée. Distinguez la dernière pesée du poids déclaré à réception, la localisation physique de l’état de production, et l’acceptation qualité de l’entrée en stock. Dans l’exemple WIP-032, quatre sous-lots issus de 6,00 ct de brut représentent ensemble 5,25 ct au dernier poids mesuré. Les 0,75 ct d’écart restent à rapprocher : le tableau n’établit ni une perte ni un rendement final. Pour décider où intervenir, examinez les preuves manquantes et l’âge de chaque état, pas uniquement le total de carats ouverts.

## Définir ce qui entre dans les en-cours

Avant de dresser une liste de lots, définissez à quel moment un lot entre dans le suivi et à quel moment il en sort. Une règle pratique consiste à l’y faire entrer lorsque la prise en charge en fabrication est confirmée, puis à l’en faire sortir quand sa destination est effectivement enregistrée. Cela laisse le temps de distinguer un diamant poli encore à contrôler d’une pièce acceptée mais pas encore affectée au stock. La même règle doit s’appliquer aux opérateurs, aux sous-traitants et à l’équipe chargée des mouvements de stock ; sinon, un même lot risque de disparaître du suivi entre deux services.

Le périmètre opérationnel n’est pas nécessairement identique au périmètre retenu pour un autre état de gestion. Décidez explicitement, par exemple, si une pièce acceptée mais non entrée en stock compte encore dans le total d’en-cours. Si votre politique la sort du total à l’acceptation, retenez-la quand même dans une file distincte « entrée en stock à effectuer ». Si elle y reste jusqu’à l’écriture de stock, incluez-la une seule fois, dans un état distinct de la fabrication et du contrôle. Le responsable de la revue doit pouvoir expliquer le total en une phrase et reconstituer les lignes qui le composent sans ajouter des sous-totaux incompatibles.

Un registre exploitable répond à quatre questions : où se trouve le lot, qui en a la charge, qu’est-ce qui a réellement été confirmé et que doit-il se passer ensuite ? Par exemple, « chez le tailleur » répond à la question de la garde, mais ne dit pas si la taille a commencé. « Polissage terminé » décrit une étape rapportée ; cela ne confirme ni un retour physique ni l’acceptation. Plusieurs informations peuvent donc coexister sur la même ligne sans créer plusieurs lignes actives pour le même sous-lot.

## Conserver une ligne active par sous-lot et l’historique des mouvements

Pour un lot qui ne se divise pas, l’identifiant initial reste exploitable d’un bout à l’autre. Quand une division est approuvée, conservez le parent comme lien de filiation et attribuez un identifiant propre à chaque sortie suivie. La décision de division doit rester consultable : qui l’a approuvée, quand elle a pris effet, et quelles pièces ou quantités ont été affectées à chaque sous-lot. Après la division, seules les lignes actives des enfants alimentent le total de la vue courante. Si une fraction de brut doit rester suivie, donnez-lui sa propre ligne identifiée au lieu de continuer à compter tout le parent.

Il est utile de séparer deux vues. La première est un journal des événements : réception, pesée, division, départ, confirmation de réception, retour, décision de contrôle et entrée en stock, selon votre processus. La seconde est la photographie de passation, avec une seule ligne courante par identifiant actif, issue du dernier état justifié. Une correction vient compléter l’historique avec son motif, sa preuve et son auteur ; elle ne doit pas gommer ce que l’équipe savait au moment de la passation précédente. Si un prestataire transmet sa confirmation après la clôture, conservez à la fois l’heure de réception déclarée et celle de la saisie.

La distinction entre journal et photographie aide aussi à retrouver une pièce en cas de retour partiel. Si un transport contient plusieurs sous-lots, rapprochez chaque retour de l’identifiant correspondant, pas seulement de la référence du transport ou du parent. Un bordereau global reçu ne signifie pas que tous les enfants sont revenus. Si deux identifiants ne correspondent pas ou si le contenu ne peut pas être rattaché au bon lot, placez le mouvement en exception plutôt que de compléter la ligne d’après une supposition. Les [principes de traçabilité événementielle expliqués par GS1](https://support.gs1.org/support/solutions/articles/43000755325-what-is-electronic-product-code-information-services-epcis-) donnent un cadre pour décrire le quoi, le quand, le où et le contexte d’un événement, sans imposer une intégration à votre atelier.

## Exemple de passation : WIP-032, lundi à 09 h 00

WIP-032 est un exemple fictif. Le lot parent pesait **6,00 ct de brut à l’entrée**. À la suite d’une division approuvée, quatre sous-lots disposent de leur propre fiche. La passation du lundi à 09 h 00 retient le dernier poids mesuré disponible pour chacun. Ce poids n’est pas une nouvelle pesée commune réalisée à 09 h 00, et il ne représente pas nécessairement la même étape de fabrication pour les quatre pièces. Dans cet exemple, la vue opérationnelle conserve la pièce acceptée et non affectée au stock dans un état distinct jusqu’à l’enregistrement.

| **Sous-lot** | **Dernier poids mesuré** | **État confirmé à la passation** | **Prochaine vérification** |
|---|---|---|---|
| C1 | 2,40 ct | Chez le sous-traitant chargé de la taille | Vérifier le prochain jalon convenu avec le prestataire |
| C2 | 1,65 ct | Rentré, en attente de contrôle qualité | Attribuer le contrôle et relever sa décision |
| C3 | 0,80 ct | Accepté, en attente d’entrée en stock | Rapprocher la décision qualité et le mouvement de stock |
| C4 | 0,40 ct | Transit confirmé | Vérifier la preuve de remise au destinataire |
| Total des enfants | 5,25 ct | Photographie provisoire | Rapprocher l’écart de 0,75 ct avec les pièces justificatives |

Le calcul est **2,40 + 1,65 + 0,80 + 0,40 = 5,25 ct**, soit **6,00 − 5,25 = 0,75 ct** à rapprocher. N’ajoutez pas les 6,00 ct du parent à ces 5,25 ct. Ne classez pas non plus les 0,75 ct en perte : des différences entre étapes, des retraits documentés, des pesées à confirmer ou une disposition non encore enregistrée peuvent expliquer tout ou partie du solde. Rapprochez les preuves avant d’affecter une cause à une quantité. Si seule une partie de l’écart est étayée, signalez précisément la part expliquée et laissez le reste ouvert.

Pour traiter cet écart, le responsable d’atelier peut être chargé de vérifier le bordereau de division, les tickets de pesée et les justificatifs de retrait, avec une première revue le lundi à 14 h 00 dans cet exemple. Il note la dernière pesée exploitable de chaque sous-lot et distingue la référence d’origine de tout poids corrigé. Si les documents ne permettent toujours pas de classer le solde, il conserve l’exception sous son nom et fixe le contrôle suivant ; il ne crée pas un mouvement fictif pour équilibrer le tableau. La vue ne mesure donc ni le rendement final du lot ni un résultat de fabrication déjà clos.

## Mesurer le bon délai avant de relancer

Un chiffre de délai n’est utile que si le point de départ et le point d’arrivée sont définis. L’âge de l’état courant commence à l’événement que vous retenez pour établir cet état. Le temps écoulé depuis l’expédition commence au départ ; il inclut généralement le transport. Le temps depuis la prise de garde confirmée commence à la réception documentée par le prestataire. Enfin, la comparaison à une échéance porte sur un jalon déterminé, comme un accusé de réception, une date de fin de taille ou un retour prévu. Ces durées répondent à des questions différentes et ne s’additionnent pas comme des postes de temps de travail.

Considérons une chronologie fictive distincte pour illustrer C1. Le départ est enregistré mercredi à 08 h 00 UTC, avec accusé de réception attendu le mercredi à 16 h 00 UTC. La réception est confirmée le jeudi à 10 h 00 UTC. Le vendredi à 12 h 00 UTC, le sous-lot est hors de l’atelier depuis **52 heures**, la réception est confirmée depuis **26 heures** et l’accusé a été obtenu **18 heures après son échéance**. Le délai de confirmation est dépassé ; cela ne dit pas que le retour est en retard. Pour l’établir, il faut connaître son échéance propre et vérifier si elle est effectivement dépassée.

Sans début et fin de taille documentés, le temps de travail effectif reste inconnu. Les 26 heures depuis la confirmation couvrent éventuellement de l’attente, du travail, des pauses ou du stockage ; elles ne donnent pas la durée de taille. Pour un indicateur de durée de cycle, définissez précisément les événements de départ et de fin et le périmètre de mesure ; le [Lean Enterprise Institute](https://www.lean.org/lexicon-terms/cycle-time/) fournit un repère de terminologie. Si votre engagement est exprimé en heures ouvrées plutôt qu’en heures calendaires, précisez le fuseau, le calendrier applicable, les heures de service et la règle de report. Deux ateliers qui traitent les samedis différemment ne peuvent pas comparer un délai ouvré sans cette précision.

Lors d’une relance, dites donc quel jalon manque, à partir de quel justificatif vous le savez et quelle réponse vous attendez. Si la réception n’est pas confirmée, demandez une preuve de remise ou vérifiez le suivi d’expédition. Si la réception est confirmée et que seule la date de retour manque, demandez un engagement actualisé plutôt qu’une seconde confirmation de la garde. Si une date est modifiée, conservez l’ancienne échéance, le motif et l’approbation ; autrement, une revue ultérieure ne pourra plus distinguer une prolongation convenue d’un retard masqué.

## Séparer retour, contrôle, retouche et entrée en stock

Un retour physique ouvre la vérification ; il ne se substitue pas à la décision qualité. À réception, identifiez la pièce, rapprochez-la du bordereau, enregistrez la pesée selon vos procédures et attribuez un contrôle. Si la pièce est conforme, consignez l’acceptation et son auteur. Si elle ne l’est pas et qu’une nouvelle intervention est décidée, gardez-la dans les en-cours en état « retouche », même si elle est physiquement revenue chez vous. La fiche doit préciser la non-conformité constatée, la personne chargée de décider et le prochain contrôle prévu. Le poids d’une pièce en retouche ne devient pas du stock accepté du seul fait de sa présence dans l’atelier.

Le cas de C2 présente un retour qui attend son contrôle. Celui de C3 a franchi le contrôle, mais l’écriture de stock est encore à effectuer. Les opérations à engager sont donc différentes : pour C2, obtenir une décision vérifiable ; pour C3, rapprocher l’autorisation, l’identifiant et le mouvement enregistré. Si l’écriture échoue ou ne concerne pas la bonne pièce, l’état doit rester ouvert et apparaître dans la passation. Quand l’écriture est confirmée, sortez la ligne du suivi actif conformément à la règle retenue et conservez le lien vers le justificatif pour pouvoir retracer la transition.

Pour une livraison partielle, appliquez cette logique pièce par pièce. On peut parfaitement avoir, pour un même parent, un enfant sorti du suivi après entrée en stock, un enfant en contrôle et un troisième toujours confié au prestataire. Le statut apparent de la commande ou du parent ne remplace pas ces décisions. Par ailleurs, la prochaine vérification ne devrait pas dépendre d’une boîte de réception personnelle : indiquez dans la fiche la fonction responsable et l’heure de revue, de sorte qu’un autre collègue puisse reprendre l’action en cas d’absence.

## Fiche de passation : les champs à renseigner

Pour une petite équipe, un registre partagé peut suffire si les règles sont stables et si les preuves restent accessibles. Utilisez la fiche suivante comme aide à la saisie, pas comme une seconde liste de mouvements. À chaque passation, elle doit montrer ce qu’il faut vérifier, avec un seuil d’alerte convenu pour chaque famille de jalons. Séparez les anomalies de quantité des confirmations de garde manquantes : le prochain geste et l’interlocuteur ne sont généralement pas les mêmes.

| **Champ** | **À renseigner** | **Vérification en revue** |
|---|---|---|
| Identité et filiation | Identifiant enfant, référence parent et division approuvée | Une seule ligne courante par enfant actif |
| Poids | Dernière mesure, unité, date et preuve | Ne pas remplacer par une estimation non signalée |
| État et garde | Dernier état prouvé, détenteur, lieu et heure | Ne pas déduire la garde d’une simple prévision |
| Jalon | Action, échéance, fuseau et preuve attendue | Comparer l’action au bon délai |
| Exception | Écart, responsable et prochaine revue | Conserver ouvert jusqu’à décision étayée |

Au début de la revue, fixez l’heure d’arrêté. Faites ensuite le tour des exceptions prioritaires : garde non confirmée, écart sans justificatif, contrôle bloqué ou entrée en stock non rapprochée. Ne classez pas automatiquement le plus gros poids en tête : un petit sous-lot sans preuve de remise peut exiger une vérification plus urgente qu’un lot plus lourd dont la date de retour est confirmée. À la fin, notez les actions attribuées et ce qui est encore inconnu. Une passation utile permet à la personne suivante de reprendre la recherche sans rassembler de nouveau les mêmes éléments.

La [page Fabrication de CaratLogic](/fr/features/manufacturing) décrit notamment le suivi des lots actifs, des étapes, des carats en cours, des intervenants et sous-traitants, des notes de production et de la libération vers le stock. Pour évaluer son adéquation à votre atelier, apportez un cas réel anonymisé à une [démonstration](/fr/contact-us?tab=demo). Demandez à voir comment des sorties distinctes sont enregistrées, comment un retour partiel est rapproché et quels réglages ou contrôles manuels sont nécessaires. Cette fiche est une méthode de suivi, pas une affirmation que la solution applique automatiquement une règle de division, de calcul des délais, d’alerte ou de libération.

## Questions fréquentes

### Quels lots doivent apparaître dans le suivi des en-cours ?

Suivez les lots pris en charge en fabrication qui n’ont pas atteint votre point de sortie, ainsi que leurs sous-lots actifs. Affichez séparément les pièces acceptées non entrées en stock afin que leur inclusion ou exclusion du total reste explicite.

### Faut-il garder le poids du lot parent après la division ?

Oui, comme poids d’entrée et référence de filiation. Ne l’ajoutez pas aux poids actuels des enfants : ce serait compter deux fois une même partie de la matière.

### Comment contrôler un retour partiel ?

Rattachez les pièces effectivement revenues à leurs identifiants et à la preuve de réception. Gardez les autres enfants à leur dernier état confirmé et attribuez une action si leur retour était attendu.

### Pourquoi WIP-032 affiche-t-il 5,25 ct et non 6,00 ct ?

Les 5,25 ct additionnent quatre dernières pesées de sous-lots à des étapes différentes. Les 6,00 ct représentent l’entrée du parent. L’écart de 0,75 ct reste à rapprocher et n’est pas une perte établie.

### Que faire si une pesée ne correspond pas au bordereau ?

Conservez les deux valeurs avec leurs références et horodatages, puis faites vérifier l’identité, l’unité et les conditions de pesée. N’écrasez pas la valeur précédente et ne classez pas l’écart avant d’avoir une preuve suffisante.

### Quel délai mesure-t-on depuis le départ de l’atelier ?

On mesure une durée calendaire hors de l’atelier si l’on compare simplement les horodatages. Ce n’est pas le temps passé à tailler ni un retard de retour ; ce dernier exige une échéance de retour distincte.

### Comment savoir si un accusé de réception est en retard ?

Comparez l’heure d’accusé confirmée à son échéance convenue, sur la même base horaire. Dans la chronologie illustrative, le jeudi à 10 h 00 intervient 18 heures après le mercredi à 16 h 00, en UTC.

### Un sous-lot revenu mais refusé au contrôle sort-il du suivi ?

Non s’il doit être repris. Conservez-le en état « retouche » avec la décision qualité, son emplacement et le prochain contrôle prévu ; il ne s’agit pas d’un stock accepté.

### Quand cesser de suivre une pièce acceptée ?

Appliquez votre règle écrite de sortie. Si vous arrêtez l’en-cours à l’acceptation, gardez une file de suivi séparée jusqu’à l’écriture de stock ; si vous l’arrêtez à l’écriture, ne comptez pas la pièce dans les deux états.

### À quelle fréquence examiner le tableau ?

Une passation par équipe ou une revue quotidienne convient souvent aux flux actifs, avec un contrôle dédié avant les jalons sensibles. Adaptez le rythme aux volumes et aux risques, sans attendre la clôture pour traiter une garde incertaine.
