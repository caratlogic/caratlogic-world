## Résumé

Un PDF ordinaire envoyé par e-mail présente la facture à un lecteur. Une facture électronique structurée donne aussi au logiciel du destinataire des données séparées et interprétables : numéro de facture, devise, quantité facturée, unité, prix et montant de ligne. Un document hybride comme Factur-X peut réunir une représentation PDF et un fichier XML structuré. Le format, le canal d’envoi, la validation technique, l’acceptation par l’acheteur et le paiement restent des contrôles différents. Dans l’exemple INV-029, le calcul est exact même si l’unité du diamant est fausse. Pour trouver cette erreur, il faut comparer la facture avec la commande et les lignes effectivement acceptées en confié.

## Qu’est-ce qui change quand la facture n’est plus seulement un PDF ?

Un négociant en diamants facture le même jour une pierre vendue au carat et un rubis vendu à la pièce. La personne qui ouvre le PDF comprend la différence grâce à la description. Le logiciel de l’acheteur ne peut pas déduire de manière fiable, à partir de cette seule présentation, si le poids indiqué représente la quantité à facturer ou une caractéristique de la pierre. La facture structurée doit donner un sens distinct à ces valeurs. C’est là qu’un changement de format peut améliorer le travail, mais aussi révéler un problème qui passait inaperçu dans le document lisible.

Dans le sens employé par la [Commission européenne dans son guide sur la facturation électronique](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What%2Bis%2BeInvoicing), la structure doit permettre un traitement électronique. Un logiciel peut rechercher les mots d’un PDF textuel ou utiliser la reconnaissance optique de caractères sur un scan. Il peut même produire des données à partir de ce qu’il lit. Cette extraction est une transformation : le document reçu et le résultat de cette transformation restent deux objets distincts. Testez la fiabilité de l’extraction si vous comptez l’utiliser, notamment sur les lignes de remise, les décimales et les unités.

La [DGFiP présente Factur-X, UBL et CII parmi les formats prévus](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique). Factur-X est hybride : il associe une représentation lisible à des données XML. Un aperçu qui ressemble à un PDF ne vous dit donc pas si le document comporte des données structurées. À l’inverse, ajouter un tableau bien aligné à un PDF de bureautique ne lui donne pas de structure exploitable selon un profil de facturation. Identifiez le fichier effectivement reçu, son profil et son canal de transmission. Ne déduisez pas la conformité d’une extension de fichier ou du nom du réseau seul.

Le PDF a toujours une utilité : un commercial ou un comptable peut vérifier rapidement l’intitulé des pierres, expliquer un écart et retrouver les références de la transaction. En présence d’une facture structurée, le PDF de lecture ne doit pas être enregistré comme une deuxième dette. Reliez-le à la même pièce comptable et établissez quel original, quelles données et quels accusés conserver selon les exigences qui vous concernent. Si le rendu et les données ne correspondent pas, traitez l’écart avant de valider ou de transmettre la facture.

## Un canal de transmission n’est pas un format

Le format décrit le contenu du document et la signification de ses champs. Le canal détermine comment ce contenu est remis au destinataire. Un échange sur un réseau peut, par exemple, exiger une adresse électronique professionnelle de routage qui ne correspond pas à l’adresse e-mail habituelle du service achats. Une entreprise peut pouvoir recevoir un format d’un partenaire, mais ne pas encore avoir validé sa configuration pour une autre entité du même groupe.

Avant d’envoyer la première facture à un client, demandez à votre interlocuteur de confirmer l’entité juridique, le canal convenu et les références qu’il exige pour rapprocher la facture. Vérifiez la concordance entre le compte client, la commande, le destinataire du flux et la devise. N’improvisez pas une adresse de routage en recopiant un champ de votre carnet d’adresses. Déterminez aussi comment traiter les factures reçues : qui prend la décision si elles arrivent chez le bon destinataire, mais contiennent une commande inconnue ou un poids incohérent ?

