## Résumé

Pour synchroniser un stock de diamants, contrôlez chaque pierre et chaque canal à trois étapes : l’état voulu dans le référentiel, la mise à jour réellement acceptée et ce qu’un acheteur peut encore voir ou demander. Un fichier transmis ou un lot reçu ne prouve pas qu’une annonce précise a changé. Si un diamant réservé reste disponible sur une place de marché, identifiez l’offre concernée, suspendez-la par la procédure autorisée si nécessaire, puis corrigez la correspondance et vérifiez la dernière version côté acheteur. L’exemple de la pierre D-027 montre comment une erreur de référence laisse en ligne une annonce obsolète alors que l’autre canal est à jour.

## Le même diamant est proposé à deux acheteurs

À dix heures, votre équipe réserve un diamant pour un client. La pierre reste au coffre ; personne ne l’a remise à l’acheteur ni facturée. La réservation change cependant ce que l’équipe peut promettre à un autre client. Quelques minutes plus tard, une demande arrive par une place de marché sur laquelle la pierre est encore annoncée comme disponible. Le collègue chargé du stock vous montre un export transmis. Le commercial vous montre une annonce toujours active. Les deux décrivent une étape différente du même incident.

Le problème est particulièrement concret dans le négoce du diamant : deux pierres de même poids et de mêmes grades ne sont pas automatiquement interchangeables. Un acheteur peut avoir choisi une référence pour ses proportions, son rapport, sa vidéo ou un appairage précis. Un stock affiché à un exemplaire ne se gère donc pas comme une série de bijoux identiques. Si deux commandes engagent le même diamant, il faut établir ce qui a réellement été promis avant d’envisager un remplacement. Une annonce disponible ne doit pas autoriser l’équipe à faire une promesse qu’elle ne peut pas tenir.

Commencez le diagnostic avec une référence précise et une heure d’observation, jamais avec un total de lignes. Deux canaux peuvent afficher chacun cent annonces tout en présentant cent pierres différentes. Si une pierre a disparu sur un canal et qu’une ancienne annonce réapparaît à sa place, les volumes restent identiques. Le rapprochement doit porter sur l’identité de la pierre, le compte vendeur, l’état et, s’il est disponible, le numéro de version ou l’horodatage utile.

## Trois états à vérifier avant de conclure

**L’état voulu** vient du référentiel désigné pour la disponibilité de vente. L’enregistrement indique la pierre, son statut commercial, sa version et la raison du changement. Distinguez la présence physique de la disponibilité commerciale. Une pierre au coffre peut être réservée, affectée à une paire ou bloquée pour vérification. Une pierre en confié peut rester dans le patrimoine de l’entreprise tout en étant indisponible. Les règles internes déterminent quand elle redevient proposable ; le fait qu’une réservation ait atteint son heure théorique de fin ne suffit pas si la vente est encore en cours de confirmation.

**Le traitement par le canal** est vérifié au niveau de la ligne lorsqu’un retour détaillé existe. Un transfert peut aboutir alors que certaines lignes ont été refusées, différées ou corrigées. Conservez le nom du compte, la tentative d’envoi, l’identifiant de lot côté destinataire et, si l’outil le fournit, le motif du refus. Quand seul un accusé de réception général est disponible, notez sa portée. Il atteste la réception qu’il décrit ; il ne valide pas chaque annonce. Sans confirmation exploitable, gardez la ligne ouverte et prévoyez un contrôle complémentaire.

**L’état observé** est ce que le canal expose réellement pour l’annonce et pour le public concerné. Une fiche peut être visible par lien direct alors qu’elle ne remonte plus en recherche. Une fiche peut aussi rester consultable sans permettre une demande ou une commande. Relevez le constat pertinent pour votre activité, avec l’identifiant d’annonce et l’heure. Dans un environnement autorisé, vérifiez à partir d’un compte de test ou d’un aperçu pertinent ; ne passez pas de commande réelle uniquement pour prouver que la fiche a changé.

## Six causes d’écart et les traces à chercher

