## En résumé

Pour tester un ERP diamant, demandez une session isolée dans laquelle votre équipe exécute un scénario au lieu de regarder une suite d’écrans. Partez de trois pierres fictives disponibles. Sortez deux pierres sous mémo, contrôlez la disponibilité de la troisième, traitez un retour partiel puis facturez uniquement la ligne approuvée. Vérifiez l’état de chaque pierre après chaque action et refaites les contrôles sous le rôle commercial. Terminez en ouvrant l’export destiné à l’acheteur.

Le scénario DEMO-084 tient dans une séance indicative de 45 à 60 minutes si les comptes et le jeu de données sont préparés. Il faut distinguer ce qui est démontré de ce qui reste à prouver. Une ligne de stock qui réapparaît trop tôt, une facture dupliquée ou un export client révélant le coût d’achat sont des résultats à consigner, pas des étapes à passer sous silence pour tenir le créneau.

## Préparer un bac à sable et fixer les règles du test

Demandez un environnement de démonstration distinct du stock réel. Les trois pierres, le destinataire fictif et leurs identifiants ne doivent correspondre à aucune transaction de production. Désactivez ou remplacez les sorties externes par des aperçus ou des copies internes approuvées. On ne vérifie pas un mémo en envoyant accidentellement une offre, un document de vente ou un message à une vraie personne. Vérifiez aussi que l’exercice n’alimente pas un système de facturation, un catalogue ou une place de marché réelle.

Pour que l’essai représente votre travail, demandez à un membre de l’équipe stock d’effectuer les mouvements, à un commercial de vérifier les états et à une personne de la finance d’examiner la facture. Le fournisseur peut expliquer le paramétrage, mais une autre personne doit pouvoir reproduire le résultat. Gardez un preneur de notes qui relève le rôle connecté, l’action, l’identifiant et l’état constaté. Si un accès ou une fonctionnalité ne peut pas être montré, indiquez pourquoi et prévoyez un contrôle supplémentaire selon son importance.

Convenez également de la définition de « disponible ». Une pierre déposée chez un client sous mémo n’est pas libre à la vente, même si le négociant en conserve la propriété. Une pierre reçue au retour n’est pas nécessairement autorisée immédiatement à être reproposée. Notez qui accepte le retour et à partir de quel moment la pierre redevient commercialisable. Le test ne doit pas imposer le libellé d’un écran, mais doit prouver le résultat, y compris sur la vue que le commercial utilise réellement.

## Scénario DEMO-084 : trois pierres, cinq états de référence

Préparez la pierre A de 1,02 ct, la pierre B de 0,80 ct et la pierre C de 1,20 ct. Utilisez des références fictives distinctes et reconnaissables, même si deux fiches ont une couleur ou une pureté semblable. Pour la démonstration, renseignez aussi un coût d’achat et un fournisseur fictifs dans des champs censés rester internes. L’objectif n’est pas de reconstituer toute la base de l’entreprise. Il est de pouvoir reconnaître une différence entre le registre de stock et la réponse donnée à un acheteur.

Si la séance porte aussi sur la reprise d’une liste existante, préparez un petit CSV que vous pouvez ouvrir et relire. Attribuez chaque colonne à un champ attendu et contrôlez après import les références, les décimales des poids et l’état initial des trois pierres. La [présentation de la gestion du stock de diamants de Carat Logic](/fr/features/diamond-inventory) décrit la correspondance des colonnes à l’import, la gestion des mémos, les retours partiels et les exports configurables. Montrez ces opérations pendant l’essai plutôt que de traiter la liste des fonctionnalités comme un résultat de test.

| **Étape** | **État commercial attendu** | **Preuve à relever** |
|---|---|---|
| Départ | A, B et C disponibles | Trois fiches visibles sous le rôle commercial |
| Mémo sortant A et B | Seule C reste libre | Référence du mémo et vue du stock actualisée |
| Réception de B, avant acceptation | B ne doit pas encore être proposée | Preuve de réception et statut avant validation |
| Retour de B accepté | B et C peuvent être proposées, A non | Validation du retour et état commercial de chaque fiche |
| A facturée | B et C restent éligibles, A n’est pas libre | Facture liée à A, état final et export contrôlé |

## Minutes 0 à 15 : vérifier le départ, puis ouvrir le mémo

Au départ, recherchez les trois pierres par référence, puis vérifiez les poids vus sous le rôle commercial. La sélection doit contenir A, B et C. Ne sautez pas cette vérification : si une pierre est déjà réservée ou absente avant le début, la suite ne permet pas de déterminer quand l’anomalie s’est produite. En cas de changement de données pendant l’essai, repartez d’un état de référence connu et consignez cette reprise.

