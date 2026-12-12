## Résumé

Pour rapprocher un transfert de diamants entre deux sites, comparez les pierres effectivement expédiées et celles dont la réception a été confirmée par identifiant, ligne par ligne. Distinguez le stock du site d’origine, les marchandises dont le transfert reste ouvert et les pierres réceptionnées par la succursale. Vérifiez que les quantités et les carats reçus, ajoutés au solde ouvert, correspondent à l’expédition. Ce calcul sert de contrôle, pas de preuve d’identité. Un colis supplémentaire du même poids ne remplace pas une pierre manquante, et un scan renvoyé après une coupure ne constitue pas une seconde réception. Clôturez chaque ligne sur une preuve vérifiable, ou affectez l’écart à une personne habilitée à le traiter.

## Ce qu’un transfert de stock change, et ce qu’il ne change pas

Votre équipe a expédié trois diamants. La succursale en compte trois à l’arrivée et les carats correspondent. Si l’un des sachets porte une référence qui ne figure pas sur le bordereau, le transfert n’est pas pour autant soldé. Le rapprochement consiste à établir que chaque pierre reçue est bien celle qui a quitté le coffre. Ce contrôle protège à la fois la fiabilité du stock et la capacité à expliquer un écart au moment où il se produit.

Prenons le cas d’un déplacement entre deux sites d’une même entreprise, sans changement de propriétaire ni retour en cours. Au départ, le coffre ne doit plus présenter les pierres expédiées comme présentes sur place. À destination, la succursale ne les comptabilise pas comme reçues tant qu’elle n’a pas vérifié les lignes correspondantes. Entre les deux, les pierres restent dans le périmètre du stock de l’entreprise, sans être comptées dans les deux sites. La gestion d’un dépôt confié, d’un changement de propriétaire ou d’un mouvement entre sociétés distinctes requiert d’examiner séparément les règles propres à l’opération.

Pour organiser le suivi, donnez un sens précis à chaque étape. Un transfert préparé indique ce que l’équipe prévoit d’envoyer. Une expédition confirmée correspond à ce qu’elle a effectivement remis au transporteur ou au responsable de la remise interne. Une livraison indique qu’un envoi est arrivé au point prévu. Une réception vérifiée signifie qu’une personne a accepté un ou plusieurs articles précis. Enfin, selon votre organisation, une pierre reçue peut attendre son contrôle ou sa mise en coffre avant d’être proposée à la vente. Conserver le détail de ces étapes évite qu’un statut général masque la situation réelle d’une ligne.

## Construire un bordereau que le site destinataire peut contrôler

Attribuez un numéro stable à l’ordre de transfert. Indiquez les sites de départ et d’arrivée et, quand elle est utile, la localisation précise : coffre, compartiment ou zone de contrôle. Sur chaque ligne, indiquez l’identifiant interne de la pierre, son poids enregistré et la référence du sachet ou du scellé. Si vous disposez d’un numéro de rapport gemmologique, utilisez-le comme élément de confirmation, pas comme substitut à la vérification de la marchandise et de sa référence interne.

Le document d’expédition doit refléter la remise effective. Si une pierre était prévue mais n’a pas été chargée, conservez la trace de cette différence au lieu de la faire passer en transit. Si l’expédition a été fractionnée, identifiez les lignes de chaque départ. Le site destinataire saura ainsi si un sachet absent est attendu avec un autre départ ou s’il manque réellement à un envoi déjà confirmé. Ce détail importe tout particulièrement lorsque plusieurs transferts suivent le même trajet ou arrivent sous une même référence transporteur.

Associez à chaque remise la référence du transfert, l’heure réelle, le lieu, le responsable et une preuve appropriée à votre procédure. Conservez aussi l’heure de saisie quand elle peut différer de l’heure de l’événement. Une équipe peut remettre un colis à 9 h et ne saisir le mouvement qu’à 9 h 20. Pour analyser ce que le logiciel affichait à 9 h 10, les deux horodatages donnent des informations distinctes. Employez un fuseau explicitement indiqué lorsque les sites ne partagent pas la même heure locale.

