## En bref

Échangez une référence de stock stable, des caractéristiques approuvées, l’état de disponibilité et la révision attribuée par le système de référence. Ajoutez un prix uniquement dans le périmètre du partenaire qui peut le recevoir. Dans le cas fictif API-058, D-058 est un diamant naturel rond non monté de 1,23 ct. La révision 17 l’indique disponible ; la révision 18 l’indique réservé. Si la révision 17 arrive tardivement, le système destinataire conserve l’état réservé. Un deuxième exemplaire de la révision 18 ne crée ni autre offre ni autre réservation. Les coûts, fournisseurs et données sensibles relatives à la clientèle restent en dehors de l’échange. Documentez ce que signifient une valeur absente, une valeur vide et un retrait, puis contrôlez les écarts sur des données de test approuvées.

## Partir du besoin du partenaire, pas des colonnes du registre

Une équipe d’inventaire et un partenaire n’ont pas les mêmes questions. Le premier conserve tout ce qui permet de gérer des achats, des réservations et des mouvements. Le second peut n’avoir besoin que des références qu’il est autorisé à présenter, de leurs caractéristiques et du dernier état connu. Si l’intégration reproduit toutes les colonnes de l’inventaire, les deux parties doivent ensuite rechercher lesquelles étaient réellement nécessaires. Commencez plutôt par décrire ce que le système destinataire doit pouvoir faire : afficher des articles, retirer une offre, indiquer qu’une pierre n’est plus disponible ou présenter un prix dans son propre périmètre.

Conservez la lecture seule comme point de départ, sauf si un autre besoin est explicitement approuvé. Un partenaire capable de lire l’état d’une pierre n’a pas pour autant à écrire une réservation. Si un flux doit transmettre une demande de réservation, définissez séparément qui peut la recevoir, ce que signifie son enregistrement et quand un état devient effectif. L’acceptation d’un message ne veut pas dire que la pierre est réservée ou vendue. Dans API-058, le destinataire reçoit le résultat d’un changement de stock ; il ne prend pas lui-même l’engagement.

Identifiez le système qui fait foi pour les champs échangés. L’identifiant et l’état opérationnel peuvent dépendre du registre de stock, tandis qu’un prix particulier doit provenir d’une offre approuvée pour le compte. Fixez qui décide de chaque donnée et qui corrige une anomalie. Évitez de désigner deux applications comme sources concurrentes du même statut. Lorsqu’une vue externe ne correspond pas au registre, la procédure doit indiquer où vérifier le dernier état autorisé et à qui signaler l’écart. Le fait qu’une donnée soit visible sur un site partenaire ne lui donne pas priorité sur le système de référence.

## Construire un dictionnaire que les deux équipes comprennent

Une référence interne doit distinguer l’article des autres et rester stable au fil du flux convenu. N’utilisez pas le numéro du rapport comme substitut à cette référence. Un rapport a son propre émetteur, son numéro et son périmètre. Un dossier peut être révisé ou enrichi sans que le numéro de stock change. Renseignez séparément les renseignements de rapport approuvés pour l’échange, en indiquant de quel émetteur et de quelle pièce ils proviennent. Ne complétez pas un champ de statut de laboratoire en vous fondant uniquement sur la présence d’un numéro.

Définissez les unités et les valeurs autorisées pour chaque caractéristique. Pour D-058, le poids transmis correspond à 1,23 ct ; le destinataire sait qu’il est exprimé en carats et ne doit pas le convertir implicitement. La forme ronde, la nature déclarée dans le dossier approuvé et le statut non monté sont des propriétés distinctes. Une fiche qui manque d’une valeur ne doit pas recevoir une valeur de remplacement simplement pour apparaître dans les résultats de recherche. Si votre système local affiche les nombres avec une virgule, prévoyez comment le format convenu représente la valeur et comment la vue partenaire l’affiche. N’utilisez pas une correction de format pour changer la donnée.

