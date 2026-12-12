## En bref

Accordez des droits selon la tâche à effectuer et les données nécessaires, pas selon l’ancienneté ou le seul intitulé du poste. Le commercial peut vérifier la disponibilité et les caractéristiques d’une pierre sans voir le coût ou les termes du fournisseur. Le responsable du coffre peut préparer un transfert sans approuver sa propre sortie exceptionnelle. Un réceptionnaire confirme la réception, une personne habilitée valide les ajustements, la finance rapproche les pièces et l’administrateur gère les comptes. Testez ces décisions avec des comptes autorisés et des données fictives, y compris dans les exports. Dans une petite équipe, si la séparation immédiate n’est pas possible, organisez une revue indépendante documentée plutôt que de partager un identifiant.

## Décider d’abord ce que chaque poste doit être capable de faire

Une permission de stock répond au moins à deux questions. La personne peut-elle effectuer l’action ? Sur quels enregistrements et quelles données peut-elle le faire ? Un opérateur peut, par exemple, consulter les pierres du coffre qui lui est attribué, mais ne pas avoir à corriger leur coût ni à modifier le stock d’un autre site. Une personne peut être habilitée à produire un fichier destiné aux acheteurs sans avoir le droit d’exporter les prix fournisseurs. Un droit visible dans l’interface n’est donc pas une description suffisante du périmètre métier.