| **Point de comparaison** | **PDF ordinaire envoyé par e-mail** | **Facture structurée ou hybride** |
|---|---|---|
| Lecture | Présentation destinée à un lecteur | Champs interprétables par un système ; rendu lisible selon le format |
| Transmission | Adresse e-mail et pièce jointe | Canal et identifiant du destinataire à vérifier |
| Contrôles | Lecture humaine, ou extraction et vérification | Validation du profil, puis rapprochement métier |
| Comptabilisation | Ressaisie ou import selon l’outil | Import possible selon la configuration, sans présumer l’imputation |
| Conservation | Document reçu et pièces liées | Original accepté, données et traces de traitement selon le périmètre applicable |

Ce tableau décrit des possibilités techniques et organisationnelles, pas un verdict juridique pour tous les PDF. Selon la nature de l’opération et les règles locales, une facture envoyée autrement peut relever d’un cadre différent. Le bon point de départ est le type de transaction, pas le nom du logiciel.

## Exemple : même total, deux unités de facturation

INV-029 est une facture fictive de négoce. La commande et l’acceptation du confié établissent que le diamant D-201 est facturé au carat. Le rubis G-202, lui, est vendu à la pièce. Les montants sont exprimés en euros, avant taxe ; aucun taux ni traitement fiscal n’est supposé. L’exemple décrit des données métier, pas un fichier XML prêt à transmettre.

| **Ligne** | **Quantité facturée et unité** | **Prix et réduction** | **Montant net hors taxe** |
|---|---|---|---|
| D-201, diamant | 1,20 carat | 2 400 EUR par carat | 2 880 EUR |
| G-202, rubis de 1,10 ct | 1 pièce | 675 EUR par pièce, réduction de ligne 45 EUR | 630 EUR |
| Total | Deux lignes | Avant taxe | 3 510 EUR |

Dans la première ligne, 1,20 × 2 400 donne 2 880 EUR. Dans la seconde, 1 × 675 − 45 donne 630 EUR. Les 1,10 ct du rubis servent à décrire la pierre ; ils ne servent pas de multiplicateur pour son prix. Le vendeur conserve son identifiant de stock dans son propre dossier et ajoute les références utiles à l’acheteur dans les champs compatibles avec le profil. N’ajoutez pas de numéro de rapport fictif au seul motif qu’une zone est disponible, et n’envoyez pas d’information confidentielle inutile au rapprochement.