| **Groupe de données** | **Contenu approprié** | **Règle de contrôle** |
|---|---|---|
| Article | Référence de stock stable et caractéristiques approuvées | Confirmer les unités et les valeurs admises |
| Disponibilité | État autorisé, révision et horodatage source en UTC | Distinguer réception et changement d’origine |
| Offre | Prix et devise pour le compte approuvé, si prévu | Ne pas en faire un prix universel |
| Rapport | Émetteur, numéro et détails autorisés s’ils existent | Ne pas confondre rapport, article et statut |
| Informations internes | Aucun coût d’achat, fournisseur ni donnée sensible de clientèle | Exclure à la construction du flux |

La définition des champs doit préciser lesquels sont requis, facultatifs ou interdits et comment traiter une donnée non valide. Le [référentiel OpenAPI](https://spec.openapis.org/oas/) peut servir à documenter un contrat existant, avec les formats, les champs et des exemples autorisés. Ce n’est pas la preuve qu’un produit met en œuvre une interface donnée. Même un contrat bien présenté doit être confronté à des exemples convenus par les partenaires : un état en attente, une pierre retirée, un prix réservé à un seul compte et un renseignement gemmologique non fourni. Pour chaque exemple, les deux équipes doivent pouvoir décrire le résultat attendu sans devoir lire l’application de l’autre.

## Cas API-058 : ne pas laisser une ancienne révision rétablir une offre

D-058 est un diamant naturel rond et non monté de 1,23 ct dans cet exemple entièrement fictif. Le prix d’offre de 5 200 € peut accompagner la sélection uniquement pour un partenaire ou un compte autorisé. Le document d’échange ne transmet pas le coût d’achat, le fournisseur ou des données sensibles de clientèle. La révision 17 de l’article est publiée comme disponible. Après enregistrement de la réservation dans le système de référence, la révision 18 est publiée avec l’état réservé. Réceptionner puis afficher ces deux valeurs demande de retenir non pas la dernière heure d’arrivée, mais l’ordre des révisions attribuées à la source.

| **Message reçu pour D-058** | **État local avant réception** | **Décision attendue** |
|---|---|---|
| Révision 17, disponible | Aucun état plus récent | Accepter et afficher si le canal l’autorise |
| Révision 18, réservé | Révision 17 | Accepter et retirer l’offre disponible |
| Révision 17 reçue tardivement | Révision 18, réservé | Ignorer comme ancienne ; conserver la réservation |
| Deuxième exemplaire de la révision 18 | Révision 18, réservé | Ignorer le doublon ; ne rien créer de plus |

Dans cet exemple, la révision correspond à l’article dans le périmètre de l’intégration. Définissez clairement ce périmètre dans le contrat afin de ne pas comparer des révisions de deux références ou de deux flux différents. L’horodatage en UTC de l’événement source aide à rapprocher les observations ; l’heure de réception sert à examiner le transport et le retard. L’une ne remplace pas l’autre. Un échange retardé peut arriver après une information plus récente, et deux applications peuvent enregistrer des horloges différentes. Le destinataire ne doit pas interpréter sa dernière heure de lecture comme un ordre de remise en vente.

Le même enregistrement reçu deux fois ne doit pas créer deux lignes de stock ou deux réservations. Si deux messages portent la même révision mais des contenus incompatibles, ne choisissez pas l’un pour gagner du temps ; faites examiner l’écart avec la source et gardez l’état autorisé connu tant que la divergence n’est pas résolue. La réservation reste distincte d’une vente, et l’absence de mise à jour ne confirme pas la disponibilité. Pour répondre à une demande réelle, revenez à la source tant que le canal destinataire ne présente pas un état vérifié.

## Distinguer champ absent, valeur vide et retrait

Un message qui ne contient pas un champ n’exprime pas toujours la même décision qu’un message qui indique expressément que sa valeur n’est pas renseignée. Définissez la différence avant de connecter les applications. Dans une mise à jour partielle, un champ absent peut signifier que cette révision ne le modifie pas. Un champ présent avec une valeur vide explicite peut indiquer, dans le périmètre convenu, qu’il faut effacer une ancienne information. Dans un enregistrement intégral, l’absence d’un attribut requis peut au contraire rendre le message non valide. Aucun de ces comportements ne doit dépendre d’une supposition du destinataire.

Pour les prix, une valeur absente n’autorise ni à afficher zéro, ni à publier l’ancien prix sans vérifier la règle, ni à utiliser celui d’un autre partenaire. Si l’offre doit être retirée, représentez le retrait de manière explicite. Séparez le retrait d’une offre, la réservation de la pierre et la fermeture définitive du dossier d’inventaire. Un partenaire peut devoir cesser de montrer une offre alors que la pierre reste enregistrée pour un autre usage. Un retrait daté et identifiable permet de rapprocher les listes sans effacer l’historique de la référence.

Précisez aussi que la disparition d’un article dans un fichier ne signifie pas nécessairement qu’il faut le supprimer du catalogue. Un fichier peut être partiel ou avoir été constitué pour un compte différent. Si votre processus prévoit un relevé complet et une règle de rapprochement des absences, documentez le périmètre de ce relevé et la façon de détecter qu’il est incomplet. Ne supprimez pas des articles par comparaison avec un fichier dont la couverture n’a pas été confirmée. Un contrôle de retrait explicite reste plus facile à expliquer lors d’un écart.

## Écrire la procédure de reprise et les résultats possibles

Prévoyez des résultats simples à lire : accepté, ignoré ou rejeté. Un message accepté met à jour l’état attendu selon le contrat. Une ancienne révision ou un doublon peut être ignoré avec une raison conservée. Un message rejeté pour caractéristique non valide, révision contradictoire ou périmètre incorrect demande une revue ou une correction. Le journal doit permettre de retrouver la référence et la révision concernées, sans consigner des données exclues du flux. Attribuez la correction à un responsable identifié afin que des exceptions ne restent pas en attente sans action.

La [section 9.2.2 du RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) décrit ce que signifie l’idempotence pour des méthodes HTTP : répéter une requête conforme à cette propriété vise le même effet que l’exécuter une seule fois. Cela ne prouve pas que l’ensemble d’un flux traite chaque événement exactement une fois, ni que chaque étape de sa chaîne applique la même règle. Vérifiez au niveau du contrat métier ce qui advient si le message est répété, arrive tard ou reçoit une réponse incomplète. Dans API-058, l’attente est concrète : un doublon de la révision 18 ne modifie pas davantage le stock et ne multiplie pas les lignes du canal.

Écrivez les conditions d’une reprise : où reprendre, comment distinguer un échange déjà traité d’une nouvelle version et quand demander un rapprochement plutôt qu’un nouvel envoi automatique. Un statut incertain mérite une recherche dans la source ; ne lancez pas une série d’actions pour en deviner l’effet. Définissez le retour attendu pour les trois décisions et la manière dont l’équipe vérifie qu’un rejet a bien été corrigé. Séparez les messages qui nécessitent une intervention des résultats normaux tels qu’un doublon déjà pris en compte.

## Rapprocher les inventaires sans multiplier les données partagées

Utilisez un jeu approuvé d’exemples lorsque vous mettez le flux au point. Testez un article disponible, puis réservé, une mise à jour reçue deux fois, une révision ancienne arrivée tardivement et une offre retirée. Ajoutez un compte qui ne doit pas recevoir le prix de 5 200 €. Comparez non seulement ce qui a été accepté par le flux, mais aussi ce que le compte peut effectivement voir après publication. Une donnée correcte dans le registre ne dit pas si le partenaire affiche la bonne valeur ou laisse encore visible une ancienne offre.

À intervalles définis par l’équipe, comparez les références autorisées, les derniers états et les retraits attendus. Si D-058 reste visible comme disponible chez le partenaire, recherchez sa dernière révision reçue et rapprochez-la de la révision autorisée. Vérifiez si la différence vient du transport, du traitement ou de la publication ; ne modifiez pas l’état source pour faire disparaître un écart d’affichage. Cette comparaison peut se faire avec un ensemble limité d’identifiants et de valeurs commerciales approuvées, sans fournir les renseignements de fournisseur ou de coût. Réservez les pièces sensibles à leur dossier interne.

La page [inventaire diamants de Carat Logic](/fr/features/diamond-inventory) présente des fiches avec caractéristiques, informations de certificat, états de stock, champs personnalisés et contrôles d’export. La [présentation générale de Carat Logic](/fr) mentionne des connexions à des places de marché et l’accès à une clé API dans certaines offres. Ces pages ne garantissent pas l’existence d’un contrat ouvert correspondant aux champs de cet exemple. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), demandez la documentation du mode d’échange pertinent, les autorisations requises et les limites de configuration. Faites vérifier un exemple de réservation, une mise à jour ancienne et un retrait avant d’approuver la diffusion.