L’utilisateur du stock ouvre ensuite un mémo sortant pour A et B à destination du contact fictif. Demandez au commercial d’actualiser sa vue sans lui indiquer quelles fiches il doit voir. Dans le stock à proposer, il ne doit rester que C. Comparez l’identifiant de la transaction et les deux identifiants de pierres. Le document et le résultat de la recherche doivent renvoyer aux mêmes objets. Si le système distingue une préparation de mémo d’un mémo effectivement approuvé, testez le passage attendu dans votre propre procédure et notez quand la disponibilité change.

Rejouez, en environnement isolé, une tentative de réémission du même événement ou demandez au fournisseur de montrer un mécanisme de détection pris en charge. Une simple seconde impression n’est pas la même chose qu’une seconde transaction. Recherchez le numéro du mémo et vérifiez si une deuxième sortie apparaît ou si l’opération est bloquée, signalée ou détectée lors du rapprochement. N’utilisez aucun circuit réel de création ou d’envoi de documents. Si l’éditeur ne peut pas démontrer comment le doublon serait détecté, marquez le point comme non prouvé.

## Minutes 15 à 30 : restituer B sans libérer A

Simulez le retour physique de la pierre B. Vérifiez que le retour partiel se rapporte au mémo d’origine et à B seule. La présence d’un document de réception ne suffit pas à dire que la pierre est de nouveau libre. Avant acceptation du contrôle convenu, un état d’attente ou un dispositif métier équivalent doit empêcher de la présenter comme disponible. Vérifiez les fiches sous le rôle commercial et, si la séance le permet, faites un export de contrôle à ce moment. Toute présence de A ou B dans un export de pierres libres avant la libération de B constitue un échec de ce critère.

La personne habilitée accepte ensuite le retour de B après le contrôle fictif requis. Demandez au commercial de retrouver B dans la sélection de pierres libres et vérifiez que C n’a pas changé et qu’A reste indisponible. Ouvrez la transaction d’origine, la trace du retour et la fiche de B. Si une pièce manque, notez si le sujet relève de permissions, de paramétrage ou d’absence de preuve. Ce n’est pas parce qu’un écran affiche un total correct que chaque ligne a suivi le bon parcours.

Prévoyez un contrôle inverse : depuis la fiche de B, un utilisateur autorisé peut-il retrouver l’origine du retour sans se faire expliquer le chemin par la personne qui l’a saisi ? Les identifiants doivent rendre ce contrôle possible même si le vendeur change de poste. Le test peut être réussi avec un lien direct, une recherche sur référence ou une autre méthode acceptable, à condition que la même référence mène à la bonne transaction et que le travail reste faisable dans votre délai opérationnel.

## Minutes 30 à 45 : convertir la ligne approuvée et contrôler l’export

Sur le mémo sortant, approuvez uniquement A pour facturation. Ouvrez la facture de test et contrôlez l’identité de la pierre, le poids de 1,02 ct, le lien avec le mémo, ainsi que l’absence de B et C sur la facture. La finance doit pouvoir retrouver les références utiles à son rapprochement. Le stock commercial doit montrer que A n’est pas libre à proposer tandis que B et C restent éligibles, sous réserve de leurs contrôles passés. Vérifiez à nouveau qu’une action répétée sur A ne crée pas une deuxième facture non détectée.

Faites produire une copie de liste destinée à l’acheteur avec le rôle que l’entreprise utilisera en production. Ouvrez le fichier obtenu et lisez les titres et les cellules : un paramétrage qui masque le coût à l’écran ne garantit pas que l’export le masque. Les seules pierres proposées dans ce scénario doivent être B et C, et les champs de coût d’achat et de fournisseur doivent être absents. Si un export retient des onglets supplémentaires ou des données hors vue, vérifiez également ces éléments. Conservez une copie approuvée du résultat fictif plutôt que de photographier des données commerciales réelles.

Faites ensuite comparer les capacités du commercial et de la finance. Le rôle commercial doit pouvoir faire le travail prévu sans récupérer une donnée réservée ; le rôle finance doit encore pouvoir accéder au coût que l’entreprise lui a autorisé. Testez de préférence avec deux comptes distincts. Une session d’administrateur, même présentée comme un aperçu des droits, ne montre pas toujours ce que verra un utilisateur limité après connexion.

## Minutes 45 à 60 : conclure sur les preuves, pas sur la qualité de la présentation

Utilisez une grille simple avec « réussi », « conditionnel » ou « échec ». Réussi signifie que l’action a été exécutée avec son rôle réel et que l’élément attendu est visible. Conditionnel signifie que le contrôle n’a pas pu être terminé, par exemple faute de compte finance ou de modèle client définitif, et qu’une personne a été nommée avec une date et une preuve attendue. Échec signifie que le résultat diffère de l’attendu : B est proposée avant acceptation, A apparaît encore libre après facturation ou l’export client révèle le coût. Pour un point qui touche la disponibilité ou la confidentialité, une réponse verbale ne remplace pas un nouveau test réussi.