**1. La correspondance des références a changé.** La pierre a un identifiant interne stable. L’annonce a son propre identifiant ou une référence vendeur, propre au canal et parfois au compte. Un ancien import a supprimé des zéros en tête, ou une migration a créé une nouvelle annonce sans fermer la précédente. Comparez la table de correspondance avec l’annonce effectivement observée. Le numéro d’un rapport de laboratoire peut être un contrôle utile, sans remplacer le lien d’identité : une même pierre peut porter plusieurs références au cours de son parcours.

**2. Un vocabulaire interne a été mal traduit.** Le référentiel distingue disponible, réservé, en confié et vendu. Chaque place de marché accepte un jeu de valeurs et d’actions qui lui est propre. Documentez l’action attendue pour chaque statut : afficher, masquer, suspendre ou retirer selon les possibilités réelles du canal. Vérifiez ce que signifie un champ vide. Selon le mode et la destination, il peut laisser une valeur inchangée plutôt que signifier « indisponible ». En cas de doute, vérifiez dans la documentation et dans un test sans effet public.

**3. Le fichier arrive, mais une ligne est rejetée.** Une référence non reconnue, une valeur de disponibilité non prise en charge ou un autre champ obligatoire invalide peut rendre la modification inapplicable. Rapprochez le journal d’erreurs et l’identité de l’offre. Si vous corrigez le prix alors que la demande porte sur un retrait, vous risquez de résoudre un problème de format sans mettre fin au risque de double engagement. Certaines plates-formes détaillent leurs erreurs ; d’autres demandent de vérifier le résultat au moyen d’un rapport ou d’une liste vendeur.

**4. Deux versions arrivent dans le mauvais ordre.** Un export périodique peut avoir été créé avant une réservation et transmis après. Une relance automatique peut également remettre en circulation une ancienne instruction. Conservez une version de l’état de la pierre et dissociez création du fichier, envoi et retour du canal. Si vous recevez des événements de plusieurs systèmes, vérifiez quelle source fait autorité pour le champ et comparez les versions lorsqu’elles sont comparables. Si vous ne pouvez pas établir l’ordre ou l’autorité, confiez le conflit à une personne désignée au lieu de retenir mécaniquement le dernier message arrivé.