## Contrôler la mise en service et les changements de contrat

Avant le lancement, demandez à une personne indépendante de l’implémentation de lire le dictionnaire et les cas d’essai. Elle doit pouvoir expliquer à qui appartient le prix, ce que veut dire « réservé », quelle révision prévaut et comment traiter un champ absent. Accordez-vous ensuite sur la personne qui peut valider un changement de champ ou de définition. Si une source ajoute un attribut ou si le destinataire change la manière de présenter une disponibilité, vérifiez la compatibilité et l’autorisation de diffusion avant de l’utiliser. Une modification mineure du format peut avoir un effet commercial notable lorsqu’elle transforme un article réservé en article proposé.

## Questions fréquentes

### Quels champs faut-il partager en priorité ?

La référence de stock, les caractéristiques approuvées, la disponibilité et la révision source. Un prix ou un rapport ne s’ajoute que dans le périmètre autorisé.

### Le numéro de rapport peut-il remplacer la référence de stock ?

Non dans ce modèle. Le rapport a un émetteur, un numéro et un périmètre propres. L’article conserve son identifiant stable, même si son dossier change.

### Que faire si la révision 17 arrive après la 18 ?

Conservez la révision 18. Dans API-058, D-058 reste réservé et ne redevient pas disponible à cause de l’ancien message.