Le [glossaire du NIST sur le moindre privilège](https://csrc.nist.gov/glossary/term/least_privilege) présente le principe selon lequel les droits doivent rester limités à ce qui est nécessaire à la tâche. La [publication NIST SP 800-53, révision 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) traite de séparation des tâches et de moindre privilège dans ses contrôles AC-5 et AC-6. Ce sont des repères généraux pour structurer une politique. Ils ne prouvent ni qu’un logiciel les applique comme prévu ni qu’une entreprise satisfait à une obligation particulière.

Partez d’une journée réelle. Demandez qui répond à un acheteur, qui prépare des pierres au coffre, qui les reçoit à l’autre site, qui rapproche une facture et qui tranche un écart de comptage. Ajoutez les absences et les périodes de forte activité. Vous obtiendrez ainsi des actions concrètes à attribuer plutôt que deux profils extrêmes : tout voir ou ne rien pouvoir faire. Fixez aussi qui est responsable de chaque décision lorsque les données sont contradictoires. Le droit de rectifier une donnée ne devrait pas se déduire du simple fait d’être la première personne à avoir remarqué une erreur.

## Distinguer consultation, modification et décision

Pour la **consultation**, listez les champs autorisés à chaque rôle. Les caractéristiques de la pierre, son état de disponibilité et les informations approuvées pour un acheteur n’ont pas le même public que le coût, les termes fournisseur ou une pièce de rapprochement. Vérifiez aussi les lignes concernées : la visibilité de stock peut être limitée à un lieu ou rester plus large pour certains besoins commerciaux, si votre solution et votre politique le permettent. Ne présumez pas que la visibilité du stock dans une vue impose les mêmes droits ailleurs.

Pour la **modification**, distinguez une correction de description, une opération qui change l’emplacement ou le statut, et une opération qui réduit le stock ou en modifie la valeur. Ces gestes ont des conséquences différentes. Une demande de correction peut être ouverte par la personne qui a vu l’écart, puis revue par une personne disposant de la compétence et des pièces appropriées. La possibilité de préparer une demande ne vaut pas autorisation de prendre la décision finale. Inversement, une personne habilitée à approuver ne doit pas avoir à se connecter au compte de l’opérateur pour examiner le motif.

L’**export** et l’**attribution des droits** sont des actions distinctes. Un export peut contenir davantage de lignes ou d’informations que l’écran qui l’a déclenché ; vérifiez le fichier réellement généré, pas seulement le nom du bouton. L’administration des comptes permet de fournir ou retirer un accès, mais ne constitue pas à elle seule une délégation de décision sur les pierres. Documentez qui approuve l’accès demandé et qui l’applique. Pour une petite équipe, même une validation écrite courte est plus utile qu’un profil très large dont personne ne sait expliquer l’origine.

## Cas ACL-049 : le trajet d’une pierre entre deux sites

Dans l’exemple fictif ACL-049, le négociant a deux sites et souhaite déplacer le diamant non monté D-049. Les exemples de droits ci-dessous décrivent une politique de travail, pas un paramétrage prévu d’office. L’équipe doit vérifier séparément si les restrictions sont prises en charge et comment elles sont appliquées.

| **Rôle** | **Accès nécessaire** | **Limite retenue dans le cas** |
|---|---|---|
| Commercial | Voir disponibilité et caractéristiques ; utiliser l’export approuvé destiné à l’acheteur | Pas de coût ni de conditions fournisseur dans cette consultation ou cet export |
| Opérateur du coffre | Créer le transfert pour son emplacement attribué | Ne valide pas sa propre sortie exceptionnelle ou radiation du stock |
| Réceptionnaire du second site | Confirmer la réception physique à destination | Ne confirme pas une réception non constatée |
| Responsable autorisé | Examiner et approuver un ajustement ou une radiation | Décide indépendamment de la personne ayant initié le dossier |
| Finance | Lire le coût et les justificatifs fournisseur pour rapprochement | N’a pas besoin par défaut de créer un mouvement de coffre |
| Administration | Fournir, modifier ou retirer un accès validé | Ne s’auto-approuve pas de transaction commerciale par défaut |

Le commercial vérifie que D-049 convient à une demande et prépare le fichier qu’il est autorisé à partager. Il voit les données utiles à cette réponse, mais ni le coût ni les termes d’achat. L’opérateur du coffre prépare ensuite le transfert depuis son site. Son action déclenche une demande ou une trace d’expédition selon le processus retenu ; elle ne remplace pas le contrôle physique par le réceptionnaire. Ce dernier vérifie la pierre à destination et confirme la réception. Tant que la confirmation requise manque, le transfert reste en attente. Un statut « en transit » n’est pas la preuve que la pierre est arrivée.

Si la pierre attendue ne correspond pas aux pièces ou que sa réception ne peut pas être constatée, le dossier reste ouvert pour investigation interne. Une demande d’ajustement n’équivaut pas à une radiation. Dans ACL-049, le responsable autorisé examine la pièce d’origine, le motif et les justificatifs disponibles avant de prendre une décision indépendante. La finance rapproche ensuite les éléments de coût et les justificatifs fournisseur, sans avoir besoin d’effectuer elle-même l’opération de coffre par défaut. Le rôle d’administration traite les accès ; il ne remplace aucun de ces contrôles métier.

Le même cas révèle un piège fréquent : ce n’est pas parce qu’une personne remplace le responsable pendant sa pause qu’elle doit récupérer tous ses droits en permanence. Si le remplacement exige une action particulière, définissez le périmètre, la personne qui approuve, la durée et la façon de rendre le rôle normal. L’accès est ensuite revu et, s’il n’est plus nécessaire, retiré. Un changement temporaire ne doit pas se transformer silencieusement en autorisation durable.

## Écrire les règles métier qui accompagneront les profils

Commencez par un petit registre : rôle, tâche, données nécessaires, emplacement ou population concernée, opération permise, responsable qui approuve et fréquence de revue. Pour une règle importante, donnez un exemple concret qui montre à la fois ce qui est permis et ce qui ne l’est pas. « Transferts : opérateur » dit peu de choses. « Prépare les transferts depuis le coffre attribué ; ne décide pas de sa propre radiation » donne une limite que l’équipe peut appliquer et vérifier. Gardez une trace de la version de cette règle et de ses modifications.

Une permission granulaire peut être utile sans être disponible partout. Si la solution ne distingue pas deux gestes que votre politique doit séparer, ne cochez pas simplement la case du contrôle dans votre grille. Choisissez un processus compensatoire pris en charge : attribuer l’action finale à un rôle plus restreint, limiter le périmètre du processus ou faire effectuer une revue indépendante documentée. L’approche doit rester proportionnée au risque et au volume. Une revue qui ne peut pas être effectuée dans le délai prévu n’apporte pas la même assurance qu’un contrôle effectivement appliqué.

Lorsque l’équipe est trop petite pour séparer immédiatement toutes les tâches, nommez une seconde personne habilitée, par exemple un propriétaire qui ne s’est pas chargé de l’opération, pour vérifier les événements désignés. Convenez du délai, des éléments examinés et des actions en cas d’absence de preuve. Cette solution n’équivaut pas nécessairement à une approbation préalable : décrivez honnêtement quand le contrôle intervient et quelles opérations ne peuvent pas avancer avant lui. Les comptes restent individuels, afin que la personne qui a préparé ou approuvé chaque action puisse être identifiée.

## Tester avec des comptes autorisés et des pierres fictives

Préparez des enregistrements fictifs et des comptes explicitement autorisés pour la recette. Rejouez d’abord des gestes légitimes : consultation commerciale, création du transfert, confirmation par la destination, examen d’un ajustement, puis rapprochement financier. Pour chaque geste, comparez le résultat attendu et celui réellement observé. Ne concluez pas qu’un rôle fonctionne parce qu’un administrateur a réalisé la démonstration sous un profil plus large. La personne qui teste doit pouvoir dire de quel rôle et de quelles données de test provient le résultat.

Vérifiez ensuite les limites prévues par la politique sur le même échantillon, à l’aide des fonctions normales de contrôle autorisées. Confirmez, par exemple, que le fichier de l’acheteur ne présente pas les coûts et les termes fournisseur, même si ces champs existent dans la fiche interne. Comparez les colonnes et lignes de la liste commerciale, des vues pertinentes et de l’export ; si le périmètre souhaité est limité à un site, vérifiez les deux sites fictifs. Contrôlez que le transfert sans confirmation de réception reste en attente et que la décision finale d’ajustement est rattachée au rôle prévu. Gardez les pièces de recette sans informations commerciales réelles.

Une revue doit aussi couvrir le cycle de vie des accès. Pour un nouveau collaborateur, partez du rôle approuvé et testez une tâche représentative avant de le laisser traiter des pierres réelles. Pour un changement de poste, vérifiez les droits à retirer autant que ceux à ajouter. Pour un départ, confirmez la révocation selon le processus convenu et réattribuez les dossiers ouverts sans reprendre l’identifiant de la personne. Si une habilitation exceptionnelle a une échéance, vérifiez son retrait à cette date. Consignez le responsable, la date et les exceptions non closes.

Il est utile de vérifier le résultat après une évolution des colonnes et des modèles d’export. Un modèle destiné à un acheteur peut rester inchangé pendant longtemps puis recevoir un champ supplémentaire lors d’une mise à jour. Examinez la première sortie après modification, et faites valider le contenu avant diffusion. De même, si le négoce ouvre un nouveau coffre ou reprend un stock, testez le rattachement des rôles à ces nouveaux enregistrements. Une politique conçue pour deux sites n’est pas nécessairement correcte au troisième sans une revue de périmètre.

## Vérifier les capacités du logiciel, puis attribuer les responsabilités

La page [inventaire de diamants de Carat Logic](/fr/features/diamond-inventory) décrit la possibilité de limiter par rôle l’accès à des données sensibles comme les prix de revient ou les détails fournisseur, de choisir les colonnes exportées, et de suivre les emplacements, le comptage ainsi que l’expédition et la réception. Elle ne suffit pas à établir que les droits se règlent par site et par action dans votre configuration, ni qu’un contrôle d’approbation indépendant est automatiquement imposé. Elle ne permet pas non plus de déduire une couverture intégrale de l’historique ou un mode de connexion donné.

Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), prenez une version fictive d’ACL-049. Demandez à voir les rôles séparément, l’export acheteur tel qu’il sera reçu, le dossier de transfert encore en attente, l’affectation des emplacements et les preuves disponibles pour un ajustement. Demandez aussi qui peut modifier un accès, si les autorisations exceptionnelles peuvent expirer dans votre configuration et comment les révoquer. Lorsque le logiciel et le processus interne se partagent le contrôle, écrivez qui vérifie quoi. Vous saurez ainsi distinguer une capacité effectivement observée d’une règle que votre équipe doit faire respecter par ailleurs.