Dans Peppol BIS Billing, la règle [R120 sur le calcul du montant de ligne](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R120/) rapproche la quantité, le prix, sa quantité de base lorsqu’elle intervient, et les remises ou frais de ligne. La règle [R130 sur l’unité de la quantité de base du prix](https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/rules/ubl-peppol/PEPPOL-EN16931-R130/) exige la concordance des codes d’unité lorsque ce champ est renseigné. La [liste des unités publiée par OpenPeppol](https://docs.peppol.eu/poacc/billing/3.0/codelist/UNECERec20/) identifie CTM comme code du carat métrique. Vérifiez le profil et la version utilisés par le point de réception, ainsi que les règles complémentaires applicables.

Supposons maintenant qu’un paramétrage ait mis « pièce » à la fois pour la quantité facturée et pour l’unité de base du prix du diamant, sans toucher aux valeurs 1,20 et 2 400. Le montant reste 2 880 EUR et les deux codes concordent. Ces deux règles, prises isolément, ne prouvent pas que l’unité commerciale est correcte. D’autres validations peuvent s’appliquer, mais ne remplacez pas le contrôle de la commande et du confié accepté par un simple feu vert technique. Le client a accepté un prix par carat, pas un prix pour 1,20 pièce.

Si le partenaire ne peut pas traiter un code ou une convention métier, convenez d’une représentation compatible avant d’émettre. Par exemple, l’expression du poids en description avec un prix par pièce peut être pertinente quand c’est réellement la base de facturation approuvée. Elle ne doit pas être substituée silencieusement à une vente au carat. En cas de correction après émission, conservez le document déjà transmis et utilisez le mécanisme de correction applicable. Ne modifiez pas rétroactivement une copie du PDF en supposant que les données déjà reçues par l’acheteur seront mises à jour.

## Quatre étapes qui ne prouvent pas la même chose

**Remise technique.** Une trace de transport indique que le message a atteint un point du réseau selon le mécanisme utilisé. Notez le destinataire, l’heure et l’identifiant de transmission. Cette trace ne veut pas dire que le comptable de l’acheteur a approuvé le montant ni que le document correspond à la commande. Un message « envoyé » peut désigner une étape encore plus précoce que la remise au point de réception.

**Validation des données.** Le contrôle porte sur la structure et les règles actives pour le document. Il peut signaler un champ manquant ou une incohérence de calcul. Quand il échoue, reprenez le message exact, la version du profil et la donnée source. Corrigez la cause plutôt que de retirer un champ utile pour forcer l’envoi. Un résultat positif à ce niveau n’établit pas que le prix, la quantité ou le destinataire correspondent à l’accord commercial.

**Examen par l’acheteur.** Le rapprochement avec la commande, la réception ou le confié accepté relève du traitement métier. La [spécification OpenPeppol sur les réponses à une facture](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) illustre qu’une réponse métier est distincte de la transmission. Ne supposez pas que tous les partenaires activent cette réponse ni que la même application affiche chaque état. Documentez le canal de réponse accepté et la personne chargée de résoudre les litiges.

**Règlement.** Un accord sur la facture, un ordre de virement et une somme encaissée puis imputée ne sont pas interchangeables. Vérifiez la trace de règlement selon votre procédure et rapprochez-la de la référence d’origine. Un paiement groupé, partiel ou diminué de frais peut nécessiter une ventilation. Une facture peut être reçue et validée mardi, rapprochée jeudi et rester non réglée lundi. Le statut qui intéresse la trésorerie n’est pas celui qui suffit au responsable des envois.

## Grille à reprendre avant de basculer un partenaire

Travaillez sur des documents anonymisés dans un environnement convenu, sans émettre une facture test vers un compte de production par défaut. Demandez au vendeur et à l’acheteur de contrôler la même référence et de relever séparément l’écart qu’ils rencontrent. Les preuves internes peuvent être conservées dans un dossier à accès limité ; le tableau de suivi ne doit pas reproduire les coordonnées bancaires ou les données de clients sans nécessité.

| **Contrôle** | **Preuve attendue** | **Action si écart** |
|---|---|---|
| Destinataire et canal | Entité, identifiant de routage et canal confirmés | Bloquer l’envoi et confirmer les coordonnées avec le partenaire |
| Sens commercial | Commande, lignes acceptées, unité et prix concordants | Faire arbitrer le désaccord avant validation métier |
| Calcul et fichier | Référence de la version, résultat du contrôle et détail de la ligne | Corriger le paramétrage ou la donnée puis vérifier à nouveau |
| Réception et comptabilité | Accusé de remise, retour métier s’il existe, référence de la pièce | Examiner l’étape manquante sans générer une deuxième dette |
| Règlement | Trace indépendante et affectation du montant au bon document | Traiter l’écart, le paiement partiel ou le solde selon la procédure |

Préparez deux variantes d’INV-029 : une correcte et une à l’unité erronée, avec le même total. Demandez aux personnes chargées du rapprochement de montrer où la seconde est arrêtée. Ajoutez ensuite un scénario où le même numéro arrive en version structurée et en copie lisible, puis vérifiez que le suivi reflète une seule facture. Enfin, simulez un accusé de remise suivi d’un désaccord de l’acheteur. Le test est concluant si chaque équipe sait quel statut elle voit et quelle preuve lui manque, sans prendre le total exact pour un accord.

## Quels points vérifier en France ?

Selon les [explications de la DGFiP sur le périmètre](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique), la facturation électronique de la réforme concerne notamment les opérations entre entreprises établies en France et assujetties à la TVA française, y compris celles en franchise en base, lorsque la transaction entre dans le dispositif. Une opération avec un particulier ou un opérateur établi à l’étranger ne doit pas être assimilée par défaut à ce flux domestique. Vérifiez les obligations distinctes de transmission de données, le cas échéant, selon l’opération.

Le [calendrier publié par la DGFiP](https://www.impots.gouv.fr/professionnel/questions/partir-de-quand-suis-je-concerne-par-la-reforme-de-la-facturation), consulté le 30 novembre 2026, indique une réception à compter du 1er septembre 2026 pour les entreprises concernées lorsque le fournisseur est tenu d’émettre sous cette forme. L’émission s’applique aux grandes entreprises et aux ETI depuis cette même date, puis aux PME et microentreprises à compter du 1er septembre 2027, dans le périmètre prévu. Consultez la [page des plateformes agréées](https://www.impots.gouv.fr/facturation-electronique-et-plateformes-agreees) pour vérifier le canal de votre situation. Ne déduisez ni une dispense d’un simple PDF ni un agrément local de la seule mention « Peppol ». Demandez confirmation à votre conseil ou à votre plateforme si le régime d’une transaction est incertain.

## Ce qu’il est utile de demander en démonstration

La [connexion Peppol de Carat Logic](/fr/integrations/peppol-e-invoicing) documente l’envoi de factures électroniques vers des partenaires connectés et la réception de factures entrantes. La page ne prouve pas que chaque statut de l’acheteur, le contrôle d’un doublon, l’écriture comptable ou l’encaissement est automatiquement traité dans une configuration donnée. Lors d’une [démonstration Carat Logic](/fr/contact-us?tab=demo), apportez vos deux exemples anonymisés et demandez où vérifier la quantité de base, l’unité, le montant et la référence de commande dans le fichier réellement transmis. Vérifiez séparément les retours disponibles, le chemin d’une facture entrante et la façon de rattacher une copie lisible à l’original.

## Questions fréquentes

### Est-ce qu’une facture PDF envoyée par e-mail est une facture électronique structurée ?

Un PDF ordinaire ne comporte pas, à lui seul, le jeu de données structuré attendu. Dans le cadre de la réforme française, la [DGFiP distingue explicitement le PDF ordinaire envoyé par e-mail](https://www.impots.gouv.fr/professionnel/questions/est-ce-quune-facture-envoyee-par-mail-est-une-facture-electronique) de la facture électronique visée par le dispositif.

### Comment un fichier Factur-X peut-il être lisible et structuré ?

Factur-X réunit une partie lisible de type PDF et des données XML. Il faut encore vérifier le profil, la conformité du document et le canal applicable.

### Le passage par Peppol est-il obligatoire dans tous les pays ?

Non. Le canal et les obligations dépendent de la juridiction, du type de transaction et du partenaire. Consultez les sources officielles du périmètre concerné.

### La reconnaissance optique de caractères rend-elle le PDF d’origine structuré ?

Non. Elle produit des données extraites à contrôler ; elle ne change pas la nature du document d’origine et ne garantit pas la conformité du document généré.

### Comment facturer une pierre au carat et une autre à la pièce ?

Faites apparaître l’unité réelle et le prix correspondant sur chaque ligne, selon le profil convenu. Gardez le poids descriptif séparé si la pierre est facturée à la pièce.

### Un total exact prouve-t-il que l’unité est correcte ?

Non. Des codes d’unité erronés mais cohérents entre eux peuvent laisser le calcul inchangé. Rapprochez la facture de la commande et des lignes acceptées.

### La remise technique veut-elle dire que l’acheteur a accepté la facture ?

Non. Une remise réseau, la validation du fichier et l’acceptation par l’acheteur sont des événements différents, associés à des preuves différentes.

### Que faire si le PDF lisible et les données structurées diffèrent ?

N’approuvez pas la facture sur le seul rendu. Vérifiez la source métier, les règles de correction et les documents remis aux parties avant de reprendre le traitement.

### Le PDF et le fichier structuré créent-ils deux factures à payer ?

Pas s’ils représentent la même facture. Rattachez la copie à une référence unique et vérifiez la règle de rapprochement pour éviter une double comptabilisation.

### Une facture acceptée peut-elle rester impayée ?

Oui. Le rapprochement et l’acceptation ne remplacent pas la preuve de règlement. Suivez séparément le paiement et son affectation à la facture.
