import { Lesson } from '../types';

export const EST_LESSONS: Lesson[] = [
  // ==========================================
  // LEÇON 1 : LE CIRCUIT ÉLECTRIQUE
  // ==========================================
  {
    id: 'est_elec_01',
    subject: 'EST',
    subCategory: 'Circuit électrique',
    saNumber: 'SA 1',
    title: 'Le Circuit Électrique : Éléments, Symboles, Montages et Sécurité',
    theme: 'Technologie pratique et circuits électriques au CM2',
    overview: 'Identifier les éléments d\'un circuit électrique, maîtriser leurs symboles normalisés, comparer les montages en série et en dérivation (avantages et inconvénients) et appliquer les règles de sécurité.',
    sections: [
      {
        title: '1. Les éléments d\'un circuit électrique et leurs symboles normalisés',
        content: `Un circuit électrique est une chaîne continue d'appareils et de conducteurs électriques traversés par le courant.
Un circuit élémentaire comporte obligatoirement quatre types de composants :
1. Le générateur : Il produit et fournit l'énergie électrique au circuit. Exemples : la pile plate (4,5 V), la pile ronde bâton (1,5 V), l'accumulateur ou batterie de voiture, la dynamo de bicyclette. Une pile possède deux bornes distinctes : la borne positive (+) et la borne négative (-).
2. Le récepteur : C'est l'appareil qui reçoit le courant et transforme l'énergie électrique en une autre forme d'énergie utile :
   - En énergie lumineuse : une lampe à incandescence ou une ampoule LED.
   - En énergie mécanique (mouvement) : un petit moteur électrique.
   - En énergie thermique (chaleur) : une résistance chauffante (fer à repasser, bouilloire).
   - En énergie sonore : un vibreur ou une sonnerie électrique.
3. L'interrupteur : C'est l'organe de commande qui permet d'allumer ou d'éteindre le circuit sans débrancher les fils :
   - Interrupteur fermé : les deux contacts se touchent, le circuit forme une boucle continue fermée : le courant passe, la lampe s'allume.
   - Interrupteur ouvert : les deux contacts sont séparés, le circuit est interrompu : le courant ne passe plus, la lampe s'éteint.
4. Les fils de connexion : Fils métalliques en cuivre recouverts d'une gaine plastique isolante qui relient les composants entre eux.

Les symboles normalisés indispensables pour le schéma au CEP :
- Pile / Générateur : Deux barres parallèles inégales (une grande barre fine pour la borne + et une petite barre plus épaisse pour la borne -).
- Lampe : Un cercle traversé par une croix en diagonale (X).
- Interrupteur ouvert : Deux petits ronds reliés par un trait levé oblique (espace ouvert).
- Interrupteur fermé : Deux petits ronds reliés par un trait rectiligne horizontal fermé.
- Moteur électrique : Un cercle contenant la lettre majuscule M.
- Fils de connexion : Des lignes droites tracées à la règle se coupant à angles droits pour former un rectangle propre.`,
        keyPoints: [
          '4 éléments indispensables : Générateur (fournit), Récepteur (consomme), Interrupteur (commande), Fils (conduisent).',
          'La pile a deux bornes : le pôle positif (+) et le pôle négatif (-).',
          'Symbole de la lampe : cercle avec croix (X) à l\'intérieur.',
          'Symbole de la pile : grande barre fine (+) et petite barre épaisse (-).',
          'Interrupteur fermé = courant circule ; Interrupteur ouvert = courant coupé.',
        ],
        cepTips: 'Au CEP, tracez toujours vos schémas électriques au crayon à papier et à la règle, avec des angles bien droits.',
      },
      {
        title: '2. Les différents montages : En Série et En Dérivation (Avantages et Inconvénients)',
        content: `Pour brancher deux ou plusieurs lampes (ou récepteurs) sur un même générateur, il existe deux types fondamentaux de montages :

A. Le montage en série :
- Description : Les lampes sont branchées les unes à la suite des autres, formant une seule et unique boucle continue avec la pile.
- Avantage : Montage très simple à réaliser qui nécessite peu de longueur de fil conducteur.
- Inconvénients majeurs :
  1. Si une seule lampe est dévissée, grillée ou retirée, le circuit est ouvert : TOUTES les autres lampes s'éteignent immédiatement.
  2. Plus on ajoute de lampes en série dans la boucle, plus leur éclat diminue car la tension de la pile se partage entre elles (les lampes brillent faiblement).

B. Le montage en dérivation (ou montage en parallèle) :
- Description : Chaque lampe est branchée directement aux deux bornes de la pile, formant sa propre boucle indépendante (ou branche dérivée).
- Avantages capitaux :
  1. Si une lampe est dévissée ou grille, toutes les autres lampes continuent de fonctionner et de briller normalement !
  2. Chaque récepteur peut posséder son propre interrupteur et être allumé ou éteint séparément.
  3. L'intensité lumineuse des lampes ne diminue pas lorsqu'on en ajoute de nouvelles.
  C'est le montage utilisé dans toutes les habitations et écoles au Bénin par la SBEE (Société Béninoise d'Énergie Électrique) !
- Inconvénient : Nécessite une plus grande quantité de fils et des précautions de câblage.`,
        keyPoints: [
          'Montage en série : une seule boucle. Si une lampe grille, toutes s\'éteignent. L\'éclat diminue avec le nombre de lampes.',
          'Montage en dérivation : plusieurs boucles indépendantes. Si une lampe grille, les autres restent allumées avec le même éclat.',
          'L\'éclairage domestique (dans nos maisons au Bénin) est TOUJOURS réalisé en dérivation.',
        ],
        cepTips: 'Question d\'examen type : "Pourquoi les lampes d\'une maison sont-elles montées en dérivation et non en série ?" Pour qu\'une panne sur une ampoule n\'éteigne pas toute la maison !',
      },
      {
        title: '3. Conducteurs, Isolants, Court-circuit et Consignes de Sécurité',
        content: `Le comportement des corps face au courant électrique :
- Corps conducteurs : Matériaux qui laissent circuler librement les électrons. Exemples : tous les métaux (cuivre, fer, aluminium, or, argent), le corps humain, l'eau salée, le graphite de la mine de crayon, la terre humide.
- Corps isolants : Matériaux qui empêchent le passage du courant. Exemples : le plastique, le caoutchouc, le verre, le bois sec, la céramique, l'air sec.

Le court-circuit :
Un court-circuit se produit lorsque les deux bornes d'un générateur sont reliées directement par un fil conducteur sans passer par un récepteur. Le courant électrique devient alors gigantesque, la pile chauffe excessivement et les fils peuvent fondre et provoquer un incendie violent.

Règles de sécurité électrique pour sauver des vies :
- Ne jamais manipuler d'interrupteurs ou d'appareils branchés au secteur avec les mains ou les pieds mouillés (l'eau rend le corps extrêmement conducteur).
- Ne jamais enfoncer de pointes ou d'objets métalliques dans les trous des prises électriques.
- Le courant du secteur (220 Volts distribué par la SBEE) est mortel : il peut provoquer une électrocution immédiate (arrêt du cœur).`,
        keyPoints: [
          'Conducteurs : tous les métaux, le corps humain, l\'eau salée, le graphite.',
          'Isolants : plastique, caoutchouc, bois bien sec, verre.',
          'Court-circuit : jonction directe des deux pôles sans récepteur -> risque grave d\'incendie.',
          'Électrocution : mort provoquée par le passage d\'un courant électrique dans le corps.',
        ],
        cepTips: 'Attention à la distinction : L\'électrisation est un choc ou une blessure causée par le courant ; l\'électrocution est la mort causée par le courant.',
      },
    ],
    flashcards: [
      { question: 'Quelles sont les 4 composantes d\'un circuit électrique simple ?', answer: 'Le générateur (pile), le récepteur (lampe), l\'interrupteur et les fils conducteurs.' },
      { question: 'Quel est le symbole d\'une lampe électrique ?', answer: 'Un cercle contenant une croix (X).' },
      { question: 'Quel est l\'inconvénient majeur du montage en série ?', answer: 'Si une seule lampe grille ou est dévissée, toutes les autres s\'éteignent.' },
      { question: 'Quel type de montage électrique utilise-t-on dans les maisons au Bénin ?', answer: 'Le montage en dérivation (parallèle).' },
    ],
  },

  // ==========================================
  // LEÇON 2 : BIEN SE NOURRIR POUR VIVRE
  // ==========================================
  {
    id: 'est_alim_01',
    subject: 'EST',
    subCategory: 'Alimentation & Digestion',
    saNumber: 'SA 2',
    title: 'Bien se nourrir pour vivre : Alimentation, Digestion et Nutrition',
    theme: 'Alimentation humaine, transformations digestives, malnutrition et avitaminoses',
    overview: 'Les familles d\'aliments et substances nutritives (protides, lipides, glucides, vitamines, sels), le trajet digestif et ses transformations mécanique et chimique, les maladies de carence (kwashiorkor, marasme) et les avitaminoses.',
    sections: [
      {
        title: '1. Les aliments que nous mangeons, substances nutritives et leurs fonctions',
        content: `Pour grandir, courir, apprendre à l'école et résister aux maladies, le corps a besoin d'une alimentation saine, suffisante et variée. Les aliments consommés au Bénin renferment des substances nutritives réparties en trois grands groupes fonctionnels :

1. Les aliments bâtisseurs ou plastiques (riches en protides / protéines) :
- Fonctions dans le corps : Assurer la croissance des enfants, construire les os, les muscles, fabriquer le sang et réparer les cellules usées ou blessées.
- Sources animales : Viande de bœuf, poulet, mouton, poissons (frais et fumés), crabes, crevettes, œufs, lait.
- Sources végétales : Le niébé (haricot blanc ou rouge), le soja, les arachides, les graines de courge (agoussi), les lentilles.

2. Les aliments énergétiques (riches en glucides et lipides) :
- Fonctions dans le corps : Fournir la force motrice pour travailler, marcher, jouer et maintenir la chaleur corporelle à 37°C.
- Glucides (sucres lents et rapides) : Maïs (akassa, pâte rouge ou blanche), manioc (gari, lafun), igname (igname pilée, télibo), riz, mil, sorgho, pain, canne à sucre, miel.
- Lipides (matières grasses) : Huile de palme rouge (très riche en provitamine A), huile d'arachide, huile de coton, beurre de karité, graisses animales.

3. Les aliments protecteurs ou fonctionnels (riches en vitamines, sels minéraux, eau et fibres) :
- Fonctions dans le corps : Protéger l'organisme contre les microbes et les infections, réguler la digestion et faire fonctionner harmonieusement tous les organes.
- Vitamines et sels minéraux : Légumes feuilles traditionnels (gboma, amanvivè, crincrin, vernonia/ndolé), carottes, tomates, oranges, papayes, mangues, bananes, sel de cuisine iodé, eau potable.`,
        keyPoints: [
          'Trois groupes d\'aliments : Bâtisseurs (protides), Énergétiques (glucides/lipides), Protecteurs (vitamines/sels minéraux).',
          'Protides : croissance et fabrication des muscles.',
          'Glucides et lipides : apport d\'énergie et de chaleur.',
          'Vitamines, sels minéraux et eau : protection contre les maladies et régulation biologique.',
        ],
        cepTips: 'Au CEP : Sachez classer les mets locaux : Le haricot/niébé est bâtisseur ; la pâte de maïs ou le gari est énergétique ; la sauce gboma et l\'orange sont protecteurs.',
      },
      {
        title: '2. L\'Appareil digestif, le Tube digestif et les Deux Transformations des aliments',
        content: `La digestion est l'ensemble des transformations mécaniques et chimiques que subissent les aliments complexes pour être réduits en molécules simples, solubles et assimilables appelées « nutriments ».

A. Les deux grandes transformations :
1. La transformation mécanique :
   - Dans la bouche : Les dents coupent (incisives), déchirent (canines) et écrasent (molaires) les aliments : c'est la mastication. La langue brasse et forme le bol alimentaire.
   - Dans l'estomac : Les puissants muscles de la paroi gastrique se contractent pour malaxer et broyer la nourriture.
   - Dans l'intestin : Les mouvements ondulatoires involontaires (péristaltisme) poussent les résidus vers l'avant.
2. La transformation chimique :
   - Elle s'opère sous l'action d'enzymes contenues dans les sucs digestifs qui coupent chimiquement les aliments en nutriments simples :
   - La salive (bouche) : Sécrétée par les glandes salivaires, elle contient l'amylase salivaire qui transforme l'amidon cuit en maltose.
   - Le suc gastrique (estomac) : Suc très acide qui commence la découpe des protéines.
   - Le suc pancréatique et le suc intestinal (intestin grêle) : Découpent définitivement les sucres, protides et graisses.
   - La bile : Liquide verdâtre et amer produit en continu par le foie et stocké dans la vésicule biliaire. La bile n'a pas d'enzyme mais émulsionne les graisses en fines gouttelettes pour faciliter leur attaque par les sucs digestifs.

B. Tube digestif vs Appareil digestif :
- Le tube digestif (conduit continu d'environ 8 à 9 mètres où passent les aliments) :
  Bouche -> Pharynx -> Œsophage -> Estomac -> Intestin grêle -> Gros intestin -> Rectum -> Anus.
- L'appareil digestif = Tube digestif + Glandes digestives annexes (Glandes salivaires, Foie, Pancréas).
Attention : Les aliments ne passent JAMAIS à l'intérieur du foie ou du pancréas !

C. L'absorption intestinale :
Elle a lieu au niveau de l'intestin grêle, dont la paroi interne est tapissée de millions de replis microscopiques très vascularisés appelés villosités intestinales. Les nutriments solubles (glucose, acides aminés, acides gras, vitamines, sels minéraux, eau) traversent cette paroi pour entrer dans le sang et la lymphe.`,
        keyPoints: [
          'Deux transformations : Mécanique (mastication, brassage) et Chimique (enzymes des sucs digestifs).',
          'Trajet du tube digestif : Bouche -> Œsophage -> Estomac -> Intestin grêle -> Gros intestin -> Anus.',
          'Glandes annexes : Foie (sécrète la bile), Pancréas, Glandes salivaires.',
          'L\'absorption des nutriments s\'effectue à travers les villosités de l\'intestin grêle.',
        ],
        cepTips: 'Retenez bien : Les aliments ne traversent jamais le foie ou le pancréas ; ces organes sécrètent leurs sucs dans le tube digestif par des canaux.',
      },
      {
        title: '3. Maladies de malnutrition et avitaminoses',
        content: `Une mauvaise alimentation quantitative ou qualitative engendre de redoutables maladies nutritionnelles :

A. Les maladies de malnutrition :
1. Le Kwashiorkor :
   - Cause : Carence aiguë en protides (protéines) chez le jeune enfant, fréquente au moment d'un sevrage brutal où l'enfant est nourri uniquement de bouillies d'amidon (maïs ou manioc sans lait ni poisson).
   - Symptômes : Gros ventre gonflé et ballonné, œdèmes (gonflements d'eau) aux pieds, aux jambes et aux joues, cheveux roux décolorés et cassants, peau sèche et squameuse, regard triste et apathique.
   - Traitement et prévention : Alimenter l'enfant avec des aliments riches en protéines (bouillie enrichie de farine de soja, poisson séché moulu, œufs, lait, purée de niébé).
2. Le Marasme nutritionnel :
   - Cause : Dénutrition globale aiguë causée par un manque prolongé à la fois de protéines et de calories (famine ou sous-alimentation totale).
   - Symptômes : Maigreur extrême, côtes saillantes, peau ridée et flasque donnant le visage d'un petit vieillard, disparition complète des graisses et des muscles, absence totale d'œdèmes (contrairement au kwashiorkor).
3. L'Obésité :
   - Cause : Excès prolongé d'aliments trop gras et sucrés, couplé au manque d'activité physique. Favorise l'hypertension artérielle et le diabète.

B. Les Avitaminoses (maladies provoquées par la carence en une vitamine donnée) :
1. Carence en vitamine A : La cécité crépusculaire (xérophtalmie) : L'enfant voit très mal ou devient aveugle dès que tombe la pénombre du soir, avec assèchement de la cornée. (Sources : huile de palme rouge, mangues mûres, papayes, carottes, jaune d'œuf, foie).
2. Carence en vitamine B1 : Le béribéri : Paralysie et douleurs musculaires des jambes, essoufflement et défaillance cardiaque. (Sources : enveloppe des grains de céréales, maïs non raffiné, arachides).
3. Carence en vitamine C : Le scorbut : Gencives rouges, boursouflées et saignantes, déchaussement et perte des dents, mauvaise cicatrisation des plaies. (Sources : agrumes [oranges, citrons], tomates, papayes, goyaves fraîches).
4. Carence en vitamine D et calcium : Le rachitisme : Os mous et déformés, jambes arquées en X ou en O, tête aplatie, déformation de la cage thoracique. (Sources : exposition modérée au soleil matinal qui permet à la peau de fabriquer la vitamine D, poissons gras, lait).

C. Carences en sels minéraux vitaux :
- Carence en Fer : L'anémie : Sang pauvre en globules rouges, pâleur du dessous des paupières et des paumes, fatigue intense et essoufflement. (Sources : viande rouge, foie, haricots, légumes verts foncés).
- Carence en Iode : Le goitre (gonflement volumineux de la glande thyroïde au niveau de la gorge) et retard mental chez l'enfant. (Prévention : consommer exclusivement du sel de cuisine enrichi en iode).`,
        keyPoints: [
          'Kwashiorkor : manque de protides -> gros ventre ballonné, œdèmes, cheveux roux et cassants.',
          'Marasme : manque global d\'énergie et protéines -> maigreur squelettique, faciès de vieillard, pas d\'œdèmes.',
          'Avitaminose A : cécité crépusculaire (difficulté à voir dans la nuit).',
          'Avitaminose C : scorbut (gencives saignantes et dents déchaussées).',
          'Avitaminose D : rachitisme (os mous et jambes déformées en arceau).',
          'Carence en fer : anémie ; Carence en iode : goitre.',
        ],
        cepTips: 'Tableau des maladies de nutrition au CEP : Kwashiorkor = Protéines ; Rachitisme = Vitamine D et Calcium ; Scorbut = Vitamine C ; Cécité crépusculaire = Vitamine A.',
      },
    ],
    flashcards: [
      { question: 'Quelles sont les manifestations visibles du Kwashiorkor ?', answer: 'Un ventre ballonné, des œdèmes aux pieds et au visage, et des cheveux roux décolorés et cassants.' },
      { question: 'Quelle maladie de carence provoque le saignement des gencives ?', answer: 'Le scorbut, causé par un manque de vitamine C.' },
      { question: 'Quel organe sécrète la bile et dans quel organe se fait l\'absorption des nutriments ?', answer: 'Le foie produit la bile ; l\'absorption se fait dans l\'intestin grêle.' },
      { question: 'Quelle est la cause du rachitisme chez l\'enfant ?', answer: 'Une carence en vitamine D et en calcium, provoquant une mauvaise calcification des os.' },
    ],
  },

  // ==========================================
  // LEÇON 3 : LES MACHINES SIMPLES (LEVIERS ET POULIE)
  // ==========================================
  {
    id: 'est_mach_01',
    subject: 'EST',
    subCategory: 'Machines simples',
    saNumber: 'SA 3',
    title: 'Les Machines simples : Les Leviers et la Poulie',
    theme: 'Mécanique pratique pour faciliter le travail et réduire l\'effort',
    overview: 'Définition d\'une machine simple, constitution et fonctionnement d\'un levier (Point d\'appui A, Puissance/Force motrice P/F, Résistance R), les 3 genres de leviers, et l\'action des poulies fixes et mobiles.',
    sections: [
      {
        title: '1. Qu\'est-ce qu\'une machine simple et constitution fondamentale du Levier',
        content: `Une machine simple est un instrument mécanique élémentaire composé d'une ou deux pièces qui permet de transformer, de démultiplier ou de diriger une force pour accomplir un travail physique avec beaucoup moins d'effort humain.

Le Levier :
C'est une barre rigide (en fer ou en bois solide) pouvant pivoter librement autour d'un point d'appui fixe.
Tout levier en mouvement comporte trois points fondamentaux indispensables à annoter sur un schéma :
1. Le point d'appui (noté A) ou pivot : L'axe fixe ou l'obstacle rigide sur lequel repose la barre.
2. Le point d'application de la Puissance ou Force motrice (noté P ou F) : L'endroit précis où l'homme (ou un moteur) exerce son effort musculaire.
3. Le point d'application de la Résistance ou Charge (noté R) : L'endroit où repose le poids de la charge lourde à soulever ou l'obstacle à vaincre.

Les bras de levier et la condition d'équilibre :
- Le bras de force (d1) : Distance entre le point d'appui A et la force appliquée F.
- Le bras de résistance (d2) : Distance entre le point d'appui A et la résistance R.
La loi fondamentale d'équilibre du levier :
Force motrice × Bras de force = Résistance × Bras de résistance (F × d1 = R × d2).
Règle d'or de la mécanique : Plus le bras de force est long par rapport au bras de résistance, plus la force à fournir pour soulever la charge est petite.`,
        keyPoints: [
          'Machine simple : dispositif élémentaire réduisant ou réorientant l\'effort musculaire.',
          '3 parties clés du levier : Point d\'appui (A), Force motrice (F), Résistance ou charge (R).',
          'Loi d\'équilibre : F × d1 = R × d2.',
          'Plus on éloigne la main du point d\'appui (bras de force long), plus l\'effort est facile.',
        ],
        cepTips: 'Au CEP, retenez la lettre de chaque partie : A = Appui, F (ou P) = Force (Puissance), R = Résistance.',
      },
      {
        title: '2. Les Trois Genres de Leviers et leurs exemples de la vie courante',
        content: `Selon la position relative du point d'appui (A), de la force motrice (F) et de la résistance (R), on distingue trois genres de leviers :

1. Le levier du 1er genre (dit Inter-appui) :
- Configuration : Le point d'appui (A) est situé au milieu, entre la force (F) et la résistance (R).
- Schéma fonctionnel : F -------------- A -------------- R
- Exemples de la vie courante :
  - La paire de ciseaux : L'axe de rotation central est l'appui A, les doigts serrant les anneaux exercent la force F, le tissu ou papier coupé entre les lames est la résistance R.
  - La pince tenaille ou pince coupante.
  - La balançoire à bascule des enfants dans les parcs.
  - Le pied-de-biche pour arracher un gros clou.
  - La barre à mine utilisée par les terrassiers pour faire basculer un bloc de pierre.

2. Le levier du 2e genre (dit Inter-résistant) :
- Configuration : La résistance ou charge (R) est située au milieu, entre le point d'appui (A) et la force motrice (F).
- Schéma fonctionnel : A -------------- R -------------- F
- Propriété mécanique : C'est le multiplicateur de force par excellence ! Le bras de force est obligatoirement plus long que le bras de résistance, donc l'effort musculaire à fournir est toujours très inférieur au poids réel de la charge.
- Exemples de la vie courante :
  - La brouette : L'axe de la roue avant posée au sol est l'appui A, le sable lourd dans la cuve est la résistance R au milieu, les mains soulevant les brancards exercent la force F.
  - Le casse-noix : La charnière est A, la noix dure à écraser est R au centre, les mains pressant les poignées exercent F.
  - Le décapsuleur : Le point appuyé sur la capsule est A, le crochet soulevant le rebord est R, la main levant le manche exerce F.

3. Le levier du 3e genre (dit Inter-puissant ou inter-moteur) :
- Configuration : La force motrice (F) est appliquée au milieu, entre le point d'appui (A) et la résistance (R).
- Schéma fonctionnel : A -------------- F -------------- R
- Propriété mécanique : Il ne réduit pas l'effort (il faut exercer une force supérieure à la charge), mais il permet d'accroître la vitesse, la précision et l'amplitude du geste.
- Exemples de la vie courante :
  - La pince à épiler ou pince à sucre : Les branches soudées au bout forment l'appui A, les doigts pinçant au milieu exercent la force F, le poil ou morceau saisi à l'extrémité est R.
  - La canne à pêche : La main arrière tenant le talon est A, la main avant tirant sur le manche exerce F, le poisson au bout de la ligne est R.
  - La pelle : La main haute sur le manche est A, la main basse soulevant la terre exerce F, la terre dans la pelle est R.
  - L'avant-bras humain : L'articulation du coude est A, le tendon du muscle biceps s'insère au milieu pour exercer la force F, l'objet porté dans la paume de la main est R.`,
        keyPoints: [
          '1er genre (Inter-appui) : A au milieu (ciseaux, tenailles, balançoire).',
          '2e genre (Inter-résistant) : R au milieu (brouette, casse-noix, décapsuleur). Réduit considérablement l\'effort.',
          '3e genre (Inter-puissant) : F au milieu (pince à épiler, canne à pêche, pelle, avant-bras).',
        ],
        cepTips: 'Moyen mnémotechnique magique pour le CEP : Retenez l\'ordre des lettres centrales 1-2-3 -> A-R-F (Appui au milieu pour le 1er ; Résistance au milieu pour le 2e ; Force au milieu pour le 3e).',
      },
      {
        title: '3. La Poulie : Poulie fixe, Poulie mobile et Palan',
        content: `La poulie est une roue tournant autour d'un axe central et portant sur sa circonférence une gorge (jante creuse) dans laquelle se déplace une corde ou un câble.

A. La poulie fixe :
- L'axe de la poulie est solidement fixé à un support immobile (ex : la potence d'un puits de village pour puiser de l'eau).
- Propriété mécanique : Elle ne diminue pas la force à exercer (pour hisser un seau de 10 kg, il faut tirer avec une force équivalente à 10 kg).
- Son immense avantage : Elle change avantageusement la direction de l'effort. Au lieu de se pencher dangereusement pour tirer vers le haut, l'opérateur tire la corde vers le bas en profitant de la masse de son propre corps.

B. La poulie mobile :
- La poulie est directement suspendue à la corde et monte en même temps que la charge qui est accrochée à son axe.
- Propriété mécanique : La poulie mobile divise l'effort musculaire nécessaire par deux !
  Formule : Force = Résistance / 2 (F = R / 2). Pour hisser un fardeau de 60 kg, un effort de seulement 30 kg suffit.

C. Le palan :
- C'est un appareil associant plusieurs poulies fixes et plusieurs poulies mobiles reliées par un même câble.
- Utilisé sur les grues de chantier et au Port Autonome de Cotonou, il permet de démultiplier considérablement la force humaine pour soulever des conteneurs et des charges de plusieurs tonnes sans difficulté.`,
        keyPoints: [
          'Poulie fixe : axe immobile, ne réduit pas la force (F = R), mais change la direction de l\'effort (on tire vers le bas).',
          'Poulie mobile : se déplace avec la charge, divise l\'effort par 2 (F = R / 2).',
          'Le palan associe poulies fixes et mobiles pour décupler la force.',
        ],
        cepTips: 'Au CEP : "Quel est le rôle d\'une poulie fixe installée sur un puits ?" Elle permet de puiser l\'eau en tirant vers le bas au lieu de tirer vers le haut.',
      },
    ],
    flashcards: [
      { question: 'Quelles sont les trois parties indispensables d\'un levier ?', answer: 'Le point d\'appui (A), la force motrice (F) et la résistance ou charge (R).' },
      { question: 'À quel genre de levier appartient la brouette et quel élément est au milieu ?', answer: 'Levier du 2e genre (inter-résistant), la résistance (charge) est située au milieu.' },
      { question: 'Quel est l\'avantage d\'une poulie fixe au-dessus d\'un puits ?', answer: 'Elle change la direction de la force (permet de tirer vers le bas au lieu de hisser vers le haut).' },
      { question: 'Quel est l\'effet mécanique d\'une poulie mobile sur l\'effort à fournir ?', answer: 'Elle divise l\'effort nécessaire par deux (F = R / 2).' },
    ],
  },

  // ==========================================
  // LEÇON 4 : LES PREMIERS HOMMES SONT DIFFÉRENTS DE NOUS
  // ==========================================
  {
    id: 'est_evol_01',
    subject: 'EST',
    subCategory: 'Les premiers hommes',
    saNumber: 'SA 4',
    title: 'Les Premiers Hommes sont différents de nous : Origine, Modes de vie et Évolution',
    theme: 'Paléontologie, archéologie et évolution de l\'espèce humaine',
    overview: 'Comprendre comment l\'archéologie et les fossiles ont permis de reconstituer l\'histoire des premiers hommes, comparer la vie au Paléolithique (avec le feu) et au Néolithique (avec l\'agriculture), et retracer les étapes anatomiques de l\'évolution de l\'homme.',
    sections: [
      {
        title: '1. L\'Archéologie et la reconstitution de l\'histoire des premiers hommes',
        content: `À l'époque où sont apparus les premiers hommes (la Préhistoire), l'écriture n'existait pas encore. Pour découvrir comment vivaient nos très lointains ancêtres et reconstituer leur histoire, la science s'appuie sur deux disciplines : l'archéologie (fouilles des vestiges anciens) et la paléontologie (étude des êtres vivants fossilisés).

Ce qui a permis de connaître les premiers hommes :
1. Les fouilles archéologiques systématiques des couches profondes du sol terrestre.
2. L'étude des fossiles humains : Des ossements, des crânes et des dents pétrifiés conservés dans les sédiments rocheux pendant des centaines de milliers, voire des millions d'années.
3. Les outils de pierre taillée puis de pierre polie : Galets aménagés, bifaces en silex, pointes de flèches, grattoirs, perçoirs et haches façonnés par l'homme préhistorique.
4. Les débris de leurs repas : Tas d'ossements d'animaux brisés pour en extraire la moelle, arêtes de poissons, amas de coquillages marins.
5. Les traces de foyers : Charbons de bois et cendres fossilisées qui témoignent de l'utilisation du feu.
6. L'art pariétal et rupestre : Les peintures et gravures colorées réalisées à l'ocre sur les parois des grottes (scènes de chasse, silhouettes d'éléphants, de mammouths, d'antilopes et empreintes de mains).
7. Les sépultures anciennes : Les squelettes enterrés avec des parures et des offrandes, prouvant l'existence de sentiments et de respect pour les morts.

L'Afrique, berceau incontesté de l'humanité :
Tous les plus anciens fossiles d'hominidés au monde ont été mis au jour sur le continent africain (dans la vallée du grand Rift en Éthiopie, au Kenya, en Tanzanie et au Tchad). C'est en Afrique que le genre humain est né avant de migrer et d'essaimer sur tous les autres continents de la Terre.`,
        keyPoints: [
          'L\'archéologie reconstitue le passé sans écriture grâce aux fossiles, outils, foyers, peintures et tombes.',
          'Les fossiles sont des restes minéralisés d\'êtres vivants conservés dans les roches.',
          'L\'Afrique est reconnue par tous les scientifiques comme le berceau de l\'humanité.',
        ],
        cepTips: 'Question classique au CEP : "Quel continent est considéré comme le berceau de l\'humanité et pourquoi ?" L\'Afrique, car on y a découvert les plus anciens fossiles d\'ancêtres humains.',
      },
      {
        title: '2. Comment vivaient les premiers hommes : Paléolithique vs Néolithique',
        content: `La Préhistoire se partage en deux périodes majeures aux modes de vie radicalement opposés :

A. Le Paléolithique (Âge de la pierre taillée / ancienne) :
- Mode de vie nomade : Les hommes ne possèdent pas d'habitat fixe ; ils se déplacent constamment par petits groupes pour suivre les troupeaux d'animaux sauvages au fil des saisons.
- Activités de subsistance : Ils vivent exclusivement de la chasse au gibier, de la pêche dans les cours d'eau et de la cueillette de fruits sauvages, de baies, de racines et de feuilles (ils sont prédateurs).
- Habitat : Ils s'abritent temporairement sous des surplombs rocheux, à l'entrée des grottes naturelles ou construisent des huttes légères en branchages recouvertes de peaux de bêtes.
- Habillement : Ils s'habillent de peaux d'animaux raclées, séchées et cousues avec des aiguilles faites en os.
- Découverte capitale du Paléolithique : La domestication et la maîtrise du feu par Homo erectus (il y a environ 400 000 ans). Le feu a totalement transformé la condition humaine :
  1. Cuire les aliments (viandes et tubercules), ce qui les rend tendres, digestes et élimine les parasites.
  2. Fournir de la chaleur pour résister aux périodes de grand froid.
  3. Éclairer l'obscurité de la nuit et pénétrer profondément dans les cavernes.
  4. Éloigner et effrayer les fauves et prédateurs dangereux.
  5. Durcir au feu la pointe des épieux en bois pour chasser plus efficacement.

B. Le Néolithique (Âge de la pierre polie / nouvelle) :
- Révolution néolithique sédentaire : L'homme s'installe définitivement sur une terre et construit les premiers villages avec des maisons en bois, en torchis ou en pierre.
- Naissance de l'agriculture : L'homme apprend à semer des graines de céréales (blé, orge, mil, riz) et à récolter ses propres aliments (il devient producteur).
- Naissance de l'élevage : Il capture et apprivoise les animaux sauvages (le chien, le bœuf, le mouton, la chèvre, le porc) pour avoir du lait, de la viande, de la laine et de la force de traction.
- Inventions artisanales :
  - La pierre polie : Polissage des pierres pour fabriquer des haches robustes servant à abattre les arbres et défricher les champs.
  - La poterie en terre cuite : Modelage et cuisson d'argile pour créer des marmites, des jarres à eau et des greniers à grains.
  - Le tissage : Utilisation de la laine des moutons et du lin pour tisser les premiers vêtements textiles.`,
        keyPoints: [
          'Paléolithique : homme nomade, chasseur-cueilleur, abris dans les grottes, outils en pierre taillée, maîtrise du feu.',
          'Néolithique : homme sédentaire, agriculteur-éleveur, premiers villages, outils en pierre polie, poterie et tissage.',
          'La maîtrise du feu a permis de cuire les aliments, se réchauffer, s\'éclairer et se protéger des bêtes féroces.',
        ],
        cepTips: 'Tableau comparatif au CEP : Paléolithique = Nomade + Chasse + Pierre taillée ; Néolithique = Sédentaire + Agriculture + Élevage + Pierre polie.',
      },
      {
        title: '3. Les différentes évolutions de l\'aspect de l\'homme',
        content: `Sur plusieurs millions d'années, le corps et le crâne de l'homme ont subi des transformations anatomiques successives spectaculaires :

1. L'Australopithèque (ex : le fossile "Lucy", il y a 3 à 4 millions d'années en Afrique) :
- Aspect physique : Petite taille (1,10 m à 1,30 m), corps velu, bras longs adaptés pour grimper aux branches d'arbres.
- Locomotion : Première marche debout (bipède), mais encore imparfaite et maladroite.
- Tête : Très petite boîte crânienne (environ 400 à 500 cm³), front très bas et fuyant, mâchoires très en avant (prognathisme prononcé). Ne fabrique aucun outil.

2. Homo habilis (« l'homme habile », il y a 2,5 millions d'années en Afrique) :
- Aspect physique : Taille moyenne (environ 1,40 m), bipédie plus assurée et stable au sol.
- Tête : Cerveau plus gros (environ 650 cm³), face moins projetée vers l'avant.
- Grande innovation : C'est le premier être vivant à fabriquer intentionnellement des outils en frappant des galets de pierre pour obtenir un tranchant (les choppers).

3. Homo erectus (« l'homme dressé ou debout », il y a 1,8 million d'années) :
- Aspect physique : Grande stature robuste (1,60 m à 1,75 m), marche bipède parfaite, identique à la nôtre.
- Tête : Volume crânien beaucoup plus important (900 à 1 100 cm³), front bas avec un épais bourrelet osseux au-dessus des yeux.
- Réalisations : Il invente le biface (pierre taillée sur deux faces parfaitement symétriques), domestique le feu et devient le premier voyageur à quitter l'Afrique pour peupler l'Asie et l'Europe.

4. Homo neanderthalensis (l'Homme de Néandertal, il y a 200 000 ans) :
- Aspect physique : Corps court, extrêmement trapu, puissant et musclé, spécialement adapté aux grands froids glaciaires d'Europe.
- Tête : Grand volume crânien (1 500 cm³), crâne étiré vers l'arrière en chignon, pas de menton.
- Culture : Il enterre ses morts dans des sépultures rituelles avec des fleurs et des outils.

5. Homo sapiens (« l'homme sage ou moderne », apparu il y a environ 300 000 ans en Afrique) :
- Aspect physique : Boîte crânienne arrondie et volumineuse (environ 1 400 cm³), front vertical et redressé, mâchoire fine avec un menton bien marqué et saillant, disparition des bourrelets osseux des sourcils.
- Capacités extraordinaires : Langage articulé perfectionné, créateur des chefs-d'œuvre de l'art rupestre et des sculptures, inventeur de l'arc à flèches et des harpons.
- Espèce actuelle : TOUS les êtres humains qui peuplent la Terre aujourd'hui, quelle que soit leur couleur de peau, appartiennent à cette unique espèce : Homo sapiens.`,
        keyPoints: [
          'Australopithèque : petit cerveau (450 cm³), forte mâchoire en avant, bipédie partielle.',
          'Homo habilis : cerveau plus gros (650 cm³), premier artisan façonnant des galets taillés.',
          'Homo erectus : bipédie parfaite, grand cerveau (1 000 cm³), biface symétrique, maîtrise du feu.',
          'Homo sapiens : front droit, menton bien dessiné, grand cerveau (1 400 cm³), parole, art pariétal.',
        ],
        cepTips: 'L\'ordre chronologique à mémoriser pour l\'examen : Australopithèque -> Homo habilis -> Homo erectus -> Homo sapiens.',
      },
    ],
    flashcards: [
      { question: 'Quel continent est le berceau de l\'humanité ?', answer: 'Le continent africain.' },
      { question: 'Quels sont les avantages apportés par la maîtrise du feu pour les premiers hommes ?', answer: 'Cuire la viande, se réchauffer du froid, s\'éclairer dans les grottes et faire fuir les animaux féroces.' },
      { question: 'Quelle est la grande différence de mode de vie entre le Paléolithique et le Néolithique ?', answer: 'L\'homme était nomade chasseur-cueilleur au Paléolithique, puis est devenu sédentaire agriculteur-éleveur au Néolithique.' },
      { question: 'À quelle espèce appartiennent tous les hommes vivant sur Terre aujourd\'hui ?', answer: 'À l\'espèce Homo sapiens (l\'homme moderne).' },
    ],
  },

  // ==========================================
  // LEÇON 5 : L'ÉNERGIE AUTOUR DE NOUS
  // ==========================================
  {
    id: 'est_ener_01',
    subject: 'EST',
    subCategory: 'Énergie autour de nous',
    saNumber: 'SA 5',
    title: 'L\'Énergie autour de nous : Énergie Solaire et Types d\'Énergie',
    theme: 'Physique de l\'énergie, écologie et préservation de l\'environnement',
    overview: 'Découvrir la nature de l\'énergie, le rôle capital de l\'énergie solaire, et maîtriser les classifications d\'énergies : renouvelables vs non renouvelables, polluantes vs non polluantes.',
    sections: [
      {
        title: '1. Qu\'est-ce que l\'énergie et l\'importance capitale de l\'Énergie Solaire',
        content: `L'énergie est la grandeur physique qui mesure la capacité d'un système à produire un travail, de la chaleur, de la lumière ou à mettre un corps en mouvement mécanique.

L'Énergie Solaire :
Le Soleil est la source primaire fondamentale de vie et d'énergie sur notre planète Terre :
- Dans la nature : Sans le Soleil, la Terre serait un astre glacé et mort. Le rayonnement solaire éclaire les plantes vertes et permet la photosynthèse chlorophyllienne (processus par lequel les feuilles fabriquent la matière nutritive végétale et rejettent le dioxygène indispensable à notre respiration). Le soleil chauffe l'air et les océans, créant ainsi les vents et le cycle naturel de l'eau (évaporation des mers qui produit la pluie sur nos champs).
- Dans la vie quotidienne et technologique au Bénin :
  1. L'énergie solaire thermique : Le rayonnement du soleil est capté pour produire directement de la chaleur. Exemples : Le séchage naturel indispensable des récoltes étalées au soleil (maïs, piment, cosses de manioc pour le gari), les fours solaires et les chauffe-eau solaires.
  2. L'énergie solaire photovoltaïque : Des panneaux solaires dotés de cellules électroniques en silicium captent la lumière du soleil et la transforment instantanément en courant électrique continu.
  Au Bénin, pays très ensoleillé, l'énergie solaire photovoltaïque permet d'éclairer les lampadaires publics des rues, d'alimenter en électricité propre les centres de santé ruraux, les écoles primaires de brousse et de faire fonctionner les pompes automatiques des forages d'eau potable.`,
        keyPoints: [
          'Le Soleil est la source d\'énergie primaire indispensable à la vie, à la photosynthèse et au cycle de l\'eau.',
          'Énergie solaire thermique = produit de la chaleur pour sécher les récoltes ou chauffer l\'eau.',
          'Énergie solaire photovoltaïque = produit de l\'électricité grâce aux panneaux solaires.',
          'Le Bénin bénéficie d\'un très fort ensoleillement idéal pour l\'électrification solaire.',
        ],
        cepTips: 'Panneau solaire photovoltaïque = conversion directe des rayons de lumière en électricité sans pièce mécanique.',
      },
      {
        title: '2. Énergies renouvelables vs Énergies non renouvelables',
        content: `On classe les sources d'énergie disponibles sur Terre en deux grandes catégories :

A. Les Énergies renouvelables :
- Définition : Ce sont des sources d'énergie inépuisables ou capables de se reconstituer naturellement et perpétuellement à l'échelle du temps humain.
- Principales sources renouvelables :
  1. L'énergie solaire : Fournie abondamment et gratuitement par le rayonnement inépuisable du Soleil.
  2. L'énergie éolienne : Produite par la force dynamique du vent qui fait tourner les pales des éoliennes pour actionner un générateur.
  3. L'énergie hydraulique : Produite par la force motrice des chutes d'eau et des cours d'eau retenus dans des barrages hydroélectriques (ex : le barrage de Nangbéto sur le fleuve Mono).
  4. La biomasse : Énergie tirée de la matière vivante végétale et animale (bois de feu issu de forêts replantées, biogaz produit par la fermentation des bouses de vache et des ordures ménagères).
  5. La géothermie : Chaleur naturelle contenue dans les profondeurs de la roche terrestre.

B. Les Énergies non renouvelables :
- Définition : Ce sont des ressources terrestres stockées dans le sous-sol en quantité limitée, qui diminuent inéluctablement à mesure qu'on les consomme et qui ne se régénèrent pas à l'échelle humaine.
- Principales sources non renouvelables :
  1. Les combustibles fossiles (formés par l'enfouissement et la décomposition très lente d'anciens êtres vivants il y a des centaines de millions d'années) :
     - Le pétrole brut : D'où proviennent l'essence pour motos et voitures, le gasoil pour camions, le kérosène des avions et le pétrole lampant.
     - Le charbon minéral (houille et lignite).
     - Le gaz naturel (gaz de ville, gaz butane en bouteille pour les cuisines).
  2. L'uranium : Minerai radioactif extrait du sol pour alimenter les réacteurs des centrales nucléaires.`,
        keyPoints: [
          'Énergies renouvelables = inépuisables et perpétuelles (soleil, vent, eau des rivières, biomasse).',
          'Énergies non renouvelables = stocks fossiles limités qui s\'épuisent (pétrole, charbon, gaz naturel, uranium).',
          'Les énergies fossiles mettent des millions d\'années à se former dans le sous-sol de la Terre.',
        ],
        cepTips: 'Au CEP : Savoir classer sans hésiter : Solaire, vent, eau = Renouvelables ; Pétrole, charbon, gaz = Non renouvelables.',
      },
      {
        title: '3. Énergies polluantes vs Énergies non polluantes et Protection de notre cadre de vie',
        content: `Selon leur incidence sur la santé de l'homme, la pureté de l'air et le climat de la Terre, on oppose :

A. Les Énergies non polluantes (dites énergies propres ou vertes) :
- Définition : Ce sont des énergies dont le fonctionnement et l'utilisation ne rejettent pratiquement aucun polluant toxique dans l'air, aucune fumée noire ni aucun gaz à effet de serre.
- Exemples majeurs :
  - L'énergie solaire (panneaux photovoltaïques et capteurs thermiques).
  - L'énergie éolienne.
  - L'énergie hydraulique (centrales hydroélectriques).
- Bienfaits pour l'humanité : Elles n'empoisonnent pas les poumons des enfants et ne dérèglent pas le climat mondial.

B. Les Énergies polluantes :
- Définition : Ce sont des énergies dont la combustion et l'exploitation libèrent de grandes quantités de gaz toxiques et de déchets polluants dans l'environnement.
- Dangers pour la santé et le climat :
  1. Rejet massif de dioxyde de carbone (CO2) : Principal gaz responsable de l'effet de serre et du réchauffement climatique planétaire (qui provoque au Bénin l'avancée de la mer sur la côte littorale, des inondations violentes et des sécheresses prolongées).
  2. Fumées nocives et particules fines : Émises par les pots d'échappement des motos et des vieux véhicules diesel, ou le brûlage du charbon et des pneus, ces fumées provoquent des maladies respiratoires graves (asthme, bronchites, toux chroniques).
  3. Marées noires : Pollutions causées par les marées de pétrole brut accidentellement déversées dans la mer qui tuent les poissons et empoisonnent les lagunes.

Le civisme écologique au Bénin :
Pour léguer un Bénin vert et prospère aux générations futures, chaque élève doit adopter des gestes éco-responsables : éteindre les ampoules allumées inutilement, planter des arbres et encourager l'énergie solaire.`,
        keyPoints: [
          'Énergies non polluantes/propres (solaire, éolien, hydro) : zéro fumée toxique, préservent l\'atmosphère.',
          'Énergies polluantes (combustibles fossiles : pétrole, charbon, gaz) : dégagent du CO2 et des fumées toxiques.',
          'Le CO2 rejeté par les énergies fossiles est le grand responsable du réchauffement climatique.',
        ],
        cepTips: 'Question d\'examen : "Pourquoi dit-on que l\'énergie solaire est une énergie propre ?" Parce qu\'elle ne produit aucune fumée polluante et ne dégage aucun gaz à effet de serre.',
      },
    ],
    flashcards: [
      { question: 'Pourquoi l\'énergie solaire est-elle qualifiée d\'énergie renouvelable ?', answer: 'Parce que le rayonnement émis par le Soleil est inépuisable à l\'échelle humaine.' },
      { question: 'Citez deux énergies non renouvelables et polluantes.', answer: 'Le pétrole (essence, gasoil) et le charbon minéral.' },
      { question: 'Comment appelle-t-on le dispositif qui transforme directement la lumière du soleil en électricité ?', answer: 'Le panneau solaire photovoltaïque.' },
      { question: 'Quel gaz à effet de serre majeur est rejeté par la combustion des énergies fossiles ?', answer: 'Le dioxyde de carbone (CO2).' },
    ],
  },

  // ==========================================
  // LEÇON 6 : LE CORPS HUMAIN (RESPIRATION ET CIRCULATION)
  // ==========================================
  {
    id: 'est_sante_01',
    subject: 'EST',
    subCategory: 'Corps humain & Santé',
    saNumber: 'SA 6',
    title: 'La Respiration et la Circulation Sanguine chez l\'Homme',
    theme: 'Physiologie humaine, oxygénation et transport des nutriments',
    overview: 'Le trajet de l\'air, les échanges gazeux dans les alvéoles pulmonaires, l\'anatomie du cœur (4 cavités) et le rôle des artères et veines.',
    sections: [
      {
        title: '1. L\'Appareil respiratoire et les échanges gazeux',
        content: `La respiration permet d'apporter le dioxygène (O2) indispensable pour brûler les nutriments dans les cellules et de rejeter le dioxyde de carbone (CO2) toxique.
Le trajet de l'air :
Fosses nasales -> Pharynx -> Larynx -> Trachée-artère -> Deux bronches -> Bronchioles -> Alvéoles pulmonaires.
Deux mouvements respiratoires :
- L'inspiration : La cage thoracique se soulève et s'élargit grâce aux muscles intercostaux et à l'abaissement du diaphragme. L'air pur riche en dioxygène pénètre dans les poumons.
- L'expiration : La cage thoracique s'abaisse et rétrécit, chassant l'air vicié chargé de dioxyde de carbone et de vapeur d'eau.
Au niveau des millions de microscopiques alvéoles pulmonaires aux parois très fines, le dioxygène de l'air traverse dans le sang, tandis que le dioxyde de carbone quitte le sang pour être expiré. Le sang passe alors d'une teinte bleuâtre sombre à un rouge écarlate éclatant.`,
        keyPoints: [
          'Trajet de l\'air : Fosses nasales -> Trachée-artère -> Bronches -> Alvéoles pulmonaires.',
          'Les échanges gazeux ont lieu au niveau des alvéoles pulmonaires.',
          'L\'air inspiré est riche en O2 ; l\'air expiré est riche en CO2.',
          'Toujours respirer par le nez pour filtrer, réchauffer et humidifier l\'air.',
        ],
        cepTips: 'Alvéoles pulmonaires = lieu exclusif des échanges gazeux entre l\'air et le sang.',
      },
      {
        title: '2. L\'Appareil circulatoire et le fonctionnement du Cœur',
        content: `Le sang est le liquide vital qui véhicule le dioxygène et les nutriments vers tous les organes, et en ramène les déchets.
Le Cœur :
C'est un muscle creux contractile (le myocarde) de la taille d'un poing, logé dans la poitrine entre les deux poumons. Il fonctionne comme une double pompe automatique.
Il est divisé verticalement par une cloison étanche en deux parties qui ne communiquent jamais entre elles :
- Le cœur droit : Reçoit le sang bleuâtre chargé de dioxyde de carbone et l'envoie vers les poumons pour être nettoyé (petite circulation).
- Le cœur gauche : Reçoit le sang rouge vif oxygéné venant des poumons et le propulse avec force vers tous les organes du corps (grande circulation).
Chaque moitié comprend deux cavités :
- Une oreillette (en haut) qui reçoit le sang.
- Un ventricule (en bas) qui propulse le sang dans les artères.
Le cœur comporte donc exactement 4 cavités : Oreillette droite, Ventricule droit, Oreillette gauche, Ventricule gauche.

Les vaisseaux sanguins :
- Les artères : Vaisseaux épais et élastiques qui partent du cœur pour conduire le sang sous forte pression vers les organes.
- Les veines : Vaisseaux munis de valvules qui ramènent le sang des organes vers le cœur.
- Les capillaires : Vaisseaux microscopiques formant un réseau dense au sein des organes pour nourrir les cellules.`,
        keyPoints: [
          'Le cœur comprend 4 cavités : 2 oreillettes (en haut) et 2 ventricules (en bas).',
          'La cloison centrale sépare hermétiquement le sang oxygéné (gauche) du sang vicié (droit).',
          'Artères = partent du cœur ; Veines = reviennent au cœur.',
        ],
        cepTips: 'Schéma classique du cœur au CEP : Ne jamais faire communiquer le ventricule droit avec le ventricule gauche !',
      },
    ],
    flashcards: [
      { question: 'Combien de cavités comporte le cœur de l\'homme ?', answer: 'Quatre cavités : deux oreillettes et deux ventricules.' },
      { question: 'Où se déroulent précisément les échanges gazeux respiratoires ?', answer: 'Dans les alvéoles pulmonaires.' },
      { question: 'Quelle est la différence entre une artère et une veine ?', answer: 'Une artère transporte le sang du cœur vers les organes ; une veine ramène le sang des organes vers le cœur.' },
    ],
  },
];