### Une révision reçue deux fois crée-t-elle une deuxième réservation ?

Pas dans le résultat attendu. La répétition de la révision 18 est reconnue comme doublon et ne crée aucune offre ni réservation supplémentaire.

### À quoi sert l’horodatage en UTC ?

Il situe le changement enregistré à la source. L’heure de réception sert à observer son arrivée ; elle ne doit pas remplacer la révision pour décider de l’ordre.

### Le prix de 5 200 € concerne-t-il tous les partenaires ?

Non. C’est un prix fictif réservé au périmètre approuvé dans API-058. Un autre partenaire n’en hérite pas.

### Que signifie un champ non fourni ?

Cela dépend du contrat : une mise à jour partielle peut ne pas le modifier. Distinguez l’absence, la valeur vide explicite et le retrait de l’offre.

### Faut-il inclure les coûts ou les noms des fournisseurs ?

Non. Écartez les coûts et renseignements fournisseurs, ainsi que les données sensibles sur les clients. N’échangez que ce qui est utile et approuvé.

### Une interface HTTP garantit-elle un traitement unique ?

Non. Les règles d’une méthode ne garantissent pas le traitement unique de toute la chaîne. Définissez et testez la gestion des répétitions et révisions.

### Comment confirmer qu’une offre retirée n’est plus diffusée ?

Vérifiez la décision de retrait dans le système de référence, la dernière révision prise en compte et la vue réelle du partenaire après publication.