Donnez un poids différent aux sujets. Une étiquette mal nommée que le fournisseur peut modifier ne présente pas la même conséquence qu’une facture émise en double ou une pierre promise deux fois. Avant la séance, décidez quels critères doivent passer pour que l’équipe puisse recommander une acquisition. Un enjeu non résolu ne doit pas être transformé en simple « remarque » parce que le reste de l’outil est convaincant. Demandez qui prendra en charge le nouveau test et quel résultat ferait changer la décision.

Le compte rendu doit rester lisible sans le récit de la démonstration. Pour chaque étape, gardez l’identifiant utilisé, le rôle, l’heure ou l’ordre des événements, la preuve et la conclusion. Si l’écran a été actualisé manuellement ou qu’une configuration a été changée entre deux étapes, notez-le. Une preuve montrant le bon résultat après une intervention n’établit pas que la version initiale fonctionne de la même manière. Un nouvel essai peut valider la correction, à condition de reprendre d’un état connu et d’utiliser les mêmes critères.

Quand deux éditeurs sont évalués, réutilisez les mêmes identifiants fictifs, statuts, rôles et seuils. Laissez chaque éditeur montrer son propre chemin, puis jugez la disponibilité, les références et la confidentialité indépendamment de la présentation de l’écran. Si un fournisseur doit configurer un scénario avant de le montrer, précisez ce travail dans votre évaluation. Un parcours facile à démontrer une fois n’est pas nécessairement facile à exploiter chaque semaine. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), communiquez le scénario à l’avance et demandez si vous pourrez faire les manipulations sous les rôles convenus.

## Mettre une preuve de côté pour le suivi

En fin de séance, demandez au fournisseur d’indiquer quels écrans, documents de test ou journaux son équipe prévoit de remettre. Choisissez des éléments que vous pouvez ouvrir sans dépendre d’une session de démonstration qui sera réinitialisée. Une référence fictive et une courte preuve avant et après suffisent souvent. N’accumulez pas une quantité de captures dont personne ne connaît l’objet. Le même compte rendu doit permettre au responsable du stock et à la finance de localiser leurs contrôles respectifs.

Réservez quelques minutes aux conditions de répétition. Si une approbation a été simulée sous un compte administrateur, fixez une reprise sous le rôle autorisé. Si le retour partiel est passé mais qu’un export est indisponible pour le contrôle, reprenez au moment précis où B apparaît dans la vue commerciale et vérifiez le fichier obtenu. Évitez de repartir d’un état déjà corrigé sans reproduire la situation à contrôler. Une courte répétition avec les bonnes conditions apporte davantage qu’une seconde visite générale du produit.

## Questions fréquentes

### Qu’est-ce qu’une bonne démonstration d’ERP diamant ?

Elle montre un processus que votre équipe peut reproduire avec des états attendus, des rôles réels et des preuves. Les écrans et la rapidité de la présentation ne suffisent pas.

### Combien de temps réserver pour ce scénario ?

Prévoyez 45 à 60 minutes si le bac à sable est prêt. Réservez une séance séparée pour des points plus lourds comme la réversibilité ou une intégration métier spécifique.

### Faut-il utiliser le vrai stock de l’entreprise ?

Non. Trois pierres et des données d’acheteur fictives suffisent pour tester le mémo, le retour, la facture et la confidentialité. Évitez tout envoi ou mouvement réel.

### Quand B doit-elle redevenir disponible ?

Après le retour partiel et le contrôle d’acceptation prévu par votre procédure. Avant cette acceptation, elle ne doit pas être incluse dans les pierres libres à proposer.

### A doit-elle réapparaître après le retour partiel de B ?

Non. Le retour ne concerne que B. A reste affectée au mémo jusqu’à la décision la concernant, puis n’est plus libre après sa facturation.

### Que faut-il contrôler sur la facture ?

Vérifiez qu’elle ne concerne que A, qu’elle reprend la bonne référence et le bon poids, et que son lien avec le mémo peut être retrouvé. B et C ne doivent pas figurer sur cette facture.

### Comment vérifier qu’un export client protège les coûts ?

Produisez-le avec le rôle commercial puis ouvrez le fichier réel de démonstration. Vérifiez la liste des pierres et l’absence de tout coût d’achat ou renseignement sur le fournisseur.

### Peut-on tester une double soumission sans créer de transaction réelle ?

Oui, dans un environnement isolé qui ne remet rien à des destinataires ni à des circuits de production. Comparez les identifiants et le nombre d’opérations, ou demandez une démonstration contrôlée de la détection.

### Comment documenter un test non terminé ?

Inscrivez le point comme conditionnel ou non prouvé, avec le motif, le responsable et la preuve à fournir. N’attribuez pas un résultat positif sur la base d’une affirmation.

### À quel moment prendre une décision ?

Après exécution des contrôles essentiels et examen des preuves. Si la disponibilité, les permissions ou l’intégrité de la transaction échouent, demandez un nouvel essai avant de conclure.