Les [recommandations GS1 relatives aux événements de traçabilité](https://ref.gs1.org/guidelines/epcis-cbv/2.0.0/) aident à structurer ces éléments : quel objet a été concerné, quand, où et à quelle étape de l’activité. Vous pouvez adopter ce principe dans un dispositif plus simple sans revendiquer une conformité à la norme ni supposer que votre outil prend ce format en charge. L’important est qu’un collègue puisse reconstituer le mouvement sans avoir à consulter la messagerie de la personne qui l’a saisi.

## Exemple : le transfert T-017 du coffre A à la succursale B

À 09 h 00 UTC, le coffre A confirme l’expédition de trois diamants détenus par la même entreprise : D-171 de 1,20 ct, D-172 de 0,90 ct et D-173 de 0,90 ct. Les trois lignes totalisent 3,00 ct. Elles quittent le stock physique du coffre et passent au suivi en transit. Au niveau de l’entreprise, la propriété de ces trois pierres ne change pas. À ce stade, aucune ligne n’a été réceptionnée par la succursale B.

À 10 h 00 UTC, le destinataire dispose d’un accusé de livraison pour l’envoi. Il identifie et réceptionne D-171. Il constate aussi la présence du sachet X-174, marqué 0,90 ct, dont la référence est absente de T-017. Il relève le libellé et la référence du colis reçu, conserve X-174 dans la zone prévue pour les anomalies et le rend indisponible en attendant une vérification. Ce sachet ne solde ni D-172 ni D-173, même si son poids indiqué correspond aux deux lignes ouvertes. Le document de transport atteste l’arrivée de l’envoi, pas l’identité de tous ses articles.

À 10 h 20 UTC, le destinataire vérifie D-173 et enregistre sa réception. Le terminal renvoie aussi l’événement de 10 h 00 concernant D-171 après une reconnexion. Le système ou le contrôle manuel détecte qu’il s’agit du même événement : il reste consultable, mais il n’ajoute aucun mouvement de stock. À présent, le site B a accepté deux pierres pour 2,10 ct au titre du transfert. D-172, de 0,90 ct, reste ouvert. X-174 figure dans les observations physiques de la réception, pas dans le total accepté de T-017.

À 11 h 30 UTC, l’équipe compare le manifeste, les preuves de remise et les références des sachets. Une preuve distincte permet de rattacher X-174 à son propre mouvement documenté. Le site B constate ensuite l’arrivée de D-172 et confirme sa réception après l’avoir identifié. Le solde de T-017 est alors nul. Si D-172 n’était pas arrivé, il aurait fallu affecter le cas à un responsable et poursuivre l’enquête ou appliquer une correction autorisée. Il n’aurait pas fallu inventer une réception pour faire disparaître la ligne du tableau.

| **Heure UTC** | **Mouvement ou constat** | **Réception cumulée T-017** | **Solde ouvert T-017** |
|---|---|---|---|
| 09 h 00 | Expédition de D-171, D-172 et D-173 | 0 pierre, 0,00 ct | 3 pierres, 3,00 ct |
| 10 h 00 | D-171 accepté ; X-174 isolé | 1 pierre, 1,20 ct | 2 pierres, 1,80 ct |
| 10 h 20 | D-173 accepté ; le renvoi du scan D-171 n’ajoute rien | 2 pierres, 2,10 ct | 1 pierre, 0,90 ct |
| 11 h 30 | D-172 accepté ; X-174 rattaché à son propre mouvement | 3 pierres, 3,00 ct | 0 pierre, 0,00 ct |

La vérification à 10 h 20 donne bien 2,10 ct reçus plus 0,90 ct ouverts, soit 3,00 ct. Cette égalité signifie que le registre est cohérent avec l’expédition pour le cas présenté. Elle ne dispense pas de vérifier les identifiants. Si vous remplaciez D-172 par X-174, vous obtiendriez aussi le bon total, mais vous masqueriez deux anomalies. Le contrôle doit donc réussir à la fois sur les identités, sur le nombre de pierres et sur le poids.

## Traiter les réceptions partielles sans modifier les preuves du départ

Figez la liste des lignes expédiées telles qu’elles ont été confirmées, mais laissez évoluer leur statut de réception. Enregistrez chaque réception partielle avec la ligne concernée et la preuve de son acceptation. À chaque rapprochement, demandez quelles pierres restent à confirmer, depuis quand et sur la base de quel dernier événement. Lors d’un point avec les deux sites, une liste d’identifiants ouverts est plus utile qu’un statut général « en attente ».

Ne modifiez pas le bordereau d’origine pour y ajouter un sachet inattendu. Consignez l’écart dans un registre de réception ou une file d’anomalies. Décrivez ce qui est directement observable : origine supposée si elle reste à confirmer, référence affichée, état du scellé, zone de conservation et personne responsable. Si les vérifications renvoient à un autre mouvement, rattachez le sachet à ce mouvement avec sa preuve, sans réécrire ce que l’équipe pensait au moment de la découverte.

Gardez aussi une distinction entre le dernier lieu attesté et le lieu supposé. À 10 h 20, D-172 est non rapproché. Selon les données disponibles, le dernier événement probant peut être sa remise au départ. Cela ne prouve pas qu’il est encore physiquement dans le véhicule, ni qu’il se trouve déjà chez le destinataire. Dans le rapport, indiquez le dernier événement connu et le responsable de la recherche, plutôt qu’une localisation au hasard. La différence devient déterminante si un troisième site vous demande où chercher.

La réception partielle n’est pas propre à la filière du diamant. La [documentation Sage sur l’expédition de transfert de stock](https://documentation.eu.erp.sage.com/fr-FR/Stock/Stock_transfer/Stock_transfer_shipment_FLD.htm) distingue l’expédition et la comptabilisation d’une réception partielle ou totale. Les possibilités varient selon le système et le mode de transfert. Pour les pierres individualisées, l’adaptation essentielle consiste à contrôler l’identifiant de chaque pierre, et pas seulement la quantité attendue d’un article générique.

## Repérer les doublons sans effacer les saisies utiles

Un appareil peut renvoyer une réception sans que le destinataire ait touché de nouveau au sachet. À l’inverse, une pierre peut réellement revenir au même guichet lors d’un autre mouvement. Pour faire la différence, rapprochez la référence unique de réception, l’ordre et sa ligne. Si votre dispositif ne fournit pas de référence unique, documentez une clé ou une règle opérationnelle qui permet d’identifier la saisie d’origine. Vérifiez que l’équipe sait comment inspecter une alerte et retrouver les deux traces.

Dans T-017, le renvoi de l’événement D-171 ne doit pas ajouter 1,20 ct au cumul. Une seconde réception du même diamant dans le cadre d’un autre transfert autorisé n’est pas pour autant un doublon. Ne bloquez donc pas pour toujours toute saisie d’un même identifiant pierre. Testez plutôt le contexte du mouvement et prévoyez une règle distincte pour un message rejoué, une deuxième tentative concurrente et un mouvement ultérieur réel.

Lorsqu’une réception valide a été saisie sur la mauvaise ligne, identifiez la saisie en cause et appliquez la correction prévue avec la validation requise. Conservez le lien entre l’écriture d’origine, le motif, la pièce justificative et l’écriture correctrice. Si une recherche ultérieure montre que la ligne était bien valide, le journal doit aussi permettre d’expliquer la décision finale. Le but n’est pas d’accumuler les notifications, mais de pouvoir retrouver la chaîne de décisions.

## Fermer le transfert avec des règles qu’une autre personne peut vérifier

Avant de clôturer, demandez à une personne qui n’a pas réceptionné l’envoi de refaire le chemin de preuve sur une ligne. Elle doit pouvoir trouver la ligne expédiée, l’identifiant reçu, l’heure d’acceptation et le lien vers la preuve. Pour un écart, elle doit savoir qui en est responsable, quelle décision est permise et où elle est enregistrée. Sur un transfert simple sans retour comme T-017, la clôture normale signifie qu’il ne reste aucune ligne expédiée non rapprochée.

Un tableau de suivi lisible sépare les transferts ouverts, les lignes en attente chez le destinataire, les réceptions à contrôler et les anomalies nécessitant une décision. Pour aider la personne de permanence, ajoutez le temps écoulé depuis la dernière preuve et la prochaine action. Un délai dépassé mérite une revue ; il ne déclenche pas à lui seul une réception, une perte ou une sortie définitive. Définissez des délais adaptés au trajet et aux horaires des équipes, plutôt qu’un seuil uniforme pour tous les mouvements.

Choisissez un contrôle simple avant de modifier les processus : un transfert partiellement reçu, deux pierres de même poids, un sachet inconnu et un événement dupliqué. Vérifiez au départ, à l’arrivée et dans le rapport de rapprochement que les trois équipes lisent la même histoire. La [gestion des stocks de diamants de Carat Logic](/fr/features/diamond-inventory) documente l’affectation à des sites et emplacements ainsi que la confirmation de l’expédition et de la réception. Pour les détails de transit, de traitement par ligne et de contrôle des doublons, demandez à les vérifier dans votre propre configuration lors d’une [démo Carat Logic](/fr/contact-us?tab=demo). Utilisez vos règles de validation plutôt qu’un exemple de démonstration où tout arrive ensemble et à l’heure.

## Questions fréquentes

### Quand un diamant doit-il quitter le stock du coffre d’origine ?

À la confirmation de sa remise effective, selon la procédure de votre entreprise. Un ordre créé ou un sachet préparé ne suffit pas. Le mouvement doit être visible comme expédié sans pour autant le faire apparaître déjà réceptionné au site destinataire.

### Le stock en transit appartient-il encore à l’entreprise ?

Dans l’exemple, oui : l’entreprise est propriétaire avant et après le trajet. Le statut en transit décrit un déplacement et une étape du suivi, pas une vente ni un changement de propriétaire.

### Un accusé du transporteur suffit-il pour réceptionner toutes les lignes ?

Non. Il indique que l’envoi a été livré. Comparez le manifeste, les sachets et les identifiants avant de confirmer le contenu. Un colis livré peut contenir un article imprévu ou ne pas contenir tous les articles attendus.

### Peut-on solder un diamant manquant avec un sachet du même poids ?

Non. Deux diamants de 0,90 ct peuvent avoir des références et caractéristiques différentes. Mettez le sachet imprévu à part et conservez la ligne manquante ouverte jusqu’à l’obtention d’une preuve propre à chaque objet.

### Comment vérifier une réception partielle ?

Enregistrez uniquement les lignes vérifiées. Comparez ensuite les carats et les quantités acceptés avec le départ confirmé et le solde encore ouvert. Vérifiez séparément les exceptions et les événements numériques rejoués.

### Pourquoi enregistrer l’heure de saisie et celle de la remise ?

Une saisie différée peut expliquer un écart entre ce qui s’est passé et ce qu’un tableau montrait à une heure donnée. Les deux horodatages facilitent la reconstitution, à condition que les fuseaux soient explicites.

### Faut-il supprimer un scan reçu en double ?

Conservez la trace selon vos règles de conservation. Identifiez le renvoi comme tel et évitez qu’il crée un second mouvement. Cela permet de démontrer pourquoi les deux messages ne correspondent qu’à une réception.

### Une pierre réceptionnée est-elle vendable immédiatement ?

Pas nécessairement. Votre équipe peut exiger un contrôle d’identité, d’état ou une mise en coffre. La réception du site et l’autorisation de vente doivent rester distinctes si vos règles distinguent ces étapes.

### Que faire si la dernière pierre n’arrive jamais ?

Gardez la ligne en anomalie, attribuez une responsabilité et rassemblez les preuves. Suivez ensuite votre procédure de décision ou d’ajustement autorisé ; ne créez pas une réception fictive.

### Quel scénario présenter lors d’une démo de logiciel ?

Expédiez trois identifiants, faites une réception partielle, ajoutez un sachet inconnu de même poids et répétez une saisie. Demandez au fournisseur de montrer ce que l’origine, le destinataire et la personne qui traite l’écart voient avant et après la clôture.
