Un lot de saphirs peut compter quatre pierres, peser 3,60 carats et être vendu sur la base de son poids total. Le diamant qui l’accompagne peut, lui, avoir été négocié à un prix forfaitaire pour une seule pierre. Si l’équipe reprend simplement la colonne « quantité » de son tableau de stock, le document d’origine et la facture peuvent alors raconter deux histoires différentes. Le contrôle de la structure ne remplace pas l’examen de ce qui a été vendu. Voilà pourquoi un projet KSeF commence par la préparation des données, pas par le bouton d’envoi.

## Ce qui relève du système polonais et ce qui reste à vérifier

Le [ministère polonais des Finances](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/) présente Krajowy System e-Faktur, ou KSeF, comme un système national pour émettre, transmettre, recevoir et conserver des factures structurées. Le système attribue un numéro unique à la facture qu’il enregistre. Ce numéro ne remplace pas la référence de la vente, celle du colis ni votre propre numéro de facture. Il sert à identifier le document dans KSeF, notamment quand un collègue doit retrouver une facture après une interruption.

Pour l’émission, le calendrier officiel a commencé le 1er février 2026 pour les contribuables dont les ventes, taxe comprise, ont dépassé 200 millions de PLN en 2024, puis le 1er avril 2026 pour les autres contribuables concernés, sous réserve des exceptions applicables. La réception obligatoire a commencé dès le 1er février dans le champ prévu. Jusqu’à la fin de 2026, une disposition transitoire peut permettre d’émettre hors KSeF si la valeur mensuelle pertinente ne dépasse pas 10 000 PLN TTC. Le [ministère précise dans ses réponses](https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/) que le seuil ne porte pas indistinctement sur toutes les ventes et que l’obligation commence avec la facture qui fait franchir le seuil, sans retour au régime transitoire au motif qu’un mois ultérieur est moins actif. Faites valider le calcul et le périmètre pour votre organisation.

La nationalité de l’acheteur ou la langue choisie pour la copie lisible ne permettent pas, à elles seules, de conclure. Les situations d’un établissement stable en Pologne qui participe ou non à une livraison ne se traitent pas de façon identique, et la facturation à une personne qui n’exerce pas d’activité économique est exclue de l’émission obligatoire. Pour une contrepartie française, posez deux questions distinctes : le vendeur doit-il émettre ce document dans KSeF et, si oui, comment le document doit-il être mis à disposition de cet acheteur ? Notez la réponse validée par votre conseil fiscal. Ce guide décrit des contrôles de préparation, il ne tranche pas la situation fiscale d’une entreprise.

## Associer le bon NIP à la bonne société

L’acheteur qui sélectionne les pierres peut travailler pour plusieurs sociétés ; le destinataire du colis peut être un atelier sous-traitant. La société facturée ne se déduit ni d’une signature commerciale ni d’une adresse d’expédition. Le NIP est l’identifiant fiscal polonais : quand il est pertinent pour l’acheteur, il doit correspondre à l’entité réellement facturée. Demandez une vérification dans le dossier client, à l’aide d’une source appropriée, et consignez la provenance de l’information. En cas d’identifiant absent ou discordant, bloquez le brouillon et distinguez un oubli de saisie d’un cas où un autre type d’identifiant doit être utilisé.

Une méthode concrète consiste à traiter deux bons de commande reçus du même groupe mais adressés à des sociétés différentes. Vérifiez que la personne qui facture peut retrouver, pour chaque commande, l’entité contractante, sa fiche fiscale, le canal de remise du document et la bonne adresse de livraison. Si ces éléments prennent leur source dans plusieurs outils, indiquez quel registre fait foi pour chacun. Ne copiez pas les données fiscales d’un ancien dossier simplement parce que le client y porte le même nom commercial.

Prévoyez aussi les changements de droits. Une personne qui vérifie un brouillon n’a pas nécessairement à émettre en production. Testez qui peut préparer, contrôler, transmettre, consulter les réponses et retrouver un UPO quand la personne habituelle est absente. Pour un cabinet comptable externe, définissez le périmètre utile et la procédure de retrait des droits. Le responsable doit pouvoir identifier la société pour laquelle un utilisateur agit, plutôt que supposer qu’une connexion ouverte vaut autorisation d’émettre pour toutes les sociétés du groupe.

