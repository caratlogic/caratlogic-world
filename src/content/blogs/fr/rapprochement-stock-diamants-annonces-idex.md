À 14 h 07, le fichier d’échange confirme la réception d’une opération envoyée à 13 h 58. Entre-temps, à 14 h 05, un diamant a quitté le stock vendable pour un mémo. Une interface qui affiche en premier le message arrivé le plus tard peut laisser croire que la situation est réglée. Elle ne l’est pas : le message de 14 h 07 porte sur une demande née avant la décision commerciale. Pour savoir si un acheteur peut encore voir la pierre sur IDEX, il faut identifier l’annonce, retrouver la version en jeu et examiner séparément l’état du canal. Le rapprochement sert précisément à traiter ces désaccords entre systèmes, sans sacrifier la continuité du négoce.

## Définir ce que l’on rapproche

Le [réseau de négoce IDEX](https://api.idexonline.com/DiamondTradingNetwork) présente des moyens de gestion du stock par API ou FTP, et la [documentation Manage Listings](https://api.idexonline.com/DiamondTradingNetwork/ManageListings) indique que cette voie permet de synchroniser un inventaire avec IDEX. Ces sources ne décrivent pas à elles seules le fonctionnement exact de votre configuration. Avant de choisir une méthode de contrôle, identifiez les accès disponibles pour votre compte, les types de mises à jour pris en charge et les informations effectivement retournées. Ne supposez pas qu’une réponse contient toujours chaque détail de la fiche, ni qu’une mise à jour est visible dès sa réception.

Distinguez aussi vos annonces de vendeur d’un flux destiné à présenter une sélection de diamants sur un site. [IDEX Onsite](https://www.idexonline.com/OnsiteLP) décrit notamment une recherche intégrée et des flux de stock sélectionné, associés à des conditions de souscription. La présence d’une pierre dans ce type de flux, ou son absence, ne constitue pas un inventaire fiable de vos propres pierres détenues. Définissez avant chaque contrôle le compte vendeur et la surface examinée. Cela évite de corriger le registre interne après avoir consulté un flux dont le contenu, les filtres ou l’usage ne correspondent pas à votre annonce.

| **Élément** | **Question à poser** | **Preuve à conserver** |
|---|---|---|
| Fiche de stock | Quelle pierre et quelle version ? | Référence interne, rapport et statut validé |
| Annonce | Quel compte et quelle annonce ? | Référence de l’annonce ou rapprochement confirmé |
| Mise à jour | Quel envoi est concerné ? | Heure, version et résultat connu |
| Vue du canal | Qu’est-ce qui est visible ? | Observation datée avec accès autorisé |
| Exception | Qui corrige et qui vérifie ? | Décision, responsable et contrôle de clôture |

## Établir une correspondance qui résiste aux ressemblances

Partez d’une référence de stock stable, par exemple D-062. Associez-la au compte vendeur concerné et à la référence d’annonce effectivement disponible dans votre outil ou dans les sources du canal. Une référence marchande n’est pas une référence universelle. Si plusieurs sociétés, équipes ou emplacements travaillent ensemble, précisez quelle entité détient la fiche et laquelle publie l’annonce. Lorsque vous n’avez pas d’identifiant d’annonce fiable, l’état doit rester à confirmer. Il vaut mieux isoler un cas non rapproché que retirer ou modifier l’annonce d’un autre vendeur, ou la mauvaise annonce de votre propre compte.

Le rapport aide à trancher, mais ne doit pas être utilisé seul lorsqu’il existe un doute. Identifiez son émetteur et sa référence, rapprochez-les de la pierre puis vérifiez ce qui caractérise l’annonce : catégorie, forme, poids et mesures utiles. Si deux diamants sont ronds et pèsent tous deux 1,24 ct, leur poids identique ne justifie aucun rapprochement automatique. Une ligne sans référence exploitable peut être envoyée au responsable du stock pour examen du document et du parcours de la pierre. Une photographie ou des dimensions complémentaires peuvent éclairer le contrôle, mais elles ne réparent pas un lien d’origine manquant.

Gardez les anciennes correspondances lorsque l’annonce change, sans réutiliser l’ancienne référence pour une autre pierre. Une correction d’identité, un changement de compte et une nouvelle annonce après retrait sont des événements distincts. Si votre fichier remplace systématiquement l’ancienne valeur, une réponse tardive relative à la première annonce risque alors d’être attribuée à la seconde. Un court journal de concordance, avec dates, motif et validation, suffit à montrer ce qui était vrai lors de l’envoi et ce qui est vrai au moment du contrôle.

## Respecter l’ordre des décisions, pas celui d’arrivée des messages

Pour chaque modification, notez l’heure du changement commercial, la version de la fiche envoyée et l’heure à laquelle un résultat a été reçu ou observé. Utilisez une référence temporelle commune pour comparer les sources : si une équipe relève l’heure locale et l’autre l’UTC, conservez le fuseau dans les traces et convertissez les valeurs avant de les ordonner. L’ordre des courriels ou des notifications n’est pas une preuve suffisante. Une ancienne opération peut mettre plus de temps à être traitée qu’une opération plus récente, ou l’interface peut afficher les messages selon leur heure de réception.

Le registre interne approuvé reste la référence pour décider si la pierre est vendable par votre équipe. Une réponse indiquant un changement réel sur IDEX doit être examinée, mais ne doit pas remplacer une décision interne plus récente sans preuve et sans validation. Inversement, un registre exact ne prouve pas que le canal a assimilé la décision. En cas de décalage, protégez les décisions commerciales des deux côtés : n’engagez pas la pierre et vérifiez l’état visible, au lieu de supposer qu’un seul système vous renseigne sur tout.

Traitez les relances avec la même prudence. Une absence de réponse ou une réponse incertaine ne permet pas de conclure à un échec. Si l’envoi de 13 h 58 proposait la pierre comme disponible, le renvoyer à 14 h 10 sans vérifier le statut approuvé pourrait propager une condition périmée. D’abord, recherchez si l’opération d’origine a été traitée et quel est l’état de l’annonce aujourd’hui. Ensuite, si un nouvel envoi est requis, préparez-le à partir de la version courante et des instructions de votre configuration. Documentez le lien avec la première opération pour éviter de résoudre deux fois la même exception.

## Trier les écarts selon leur effet sur l’acheteur

Un diamant indisponible mais encore visible comme disponible est prioritaire. L’équipe peut recevoir une demande qu’elle ne peut pas satisfaire, ou créer un engagement concurrent. Suspendre sa remise en circulation interne protège une partie du processus, mais ne retire pas l’annonce. Vérifiez la vue ou le statut autorisé, puis appliquez la procédure de correction ou de suspension disponible pour le compte. Si vous ne pouvez pas confirmer le résultat, nommez un responsable et gardez le dossier ouvert. Ne laissez pas l’exception disparaître après un seul nouveau message.

Un diamant disponible dans le registre mais absent d’IDEX demande une autre décision. Vérifiez d’abord si sa publication était autorisée et prévue. L’absence n’est pas une anomalie si la pierre n’était pas destinée à ce canal. Lorsque la publication était attendue, cherchez l’annonce sous le bon compte et vérifiez si une nouvelle référence a été attribuée, plutôt que de republier immédiatement. Si les preuves restent contradictoires, traitez la ligne comme un problème d’identité ou de traitement avant d’autoriser un nouvel envoi. Cette étape empêche de créer deux annonces pour une même pierre.

Un écart de prix nécessite de comparer le montant, la devise, la base de calcul lorsqu’elle est pertinente et la dernière approbation. Une différence de présentation ne devrait pas être confondue avec un prix erroné. Une différence de devise, en revanche, peut changer la proposition commerciale même si les chiffres affichés sont identiques. Pour un écart de poids ou de catégorie, revenez à l’identifiant de la pierre et au document applicable. Corrigez la source ou le transfert selon la cause constatée ; copier simplement la valeur visible dans le registre effacerait potentiellement l’indice d’une mauvaise correspondance.

## IDX-062 : un accusé tardif après un départ en mémo

Dans le cas fictif IDX-062, D-062 est un diamant naturel rond de 1,24 ct. L’équipe transmet sa disponibilité à 13 h 58. À 14 h 05, la pierre passe en mémo et la personne habilitée l’enlève du stock vendable. À 14 h 07, un accusé concernant l’export de 13 h 58 arrive. Le journal indique à quelle version du dossier cet accusé se rattache. Il ne confirme en rien que la pierre est revenue, que le mémo est terminé ou qu’une autre opération a rendu D-062 à nouveau vendable. Un traitement qui remettrait automatiquement à jour le dernier statut sur la seule base de l’heure de réception ferait remonter l’ancien état.

Le responsable du canal vérifie la référence et le compte, puis contrôle l’état effectivement observable. Si D-062 est encore proposé comme disponible, il suit la procédure autorisée de mise à jour ou d’escalade et demande un second contrôle après traitement. Une relance sans rapport avec la décision du mémo ne doit pas rouvrir l’annonce. Si la vue est déjà correcte, le responsable consigne l’heure et la preuve et clôt l’écart d’ordre des messages, sans renvoyer inutilement la disponibilité antérieure. Si une demande de mise en attente a été reçue entre-temps, elle est orientée vers l’équipe commerciale : elle n’est ni une vente ni une réservation confirmée.

Le même principe s’applique au retour du mémo. Un colis arrivé ou une notification reçue ne suffit pas pour remettre la pierre en circulation. L’équipe vérifie le retour, la disponibilité, les conditions commerciales et, s’il y a lieu, la version à rétablir sur IDEX. La réouverture repose alors sur une nouvelle décision explicite, non sur l’ancien accusé de 14 h 07. En cas de contrôle ultérieur, trois traces expliquent le dossier : la décision de 14 h 05, la réponse de 14 h 07 liée à l’envoi antérieur, puis la nouvelle autorisation éventuelle.

## Mettre le contrôle dans la routine commerciale

Convenez d’un responsable du registre et d’un responsable de la visibilité sur le canal, même si la même personne assure les deux fonctions dans une petite structure. Préparez une liste courte des exceptions : référence, compte, version interne, mise à jour concernée, état constaté, action et responsable. Au début de la journée, passez en revue les exceptions ouvertes. En cours de journée, créez un contrôle ciblé lors des mouvements sensibles : envoi sur mémo, vente validée, retour, changement important de prix ou correction d’un rapport. Le rythme et le délai d’intervention doivent correspondre à votre volume d’affaires et à la manière dont votre compte signale les changements.

Ne comptez pas uniquement le nombre de lignes exportées. Suivez combien d’annonces sont effectivement rapprochées, combien d’écarts attendent encore une preuve et combien de fiches ont nécessité une intervention répétée. Si la même annonce réapparaît régulièrement dans la liste des écarts, vérifiez l’autorité de la source et l’ordre des événements, au lieu de surveiller la ligne à la main indéfiniment. Avant de clôturer un dossier, un contrôleur doit pouvoir expliquer quelle version doit être visible, ce qui a été observé et qui a autorisé la correction.

Testez aussi la passation du dossier à un collègue. Remettez-lui uniquement le journal d’exceptions et les références des preuves, puis demandez-lui de retrouver l’annonce et de confirmer le statut attendu sans solliciter la personne qui a fait le premier contrôle. Si le collègue doit deviner de quel compte il s’agit, retrouver un message dans une boîte personnelle ou interpréter une date dépourvue de fuseau, la trace est insuffisante. Ajoutez les références manquantes à la procédure, pas les détails des communications internes à l’annonce de l’acheteur. Cette passation prépare les absences et les changements d’équipe.

La [connexion IDEX de Carat Logic](/fr/integrations/idex) est présentée comme un moyen d’envoyer le stock vers IDEX et de recevoir des mises à jour commerciales dans Carat Logic. Les champs pris en charge, le mode de réponse et le comportement des relances doivent cependant être vérifiés pour votre projet ; la présentation publique ne suffit pas à les déduire. Pour [demander une démonstration](/fr/contact-us?tab=demo), apportez une fiche fictive, un changement de statut et deux messages reçus dans le désordre. Demandez à voir comment l’équipe retrouverait la bonne annonce, protégerait le statut le plus récent et vérifierait ce que voient les acheteurs.

## Questions fréquentes

### Quel identifiant employer pour rapprocher le stock et une annonce IDEX ?

Partez de votre référence de stock, puis associez-la à celle de l’annonce et au compte vendeur lorsqu’elles sont disponibles. Utilisez le rapport et les caractéristiques comme preuves complémentaires.

### Un accusé de réception signifie-t-il que la pierre est visible ?

Non. Lisez ce que l’accusé confirme, puis vérifiez la visibilité avec les informations ou l’accès autorisés. Les deux étapes ne prouvent pas le même état.

### Que faire lorsqu’un ancien message arrive après un passage en mémo ?

Reliez le message à sa version ou à son envoi d’origine. Maintenez la décision commerciale récente, puis vérifiez si l’annonce du bon compte reflète cette décision.

### Faut-il renvoyer une mise à jour si la réponse manque ?

Pas avant d’avoir vérifié si la première opération a été traitée. Si une relance est nécessaire, préparez-la à partir du statut approuvé au moment du nouvel envoi.

### Une pierre en mémo est-elle vendue ?

Non. Le mémo et la vente sont des événements distincts. Une pierre en mémo peut être indisponible pour votre canal sans que la vente ait été conclue.

### Peut-on utiliser un flux IDEX Onsite pour contrôler les annonces du compte vendeur ?

N’assimilez pas une sélection de stock issue d’un flux destiné à un site à la vue de vos annonces de vendeur. Identifiez le compte et la surface exacte à contrôler.

### Comment réagir si deux annonces semblent correspondre à la même pierre ?

Vérifiez les références, les comptes, l’origine du rapport et l’historique des mises à jour. Bloquez toute nouvelle publication jusqu’à ce que la correspondance soit confirmée.

### Pourquoi vérifier la devise même si le prix affiché semble correct ?

Un même montant numérique dans deux devises représente des conditions différentes. Rapprochez devise, montant et base de prix avec l’approbation commerciale.

### Quand considérer l’écart comme résolu ?

Après avoir observé l’état attendu avec une preuve datée, ou après avoir documenté une décision autorisée lorsqu’aucune correction n’est nécessaire. Une simple relance ne clôt pas l’écart.

### La connexion IDEX supprime-t-elle le contrôle par l’équipe ?

Non. Elle relie les échanges et le stock, mais l’équipe doit déterminer les décisions autorisées et vérifier les cas de divergence selon les possibilités du compte.