Pour conserver une recette exploitable, associez à chaque test une date, une version de la configuration et un résultat attendu. Si le comportement ne correspond pas à la politique, désignez le responsable de l’écart et la prochaine vérification. Ne donnez pas le feu vert à l’export externe ou au mouvement final tant que le contrôle indispensable n’est pas confirmé.

## Questions fréquentes

### Un commercial doit-il pouvoir lire le coût des diamants ?

Pas par défaut s’il doit seulement identifier les pierres adaptées et répondre avec des informations approuvées. Si certaines tâches justifient un accès au coût, documentez la finalité et le périmètre au lieu de l’étendre à tout le rôle commercial.

### Comment éviter de communiquer les conditions fournisseur à un acheteur ?

Utilisez un modèle validé pour l’acheteur et ouvrez le fichier produit avec des données fictives avant de le mettre en service. Contrôlez les colonnes visibles et les lignes incluses.

### L’opérateur peut-il approuver son propre ajustement ?

Dans ACL-049, non : l’opérateur initie le dossier et un responsable habilité examine et décide indépendamment. Une petite équipe doit prévoir une solution de revue identifiable si la séparation immédiate n’est pas possible.

### Quand faut-il marquer un transfert comme reçu ?

Après la confirmation physique prévue par le processus à destination. Tant que cette confirmation manque, ne présentez pas le transfert comme terminé.

### La finance a-t-elle besoin de déplacer des pierres dans l’outil ?

Pas pour le simple rapprochement des coûts et pièces fournisseur. Si elle a aussi une mission opérationnelle, définissez le droit distinctement et vérifiez sa compatibilité avec les contrôles existants.

### L’administrateur doit-il pouvoir valider toutes les transactions ?

L’administration des accès ne constitue pas à elle seule une délégation de décision commerciale. Attribuez ce pouvoir par un processus métier séparé si cela est justifié.

### Peut-on partager un compte pour assurer le service en cas d’absence ?

Préférez des comptes nominatifs et une délégation limitée dans le temps. Un compte partagé empêche de déterminer facilement qui a agi et quels accès retirer à la fin du remplacement.

### Que contrôler lorsqu’une personne change de rôle ?

Comparez les droits actuels avec ses nouvelles tâches, retirez ceux devenus inutiles, testez les nouveaux besoins et consignez qui a approuvé le changement.

### À quel moment retester un export de stock ?

Avant son premier usage externe et après un changement de modèle, de colonnes, de périmètre ou de données sources. Le contrôle porte sur le fichier généré, pas uniquement sur les paramètres.

### Comment savoir si les limites par site sont disponibles ?

Demandez à les vérifier dans votre configuration avec deux sites fictifs et des comptes autorisés aux rôles distincts. Si une limite n’est pas prise en charge, définissez une mesure de contrôle explicite.