## Préparer les lignes et vérifier leur représentation dans FA(3)

La [documentation de la structure FA(3)](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/struktura-logiczna-fa-3/) précise que FA(3) a remplacé FA(2) le 1er février 2026. Pour votre équipe, l’enjeu n’est pas d’apprendre la structure XML par cœur : il s’agit de savoir quelle donnée approuvée alimente chaque valeur sur le document. Rapprochez une facture de test avec le document commercial approuvé et comparez au moins l’acheteur, la devise, la date, la description, les unités, les prix et les totaux. Portez une attention particulière aux champs générés automatiquement. Une règle d’arrondi mal paramétrée devient difficile à repérer lorsqu’une commande contient à la fois des pierres individualisées et un lot vendu au poids.

Séparez la quantité facturée du poids d’identification. Pour une pierre vendue à la pièce, son poids exact peut aider à l’identifier, sans devenir le multiplicateur du prix. Pour un lot vendu au carat, le nombre de pierres peut être important lors de la livraison, sans être l’unité de facturation. Demandez à l’équipe de recalculer la base commerciale à partir de la quantité facturée et du prix unitaire. Un total qui ressemble à celui de la commande ne suffit pas : la représentation de l’unité doit elle aussi être juste.

Ne transformez pas automatiquement un départ en consignation ou pour examen en vente facturée. Le dossier de stock doit garder la trace de la remise, du retour ou de l’acceptation ; l’équipe commerciale et la comptabilité doivent établir ce qui a été effectivement approuvé et à quel titre. De même, un rapport de laboratoire sert à identifier une pierre ou à documenter ses caractéristiques, pas à remplacer une ligne de facture. Le ministère indique que la fonctionnalité d’annexe KSeF concerne certaines données structurées complexes ; elle n’est pas une boîte de dépôt de PDF de laboratoire. Conservez les références utiles sans charger la facture de pièces qui relèvent d’un autre circuit.

## Cas fictif KSEF-064 : une unité erronée et un résultat inconnu

Une maison de négoce de Varsovie a deux lignes de vente approuvées pour une société polonaise. Le diamant est vendu à la pièce : une pierre pour 9 000 PLN. Le lot de saphirs est vendu au carat : 3,60 ct à 1 250 PLN par carat, soit 4 500 PLN. Le lot compte quatre pierres, mais multiplier 1 250 par quatre conduirait à un montant faux de 5 000 PLN. Le total commercial des deux lignes avant taxe est de 13 500 PLN. L’exemple ne fixe aucun traitement fiscal et ne sert pas à déterminer l’application du seuil transitoire.

| **Ligne approuvée** | **Quantité facturée** | **Prix unitaire** | **Base commerciale** |
|---|---|---|---|
| Diamant individuel | 1 pièce | 9 000 PLN par pièce | 9 000 PLN |
| Lot de saphirs | 3,60 ct | 1 250 PLN par ct | 4 500 PLN |

Au moment du contrôle, la comptable voit que le NIP du brouillon ne correspond pas à la société qui figure sur la vente approuvée. L’équipe vérifie la fiche, corrige le brouillon et repasse les deux lignes en revue avant de le soumettre. Elle ne corrige pas la fiche de l’autre société pour faire disparaître l’alerte. L’écart devait être résolu à l’endroit où deux entités avaient été confondues. Le document destiné à la transmission et le dossier commercial restent ainsi cohérents sans que l’équipe change les données d’un autre acheteur.

Après la soumission, l’écran ne montre pas de résultat. L’opérateur conserve la référence de la demande et informe le référent comptable. Celui-ci recherche cette tentative dans le circuit prévu et consulte le retour disponible avant de décider d’une nouvelle transmission. S’il retrouve l’UPO contenant le numéro KSeF, il rattache le retour à la facture d’origine, sans envoyer une seconde fois. Il ne comptabilise pas un PDF supplémentaire créé par un collègue pendant l’attente. Le système de stock conserve sa preuve de mouvement et le règlement demeure en attente jusqu’au rapprochement bancaire. Le résultat technique ne dispense d’aucun de ces deux contrôles.