**5. Le mode d’import ne correspond pas au contenu.** Un fichier limité aux lignes modifiées ne constitue pas une photographie complète du compte. Dans le [guide d’import de Rapaport Trade](https://help.rapaport.com/en/articles/2982447-how-to-upload-diamonds-to-rapaport-trade-formerly-rapnet-single-multiple-and-ftp-uploads), le mode de remplacement retire les lots absents du fichier, tandis que le mode d’ajout et de mise à jour intervient sur les lots fournis. Une omission dans le second mode ne doit donc pas servir de retrait implicite. Dans le premier, une omission involontaire peut faire disparaître une offre valable. Ne transposez pas ce comportement à toutes les places de marché.

**6. La pierre n’est pas admissible sur le canal.** Filtrez d’abord les pierres selon les règles de la destination. Le [guide de publication de Rapaport Trade](https://help.rapaport.com/en/articles/2982445-guide-to-uploading-diamonds-on-rapaport-trade-formerly-rapnet) exclut les diamants de laboratoire de son espace de vente de diamants et prévoit d’autres restrictions. Une non-publication prévue par cette règle n’est pas un retard du connecteur. Gardez distincts l’éligibilité, la disponibilité et le résultat de la transmission. Ainsi, une pierre éligible mais réservée et une pierre disponible mais exclue du canal ne déclenchent pas la même correction.

## Exemple : la pierre D-027, version 42 contre version 41

À 10 h 00, horaire fictif, un commercial réserve le diamant D-027. La version 42 du référentiel le rend indisponible à la vente. Auparavant, la version 41 autorisait sa diffusion. Le canal A confirme la modification proposée. Le canal B refuse la ligne, car la référence d’offre associée dans la table de correspondance ne correspond pas à l’annonce en service. Un contrôle réalisé ensuite retrouve sur B l’état de la version 41 : la pierre y est toujours annoncée comme disponible. Les canaux A et B sont fictifs ; l’exemple n’implique aucun délai ou comportement promis par un fournisseur.

Traitez d’abord le risque immédiat. La personne responsable confirme que la réservation est bien active, que D-027 est la pierre concernée et qu’il n’existe pas déjà un autre engagement. Elle organise la suspension ou le retrait ciblé sur le canal B par la procédure autorisée, si l’annonce est encore active. Elle note l’heure, l’identité de l’offre et la preuve du résultat. Si elle ne dispose pas de l’autorisation de modifier ce canal, elle saisit son responsable et signale la référence à l’équipe de vente. Ne remettez pas la pierre en circulation pendant ce contrôle.

Corrigez ensuite la correspondance avec l’identifiant de l’offre réellement publiée. Avant toute nouvelle tentative, recherchez si un autre changement a eu lieu depuis 10 h 00. Si la version 42 est toujours la version voulue, renvoyez cette instruction ciblée par le mécanisme du canal. Si la réservation est passée à une vente confirmée, la dernière version peut demander un traitement différent. Contrôlez le retour sur B puis l’état présenté à l’acheteur sur B. Contrôlez également l’état observé sur A : la confirmation seule ne renseigne pas sur ce qu’un acheteur voit. Gardez les deux preuves et leur heure de vérification.

Enfin, rapprochez les tentatives en attente. Un fichier complet créé à 9 h 55 peut encore contenir la version 41. Une relance faite sur le même contenu peut rétablir la disponibilité qui vient d’être corrigée. Mettez l’ancien envoi hors du circuit de relance selon la procédure de votre équipe, ou soumettez-le à un contrôle de fraîcheur avant exécution. Ce travail permet de clore la cause de l’incident, et pas uniquement d’effacer son symptôme sur une fiche.

## Fiche de rapprochement à copier

Utilisez une ligne par pierre, canal et compte vendeur. L’identifiant de la pierre n’est qu’un point de départ : si deux annonces représentent la même pierre, ajoutez deux lignes et traitez chaque exposition. Ajoutez, dans le fichier de travail, le fuseau des dates, la référence de la tentative, l’heure du constat et la personne qui doit revenir sur la ligne. Écartez les noms de clients des captures partagées hors de l’équipe concernée.

| **Pierre et canal** | **État voulu** | **Traitement et constat** | **Action, preuve et responsable** |
|---|---|---|---|
| D-027, canal A | Version 42, réservée, non proposable | Modification confirmée ; état côté acheteur à vérifier | Équipe catalogue : consigner le contrôle de visibilité |
| D-027, canal B | Version 42, réservée, non proposable | Ligne refusée ; ancienne offre visible, disponibilité de la version 41 | Responsable canal : suspendre l’offre, corriger l’identifiant, vérifier à nouveau |
| Modèle vierge : pierre, canal, compte, offre | Version, statut, motif, heure | Tentative, retour sur la ligne, état observé et heure | Décision, personne désignée, preuve, prochaine échéance |

Dans le suivi quotidien, mesurez les lignes non conformes à l’état voulu, séparément pour les annonces qui restent proposées à tort et celles qui ont disparu à tort. Fixez une revue prioritaire des pierres réservées ou vendues encore affichées comme disponibles. Le temps de résolution s’arrête quand la correction est vérifiée côté canal et que sa manifestation côté acheteur est contrôlée, pas au premier envoi. Une ligne pourra rester en attente pour une cause connue. Le tableau doit le dire, plutôt que de transformer une absence de preuve en succès.

## Tester avant d’élargir la diffusion

**Une pierre et deux acheteurs.** Simulez deux demandes sur le même diamant dans un aperçu, un bac à sable ou des données fictives. Le premier commercial enregistre une réservation. Le second doit voir que la même pierre ne peut plus être promise et savoir qui traiterait un conflit. Vérifiez aussi une vérification tardive de la disponibilité, un retour d’erreur côté canal et la libération autorisée de la réservation. Ce test permet de décider si une intervention humaine reste nécessaire entre la demande et la confirmation.

**Un fichier partiel et des pierres encore valables.** Dans une simulation, exportez deux modifications en laissant hors fichier une troisième annonce qui doit rester en ligne. Figez le résultat attendu selon chaque mode. Un remplacement complet se prépare avec le périmètre exact du compte, un inventaire complet et contrôlé, une validation explicite et un plan de retour ou de rapprochement. Évitez de restaurer à l’aveugle un ancien fichier : certaines pierres présentes dans la sauvegarde peuvent avoir été vendues entre-temps.

**Un incident d’ordre et une erreur de référence.** Faites arriver la version 41 après la 42 et déclenchez un refus sur un seul canal. Exigez des preuves distinctes pour la transmission, le traitement de la ligne et le constat côté acheteur. Lorsqu’un écart apparaît, le responsable doit retrouver la ligne fautive et la procédure adaptée sans relancer tout le compte. Si le canal ne fournit pas de retour détaillé, vérifiez dans le test quelles traces seront réellement accessibles à l’équipe.

## Évaluer un outil avec votre propre scénario

[Carat Logic](/fr) présente des connexions avec des places de marché et décrit l’envoi de stock ou la récupération de mises à jour. Sa page [Inventaire des diamants](/fr/features/diamond-inventory) décrit notamment le suivi de la disponibilité, des références et de l’import CSV. Pour un canal précis, demandez à voir quelles données circulent dans chaque sens, quels retours de ligne sont accessibles et qui gère les exceptions. La présence d’un connecteur dans une liste ne renseigne pas à elle seule sur le délai de mise à jour, les actions prises en charge ni l’arbitrage entre deux acheteurs.

Pour [demander une démonstration de Carat Logic](/fr/contact-us?tab=demo), apportez un exemple anonymisé : une pierre unique, deux canaux, deux versions et un refus sur un seul canal. Demandez à suivre le parcours depuis la réservation jusqu’à la vérification de chaque annonce, y compris ce que l’équipe doit encore effectuer à la main. L’objectif est de savoir quoi faire quand la prochaine fiche reste en ligne, avant qu’un second client ne s’engage sur cette pierre.

## Questions fréquentes

### Pourquoi mon stock est-il exact alors qu’une annonce ne l’est pas ?

Le référentiel peut être à jour sans que le canal ait accepté ni appliqué la modification. Vérifiez l’identifiant d’offre, le résultat de la ligne et l’état présenté aux acheteurs.

### Un export reçu suffit-il à considérer une pierre retirée ?

Non. Demandez quelle étape l’accusé couvre. Contrôlez le résultat de la ligne et recherchez l’offre selon une méthode de vérification adaptée au canal.

### Dois-je remplacer le SKU interne par le numéro du rapport ?

Non. Conservez un identifiant de stock stable et une correspondance avec les offres externes. Le rapport peut aider à vérifier l’identité de la pierre sans devenir la clé de routage de tous les canaux.

### Une réservation déplace-t-elle la pierre dans l’inventaire physique ?

Pas nécessairement. L’emplacement physique peut rester le même pendant que la disponibilité commerciale change. Contrôlez les deux séparément.

### Que faire si deux acheteurs demandent la même référence ?

Vérifiez d’abord les engagements et l’autorité chargée de confirmer les ventes. Gardez la pierre indisponible durant le conflit et ne proposez un autre diamant comme solution qu’avec l’accord de l’acheteur concerné.

### Puis-je supprimer une offre en l’omettant du prochain fichier ?

Cela dépend du canal et du mode d’importation. Un mode de mise à jour partielle peut laisser l’annonce en place. Évitez aussi d’envoyer un fichier partiel comme remplacement complet.

### Pourquoi conserver l’heure de création et l’heure d’envoi ?

Un fichier préparé avant une réservation peut être envoyé après celle-ci. Comparer les deux heures et la version de la pierre aide à repérer une instruction devenue obsolète.

### Pourquoi une pierre disponible n’apparaît-elle pas partout ?

Elle peut être exclue par une règle de canal, refusée à l’import ou encore en attente de contrôle. Vérifiez l’éligibilité avant de traiter son absence comme un incident de synchronisation.

### Qu’est-ce qui prouve qu’un écart est résolu ?

Conservez l’état voulu, la preuve du traitement et le constat final dans le canal. Identifiez l’annonce et l’heure. Si une preuve ne peut être obtenue, gardez l’exception ouverte ou documentez le contrôle de substitution.

### Quel délai de mise à jour faut-il retenir ?

Vérifiez les possibilités du canal et mesurez le délai dans votre configuration. Distinguez l’objectif interne du délai observé et prévoyez un responsable si une annonce critique reste active.