## Attribuer un responsable à chaque état de la facture

L’[accusé officiel UPO](https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/) contient le numéro attribué par KSeF. Ce numéro n’est pas un champ dédié dans le fichier XML FA(3) original de cette même facture. Enregistrez séparément votre numéro de facture, le numéro KSeF, les références d’envoi disponibles et le lien vers les preuves utiles. Cela évite au service commercial de chercher un colis à partir d’une clé technique, ou à la comptabilité de prendre le numéro de commande pour une confirmation d’acceptation.

| **État** | **Contrôle à faire** | **Élément de preuve** |
|---|---|---|
| Brouillon | Tiers et lignes validés | Vente approuvée et version du brouillon |
| Transmission incertaine | Rechercher l’envoi initial | Référence de la tentative et retour connu |
| Acceptation | Rattacher le numéro KSeF | UPO et facture correspondante |
| Comptabilisation | Rapprocher achats ou ventes | Écriture ou exception documentée |
| Paiement | Corréler le règlement à la créance | Preuve de paiement et rapprochement |

Pour les factures entrantes, le contrôle va dans l’autre sens : comparez la facture du fournisseur à la commande et aux éléments de réception disponibles. Si le fournisseur facture un lot entier mais que seule une partie est reconnue comme reçue, vérifiez d’abord ce qui est en transit, en retour ou en litige. Désignez une personne chargée de traiter l’écart, gardez le document reçu intact et suivez la résolution sous une référence commune. Dans le cas d’une facture KSeF déjà émise qui contient une erreur, la FAQ officielle distingue le document correctif de la modification ou suppression du document d’origine. La comptabilité doit valider la marche à suivre ; changer le PDF de lecture n’est pas une correction de la facture structurée.

## Tester les incidents avant d’en rencontrer un

Le portail officiel distingue le [fonctionnement en ligne et les procédures particulières](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/tryby-szczegolne-wystawiania-faktur/), dont offline24, l’indisponibilité du service et les scénarios d’avarie. Une coupure de votre accès réseau n’est pas la même chose qu’une panne officiellement annoncée de KSeF. N’uniformisez ni les délais de transmission ultérieure ni les règles sur les codes QR. Pour chaque scénario qui vous concerne, demandez au responsable de vérifier la procédure en vigueur, de confirmer ce que prend en charge votre logiciel et de préciser ce qui doit être fait dans un autre outil autorisé.

Commencez par trois tests simples : mauvais NIP détecté avant envoi, accusé introuvable après une soumission, facture fournisseur qui ne correspond pas à la réception. Dans chaque cas, ce n’est pas la vitesse du premier clic qui compte, mais la capacité à reprendre sans créer de doublon ni masquer un écart. Testez aussi la consultation du résultat par un remplaçant autorisé. Un bon exercice se termine avec un dossier que quelqu’un d’autre peut lire et reconstituer sans avoir assisté à la transaction.

Si vous évaluez un logiciel, demandez une démonstration séparée de la préparation, de l’échange et du suivi des exceptions. L’[intégration KSeF de Carat Logic](/fr/integrations/ksef) est présentée pour l’émission et la réception de factures structurées dans le cadre de son flux de facturation. Cette description ne confirme pas que tous les modes spéciaux, rapprochements ou transferts d’écritures sont pris en charge dans votre configuration. Pour votre [demande de démonstration](/fr/contact-us?tab=demo), apportez une vente à la pièce, une vente au carat et un exemple fournisseur anonymisés. Demandez ce qui est visible en cas de transmission incertaine et comment en retrouver la preuve.

## Organiser le premier rapprochement de fin de journée

Pour un pilote, choisissez une courte période et rassemblez quatre listes : les ventes approuvées, les factures préparées, les documents identifiés dans KSeF et les écritures comptabilisées. Il ne s’agit pas d’exiger que toutes les listes aient la même longueur : une vente peut attendre une décision, une facture fournisseur peut être en cours de contrôle et un retour technique peut manquer temporairement. Le rapprochement doit expliquer les écarts, nommer leur responsable et fixer le prochain contrôle. Placez les encaissements dans un registre à part pour que le retard d’un virement ne soit pas confondu avec un incident de facturation.

Avant de clôturer cet exercice, prenez un document de chaque catégorie d’écart. Demandez à deux personnes de le retrouver à partir de clés différentes : l’une utilise le numéro de facture, l’autre le numéro KSeF ou la référence de tentative si le numéro n’est pas encore connu. Vérifiez qu’elles arrivent au même dossier et qu’elles voient quelle action est encore ouverte. Si elles aboutissent à deux écritures ou si l’une d’elles doit ouvrir une boîte de courriel personnelle pour comprendre l’historique, corrigez la procédure avant d’augmenter le volume.

Consignez aussi les contrôles qui évitent une répétition de l’incident. Pour la vente d’un lot au poids, une erreur d’unité appelle une correction du modèle ou une vérification explicite au moment de la saisie. Pour un résultat d’envoi inconnu, le correctif relève plutôt du suivi des tentatives et de la procédure de reprise. Deux erreurs peuvent bloquer la même facture sans appeler le même remède. Traiter les causes séparément évite d’ajouter une validation générale qui rallonge le travail sans réduire les doublons.

## Questions fréquentes

### Que signifie KSeF dans la facturation polonaise ?

KSeF désigne Krajowy System e-Faktur, le système polonais utilisé pour l’échange de factures structurées. Il attribue un numéro à la facture qu’il enregistre, distinct de votre numéro interne.

### Le calendrier d’émission est-il identique pour toutes les entreprises ?

Non. L’obligation a été échelonnée en 2026, avec des exceptions et une disposition transitoire. Vérifiez le statut du vendeur, le type d’opération et les indications actualisées du ministère avant d’appliquer une date à votre entreprise.

### Une copie PDF est-elle une facture structurée FA(3) ?

Non. Le PDF peut rendre les informations lisibles mais ne remplace pas les données structurées. Si vous créez une représentation en français à destination d’un acheteur, elle doit rester cohérente avec la facture correspondante.

### Où trouve-t-on le numéro KSeF de la facture ?

Il est retourné dans l’UPO, l’accusé officiel de réception. Le fichier XML original de cette facture n’a pas de champ dédié contenant le numéro qui sera attribué par le système.

### Que faire si le NIP de l’acheteur ne correspond pas au dossier ?

Suspendez le brouillon et vérifiez l’identité de la société facturée. Ne réutilisez pas le numéro d’une société sœur ou d’un ancien dossier pour passer le contrôle.

### Comment éviter de confondre les carats et le nombre de pierres ?

Identifiez l’unité approuvée de la vente avant de remplir la ligne. Pour un lot vendu au carat, le poids facturé et le prix au carat déterminent la base commerciale ; le nombre de pierres peut rester une donnée de livraison.

### Que faire si l’envoi ne renvoie aucun résultat visible ?

Recherchez la tentative initiale avec sa référence et vérifiez le retour disponible avant de réémettre. Une interface qui tarde à afficher le résultat n’est pas une preuve de rejet.

### Comment corriger une facture déjà émise dans KSeF ?

Le ministère décrit le recours à une facture corrective plutôt qu’à une modification du document d’origine. Faites déterminer par la comptabilité la correction qui correspond à l’erreur constatée.

### L’UPO confirme-t-il que le client a payé ?

Non. L’UPO documente la réception par le système national selon le circuit concerné. Le paiement demande une preuve de règlement et un rapprochement distincts.

### Mon logiciel doit-il gérer tous les scénarios hors ligne de la même manière ?

Non. Les procédures, délais et conditions peuvent différer selon le mode et la situation. Validez les scénarios utiles avec votre conseil et identifiez ce que le logiciel prend effectivement en charge.
