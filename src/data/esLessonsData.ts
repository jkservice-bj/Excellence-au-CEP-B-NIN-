import { Lesson } from '../types';

export const ES_LESSONS: Lesson[] = [
  // ==========================================
  // ÉDUCATION SOCIALE (ES) - HISTOIRE
  // ==========================================
  {
    id: 'es_hist_01',
    subject: 'ES',
    subCategory: 'Histoire',
    saNumber: 'SA 1',
    title: 'Les origines des peuples du Bénin et les grands courants migratoires',
    theme: 'Nos origines et peuplements ancestraux',
    overview: 'Comprendre les mouvements des peuples qui ont fondé les communautés actuelles du Bénin (Adja-Tado, Yoruba, Bariba, Dendi, Peulh, Somba/Otammari).',
    sections: [
      {
        title: '1. Le foyer de migration Adja-Tado',
        content: `Au XVe siècle, des conflits internes à Tado (situé aujourd'hui au Togo actuel) ont provoqué le départ de plusieurs groupes. Menés par des princes légendaires, ces migrants se sont installés d'abord à Allada (royaume d'Ardra).
D'Allada partiront ensuite trois frères selon la tradition :
- L'aîné restera à Allada pour régner.
- Do-Aklin fondera le Danxomè sur le plateau d'Abomey vers 1625.
- Tê-Agbanlin descendra vers le Sud-Est pour fonder Hogbonou (devenu Porto-Novo).`,
        keyPoints: [
          'Tado est le berceau historique des peuples Adja, Fon, Goun et apparentés.',
          'Allada a servi de carrefour et de second foyer de diffusion vers Abomey et Hogbonou.',
          'Do-Aklin est considéré comme le premier ancêtre des rois du Danxomè.',
          'Tê-Agbanlin a fondé Hogbonou vers la fin du XVIIe siècle.',
        ],
        cepTips: 'Au CEP, retenez la filiation : Tado -> Allada -> Danxomè (Abomey) et Hogbonou (Porto-Novo).',
      },
      {
        title: '2. Les peuples du Nord et de l\'Est (Yoruba, Bariba, Somba)',
        content: `À l'Est, les Yoruba et Nago sont venus d'Ilé-Ifè et d'Oyo (actuel Nigéria) pour s'établir à Kétou, Savè, Dassa et Sakété. Kétou est le plus ancien royaume yoruba sur le sol béninois.
Au Nord, Kisra et ses compagnons ont fondé l'empire Baatombu (Nikki, Kouandé, Kandi).
Dans la chaîne de l'Atacora, les Bétammaribè (Somba) ont développé une civilisation d'habitat fortifié (tatas somba) préservant leur indépendance ancestrale.`,
        keyPoints: [
          'Kétou a été fondé par Alakétou, originaire d\'Ilé-Ifè.',
          'Kisra est le chef légendaire fondateur des royaumes Bariba (Nikki est la capitale spirituelle).',
          'La Gaani est la grande fête traditionnelle et culturelle des peuples du Borgou à Nikki.',
          'Les Tatas Somba sont des habitations traditionnelles fortifiées classées au patrimoine de l\'UNESCO.',
        ],
        cepTips: 'Pour le CEP : Nikki = capitale des Bariba ; Kétou = grand royaume Yoruba ; La fête de la Gaani se déroule chaque année à Nikki.',
      },
    ],
    flashcards: [
      { question: 'D\'où sont partis les ancêtres des Fon et des Goun ?', answer: 'De Tado (berceau du peuple Adja).' },
      { question: 'Qui a fondé le royaume de Hogbonou (Porto-Novo) ?', answer: 'Le prince Tê-Agbanlin.' },
      { question: 'Quel personnage légendaire est à l\'origine des royaumes Bariba ?', answer: 'Le roi Kisra.' },
      { question: 'Comment appelle-t-on les maisons fortifiées traditionnelles de l\'Atacora ?', answer: 'Les Tatas Somba.' },
    ],
  },
  {
    id: 'es_hist_02',
    subject: 'ES',
    subCategory: 'Histoire',
    saNumber: 'SA 2',
    title: 'Le Royaume du Danxomè et les grands souverains',
    theme: 'L\'organisation politique et militaire du Danxomè',
    overview: 'Étude des rois bâtisseurs d\'Abomey, des Amazones (Agoodjié) et du rôle de Danxomè dans l\'histoire nationale.',
    sections: [
      {
        title: '1. Les grands rois d\'Abomey et leurs symboles',
        content: `Le Danxomè s'est développé sous une dynastie remarquable :
- Houégbadja (1645-1685) : Le véritable organisateur des lois et de l'administration du royaume.
- Agadja (1708-1732) : Le Conquérant qui conquit Allada et Savi (Ouidah), ouvrant le royaume sur l'Océan Atlantique.
- Tegbesu (1732-1774) : Réorganisateur économique et grand commerçant.
- Guézo (1818-1858) : Symbolisé par la jarre trouée ("Si tous les enfants du pays venaient par leurs doigts boucher les trous, la jarre contiendrait l'eau"). Il développa l'agriculture (palmier à huile) et renforça l'armée des femmes (Amazones).
- Glèlè (1858-1889) : Représenté par le lion et le couteau de guerre (Gou).`,
        keyPoints: [
          'Houégbadja a posé les bases juridiques et coutumières d\'Abomey.',
          'Agadja a donné à Abomey son débouché maritime à Ouidah.',
          'Guézo a prononcé la célèbre maxime de la jarre trouée, symbole d\'unité nationale.',
          'Les Agoodjié (Amazones) étaient un régiment d\'élite féminin redouté.',
        ],
        cepTips: 'Retenez absolument la symbolique de la jarre trouée du roi Guézo : elle enseigne l\'union et la solidarité.',
      },
      {
        title: '2. Le Roi Béhanzin et la résistance héroïque',
        content: `Succédant à Glèlè en 1889, le prince Kondo prend le nom de règne de Béhanzin ("L'œuf du monde"). Son symbole est le requin ("Gbêhin azi bô d\'agbô").
Face aux convoitises françaises sur Cotonou et Porto-Novo, Béhanzin refuse de céder la terre de ses ancêtres.
Après les batailles sanglantes de Dogba, Koussi et Atchoupa contre le Général Dodds (1892-1893), Béhanzin brûle sa capitale Abomey et se rend en janvier 1894 pour épargner son peuple. Il est déporté en Martinique puis en Algérie (Blida) où il meurt en 1906. Ses cendres sont revenues au Bénin en 1928.`,
        keyPoints: [
          'Symbole de Béhanzin : Le requin qui trouble la mer.',
          'Général français qui a mené la guerre contre le Danxomè : Le Général Alfred Dodds.',
          'Béhanzin a été déporté à la Martinique puis en Algérie.',
          'Il incarne le refus patriotique de la domination étrangère.',
        ],
        cepTips: 'Question fréquente au CEP : Quel général a combattu Béhanzin ? Réponse : Le Général Dodds.',
      },
    ],
    flashcards: [
      { question: 'Quel roi a utilisé la jarre trouée comme symbole d\'unité ?', answer: 'Le roi Guézo.' },
      { question: 'Quel est le nom de règne et le symbole du prince Kondo ?', answer: 'Le roi Béhanzin, symbolisé par le requin.' },
      { question: 'Où le roi Béhanzin est-il mort en exil ?', answer: 'À Blida en Algérie en 1906.' },
      { question: 'Comment appelait-on les femmes guerrières du Danxomè ?', answer: 'Les Agoodjié (Amazones).' },
    ],
  },
  {
    id: 'es_hist_03',
    subject: 'ES',
    subCategory: 'Histoire',
    saNumber: 'SA 3',
    title: 'Les héros de la résistance nationale : Bio Guéra et Kaba',
    theme: 'Les luttes anticoloniales dans le septentrion béninois',
    overview: 'Découvrir la bravoure de Bio Guéra dans le Borgou et de Kaba dans l\'Atacora contre l\'impérialisme colonial.',
    sections: [
      {
        title: '1. Bio Guéra (1856-1916) : Le cavalier intrépide du Borgou',
        content: `De son vrai nom Gbaasi N\'Guéra, Bio Guéra est un prince Wasangari né à Kalalé. Prince guerrier et fin stratège équestre, il s'oppose farouchement aux abus coloniaux français : travail forcé, conscription obligatoire pour la Première Guerre mondiale et perception abusive de l'impôt de capitation.
En 1916, il mène l'insurrection populaire à Bembérèkè. Après plusieurs semaines d'affrontements héroïques, traqué par les troupes coloniales, il tombe les armes à la main le 17 décembre 1916 près de Bembérèkè.`,
        keyPoints: [
          'Bio Guéra s\'est révolté en 1916 contre le travail forcé, l\'impôt et l\'enrôlement militaire.',
          'Son champ d\'action principal fut le Borgou (Bembérèkè, Kalalé, Nikki).',
          'Une imposante statue équestre lui rend hommage à l\'entrée de l\'aéroport de Cotonou et à Parakou.',
        ],
        cepTips: 'Bio Guéra = Prince Wasangari, résistance de 1916 à Bembérèkè.',
      },
      {
        title: '2. Kaba et la résistance de l\'Atacora (1916-1917)',
        content: `Kaba était un grand chef de guerre Otammari de l'Atacora. Lorsque l'administrateur colonial français voulut recruter de force les jeunes de la région pour la guerre en Europe, Kaba organisa la résistance dans les falaises rocheuses de l'Atacora.
Utilisant des flèches empoisonnées, la topographie montagneuse et les grottes refuges, ses guerriers tinrent tête à l'armée française. Kaba mourut en martyr lors du siège de la grotte de Datôri en 1917.`,
        keyPoints: [
          'Kaba a dirigé la résistance des populations de l\'Atacora (Natitingou, Boukombé, Datôri).',
          'La révolte a eu lieu en 1916-1917.',
          'Avec Béhanzin et Bio Guéra, Kaba forme la trinité des grands héros de la résistance béninoise.',
        ],
        cepTips: 'Retenez les 3 grands résistants du Bénin : Béhanzin (Sud), Bio Guéra (Borgou/Nord-Est), Kaba (Atacora/Nord-Ouest).',
      },
    ],
    flashcards: [
      { question: 'En quelle année Bio Guéra a-t-il mené la révolte ?', answer: 'En 1916 à Bembérèkè.' },
      { question: 'Dans quelle région Kaba a-t-il combattu ?', answer: 'Dans l\'Atacora (grottes de Datôri).' },
      { question: 'Quelles sont les causes de la révolte de Bio Guéra ?', answer: 'Le travail forcé, les impôts excessifs et l\'enrôlement militaire obligatoire.' },
    ],
  },
  {
    id: 'es_hist_04',
    subject: 'ES',
    subCategory: 'Histoire',
    saNumber: 'SA 4',
    title: 'De l\'Indépendance du 1er août 1960 au Renouveau Démocratique de 1990',
    theme: 'L\'évolution politique moderne du Bénin',
    overview: 'L\'accession à la souveraineté internationale, la période révolutionnaire et l\'historique Conférence nationale de février 1990.',
    sections: [
      {
        title: '1. L\'Indépendance du 1er Août 1960',
        content: `Le 1er août 1960, la République du Dahomey accède officiellement à l'indépendance nationale sous la présidence de Monsieur Hubert Koutoukou Maga.
Trois figures dominaient alors la vie politique :
- Hubert Maga (originaire du Nord)
- Sourou Migan Apithy (originaire de l'Est / Porto-Novo)
- Justin Tometin Ahomadégbé (originaire du Sud-Centre / Abomey)
Le 30 novembre 1975, sous la direction de Mathieu Kérékou, le pays change de nom pour devenir la République Populaire du Bénin, avec l'adoption du marxisme-béninisme.`,
        keyPoints: [
          'Date de l\'indépendance du Bénin : 1er août 1960.',
          'Premier Président de la République : Hubert Coutoucou Maga.',
          'Le Dahomey devient "République Populaire du Bénin" le 30 novembre 1975.',
        ],
        cepTips: 'Date clé incontournable au CEP : 1er août 1960 = Proclamation de l\'indépendance par Hubert Maga.',
      },
      {
        title: '2. La Conférence des Forces Vives de la Nation (Février 1990)',
        content: `À la fin des années 1980, le pays traverse une grave crise économique et sociale (arriérés de salaires des fonctionnaires, fermeture des banques, grèves scolaires).
Du 19 au 28 février 1990, se tient à l'Hôtel PLM Alédjo de Cotonou la Conférence des Forces Vives de la Nation, présidée avec sagesse par Mgr Isidore de Souza (Archevêque de Cotonou).
Cette conférence historique a permis :
- La transition pacifique vers la démocratie multipartite.
- La proclamation de la souveraineté de la conférence.
- La création du poste de Premier Ministre de transition (Nicéphore Soglo).
- L'adoption d'une nouvelle Constitution le 11 décembre 1990. Le Bénin est devenu le pionnier du renouveau démocratique en Afrique.`,
        keyPoints: [
          'Lieu : Hôtel PLM Alédjo à Cotonou du 19 au 28 février 1990.',
          'Président des assises : Mgr Isidore de Souza.',
          'Le Bénin a inventé le concept de Conférence Nationale Souveraine en Afrique.',
        ],
        cepTips: 'Au CEP : Qui a présidé la Conférence Nationale de 1990 ? Réponse : Monseigneur Isidore de Souza.',
      },
    ],
    flashcards: [
      { question: 'Quelle est la date exacte de l\'indépendance du Bénin ?', answer: 'Le 1er août 1960.' },
      { question: 'Qui a été le premier président du Bénin indépendant ?', answer: 'Hubert Coutoucou Maga.' },
      { question: 'Qui a présidé la Conférence Nationale de février 1990 ?', answer: 'Monseigneur Isidore de Souza.' },
      { question: 'Où s\'est tenue la Conférence Nationale de 1990 ?', answer: 'À l\'Hôtel PLM Alédjo à Cotonou.' },
    ],
  },

  // ==========================================
  // ÉDUCATION SOCIALE (ES) - GÉOGRAPHIE
  // ==========================================
  {
    id: 'es_geo_01',
    subject: 'ES',
    subCategory: 'Géographie',
    saNumber: 'SA 1',
    title: 'Situation du Bénin en Afrique et dans le monde & Réalisation de la carte',
    theme: 'Coordonnées, dimensions et cartographie',
    overview: 'Situation géographique, frontières terrestres et maritimes, coordonnées, et maîtrise des composantes essentielles d\'une carte du Bénin.',
    sections: [
      {
        title: '1. Le Bénin en Afrique et dans le monde',
        content: `La République du Bénin est un pays d'Afrique de l'Ouest situé dans la zone intertropicale, entre l'équateur et le tropique du Cancer (entre 6°30' et 12°30' de latitude Nord, et 1° et 3°40' de longitude Est).
Ses limites géographiques sont :
- Au Nord : Le fleuve Niger la sépare du Niger, et la frontière du Burkina Faso.
- Au Sud : L'Océan Atlantique (Golfe de Guinée / Baie du Bénin) avec 125 km de côte sablonneuse.
- À l'Est : La République Fédérale du Nigéria (plus de 700 km de frontière commune).
- À l'Ouest : La République Togolaise.
Superficie officielle retenue au CEP : 114 763 km².
Forme : Le pays s'étire en longueur sur 700 km du Nord au Sud, sa largeur varie de 125 km au Sud à 325 km au Nord.`,
        keyPoints: [
          'Le Bénin est limité par 4 pays : Nigéria (Est), Togo (Ouest), Niger et Burkina Faso (Nord), et l\'Océan Atlantique (Sud).',
          'Superficie officielle du Bénin : 114 763 km².',
          'Longueur du pays du Nord au Sud : environ 700 km.',
          'Longueur du littoral au Sud : 125 km.',
        ],
        cepTips: 'Pour situer le Bénin au CEP : Pays côtier d\'Afrique occidentale donnant sur le Golfe de Guinée.',
      },
      {
        title: '2. Réalisation et lecture de la carte du Bénin',
        content: `Pour réaliser ou lire correctement une carte géographique du Bénin, il faut respecter les 5 composantes fondamentales :
1. Le Titre : Indique le sujet de la carte (ex : Carte physique du Bénin, Carte administrative).
2. L'Orientation : Représentée par une flèche indiquant le Nord (rose des vents).
3. L'Échelle : Rapport entre la distance sur la carte et la distance réelle sur le terrain (ex : 1/1 000 000 signifie 1 cm sur la carte = 10 km sur le terrain).
4. La Légende : Donne la signification des signes, symboles et couleurs conventionnels (bleu pour l'eau, vert pour les plaines, brun pour les montagnes, points pour les villes).
5. La Nomenclature : Ensemble des noms des lieux, cours d'eau, villes et pays voisins écrits lisiblement.`,
        keyPoints: [
          'Les 5 éléments d\'une bonne carte : Titre, Orientation (Nord), Échelle, Légende, Nomenclature.',
          'Le bleu représente toujours l\'eau (fleuves, lacs, océan).',
          'L\'échelle permet de calculer les distances réelles.',
        ],
        cepTips: 'Au CEP, lors d\'un dessin de carte, n\'oubliez JAMAIS la flèche du Nord, le titre et la légende !',
      },
      {
        title: '3. L\'organisation administrative et les communes du Bénin',
        content: `La République du Bénin est subdivisée en :
- 12 Départements administrés chacun par un Préfet (représentant de l'État).
- 77 Communes dirigées par un Conseil communal et un Maire, dont 3 communes à statut particulier (Cotonou, Porto-Novo, Parakou) et 74 communes ordinaires.
- 546 Arrondissements dirigés par des Chefs d'Arrondissement (CA).
- Des milliers de Villages (en milieu rural) et de Quartiers de ville (en milieu urbain).`,
        keyPoints: [
          '12 départements, 77 communes, 546 arrondissements.',
          'Les 3 communes à statut particulier : Cotonou, Porto-Novo, Parakou.',
          'Le Préfet dirige le département au nom du gouvernement central.',
        ],
        cepTips: 'Ne confondez pas : 12 départements et 77 communes au Bénin.',
      },
    ],
    flashcards: [
      { question: 'Quelle est la superficie officielle du Bénin ?', answer: '114 763 km².' },
      { question: 'Quels sont les 5 éléments indispensables d\'une carte géographique ?', answer: 'Le titre, l\'orientation (Nord), l\'échelle, la légende et la nomenclature.' },
      { question: 'Combien de départements et de communes compte le Bénin ?', answer: '12 départements et 77 communes.' },
      { question: 'Citez les 3 communes à statut particulier du Bénin.', answer: 'Cotonou, Porto-Novo et Parakou.' },
    ],
  },
  {
    id: 'es_geo_02',
    subject: 'ES',
    subCategory: 'Géographie',
    saNumber: 'SA 2',
    title: 'La Région Septentrionale du Bénin (Nord : Alibori, Atacora, Borgou, Donga)',
    theme: 'Aspects physiques, humains et économiques du Grand Nord',
    overview: 'Étude complète de la région du Nord Bénin : chaîne de l\'Atacora, climat tropical soudanien, peuplement Bariba/Peulh/Somba, coton, élevage et commerce transfrontalier.',
    sections: [
      {
        title: '1. Aspects physiques du Nord (Relief, Climat, Végétation, Cours d\'eau)',
        content: `Le Nord du Bénin s'étend sur les départements de l'Alibori, l'Atacora, le Borgou et la Donga :
- Relief : Dominé par la chaîne de l'Atacora (seule zone montagneuse du pays avec le Mont Sokbaro à 658 m, point culminant du Bénin) et le plateau cristallin du Borgou.
- Climat : Climat tropical soudanien caractérisé par 2 saisons bien tranchées : une saison pluvieuse (mai à octobre) et une longue saison sèche (novembre à avril) balayée par l'harmattan (vent sec et poussiéreux venu du Sahara).
- Végétation : Savane arborée, savane herbeuse et forêts galeries le long des rivières. C'est le domaine des grands Parcs Nationaux : le Parc de la Pendjari et le Parc du W (réserves de faune : lions, éléphants, buffles).
- Hydrographie : Le bassin du fleuve Niger avec ses affluents béninois : la Mékrou, l'Alibori et la Sota.
- Habitat : Concessions circulaires en terre battue couvertes de chaume, et les célèbres Tatas Somba (châteaux-forts traditionnels à étage des Otammari).`,
        keyPoints: [
          'Point culminant du Bénin : Le Mont Sokbaro (658 m) dans la chaîne de l\'Atacora.',
          'Deux saisons seulement : 1 saison des pluies et 1 longue saison sèche avec harmattan.',
          'Parcs nationaux : Pendjari (Atacora) et W (Alibori).',
          'Habitat emblématique : Les Tatas Somba fortifiés.',
        ],
        cepTips: 'Pour le CEP : Nord = Climat soudanien à 2 saisons (unimodal) + Mont Sokbaro (658 m).',
      },
      {
        title: '2. Aspects humains et peuplement du Nord',
        content: `La région septentrionale est habitée par plusieurs groupes socioculturels majeurs :
- Les Bariba (Baatombu) : Peuple d'agriculteurs et cavaliers d'élite du Borgou, fondateurs du royaume de Nikki. Fête identitaire : La Gaani.
- Les Peulh (Fulbé) : Pasteurs et éleveurs traditionnels transhumants, spécialistes du gros bétail.
- Les Bétammaribè (Otammari / Somba) : Agriculteurs bâtisseurs des Tatas Somba dans l'Atacora.
- Les Dendi : Commerçants et navigateurs sur les rives du fleuve Niger (Malanville, Karimama).
- Les Berba, Natimba, Yoa et Lokpa dans la Donga et l'Atacora.`,
        keyPoints: [
          'Principaux peuples du Nord : Bariba, Peulh, Bétammaribè, Dendi.',
          'Nikki est la capitale spirituelle et coutumière des Bariba (Sina Boko).',
          'La Gaani est la fête équestre et culturelle annuelle à Nikki.',
        ],
        cepTips: 'La Gaani se déroule à Nikki au Nord-Bénin (Borgou).',
      },
      {
        title: '3. Aspects économiques du Nord (Agriculture, Élevage, Industrie, Commerce)',
        content: `L'économie du Nord Bénin repose sur :
- L'Agriculture : Premier bassin cotonnier du pays (le coton est "l'or blanc" du Bénin). Cultures vivrières : maïs, sorgho, mil, igname, niébé, karité (beurre de karité).
- L'Élevage : Première zone pastorale du Bénin (bovins, ovins, caprins) fournissant la viande, le cuir et le fromage traditionnel (wagashi).
- L'Industrie : Usines d'égrenage de coton (Bembérèkè, Banikoara, Kandi, Parakou), savonnerie et huileries.
- L'Artisanat : Travail du cuir, poterie, forge traditionnelle et fabrication des selles de chevaux.
- Le Commerce : Ville carrefour de Parakou et grand marché frontalier de Malanville (échanges intenses avec le Niger et le Nigéria).`,
        keyPoints: [
          'Banikoara et le Borgou/Alibori forment le cœur de la production cotonnière nationale.',
          'Le Nord est la première région d\'élevage bovin du Bénin.',
          'Malanville est la grande porte commerciale vers le Niger.',
        ],
        cepTips: 'Retenez : Coton = 1ère culture industrielle d\'exportation au Nord Bénin.',
      },
    ],
    flashcards: [
      { question: 'Quel est le point culminant du Bénin et dans quelle région se trouve-t-il ?', answer: 'Le Mont Sokbaro (658 m) dans la région septentrionale (chaîne de l\'Atacora).' },
      { question: 'Quelles sont les 2 saisons du climat soudanien au Nord Bénin ?', answer: 'Une saison des pluies (mai à octobre) et une longue saison sèche (novembre à avril).' },
      { question: 'Quels sont les deux grands parcs nationaux situés au Nord Bénin ?', answer: 'Le Parc de la Pendjari et le Parc du W.' },
      { question: 'Quelle est la principale culture de rente produite dans le Nord ?', answer: 'Le coton (surnommé "l\'or blanc").' },
    ],
  },
  {
    id: 'es_geo_03',
    subject: 'ES',
    subCategory: 'Géographie',
    saNumber: 'SA 3',
    title: 'La Région Centrale et Méridionale du Bénin (Centre et Sud)',
    theme: 'Aspects physiques, humains et économiques du Centre et du Sud',
    overview: 'Étude des Collines, du Zou, des plateaux méridionaux et de la côte : plaine côtière, lagunes, forêt, peuplement, cultures vivrières, port de Cotonou.',
    sections: [
      {
        title: '1. La Région Centrale (Collines et Zou)',
        content: `La région centrale fait la transition entre le Nord et le Sud :
- Aspects physiques : Relief bosselé par des dômes de granite appelés collines (les 41 collines de Dassa, les collines de Savalou), le plateau d'Abomey, et la grande dépression argileuse fertile de la Lama. Rivières : le Zou et l'Okpara.
- Climat : Climat de transition entre le soudanien et le subéquatorial.
- Aspects humains : Mahi, Idatcha, Shabè, Fon, Ifè.
- Aspects économiques : C'est le grand grenier vivrier du Bénin : première zone productrice d'igname (célébrée le 15 août à Savalou), de manioc (production du gari réputé de Savalou), d'arachide, de maïs et de noix de cajou (anacarde). Artisanat royal renommé à Abomey (tentures appliquées, fonderie).`,
        keyPoints: [
          'Dassa-Zoumè et Savalou sont célèbres pour leurs massifs rocheux et collines.',
          'La dépression de la Lama traverse le centre du pays avec des sols argileux très fertiles.',
          'L\'igname et le cajou sont les produits phares de la région centrale.',
        ],
        cepTips: 'Fête de l\'igname le 15 août à Savalou dans le département des Collines.',
      },
      {
        title: '2. La Région Méridionale (Sud : Littoral, Ouémé, Plateau, Atlantique, Mono, Couffo)',
        content: `Le Sud du Bénin borde l'Océan Atlantique :
- Aspects physiques : Une côte basse sablonneuse (cordon littoral), un réseau de lagunes (lac Nokoué, lac Ahémé, lagune de Porto-Novo), le delta marécageux du fleuve Ouémé et la vallée du Mono.
- Climat subéquatorial (béninien) à 4 saisons : Grande saison des pluies (avril-juillet), petite saison sèche (août), petite saison des pluies (septembre-novembre), grande saison sèche (décembre-mars).
- Aspects humains : Très forte concentration démographique (plus de la moitié de la population béninoise). Peuples Fon, Goun, Adja, Toffin, Yoruba, Mina, Xwla. Habitat lacustre sur pilotis unique : Ganvié sur le lac Nokoué.
- Aspects économiques : Pêche maritime et fluviale (acadjas), maraîchage, palmeraies de rente. Cœur économique du pays : Port Autonome de Cotonou (PAC), grand marché international Dantokpa, aéroport international de Cadjèhoun, Zone Industrielle Spéciale de Glo-Djigbé (GDIZ).`,
        keyPoints: [
          'Au Sud : Climat subéquatorial à 4 saisons (2 saisons pluvieuses et 2 saisons sèches).',
          'Ganvié ("la Venise de l\'Afrique") est construite sur pilotis sur le lac Nokoué.',
          'Le Port Autonome de Cotonou et le marché Dantokpa sont les moteurs du commerce.',
        ],
        cepTips: 'Différence essentielle au CEP : Sud = 4 saisons ; Nord = 2 saisons.',
      },
    ],
    flashcards: [
      { question: 'Combien de saisons compte le climat subéquatorial du Sud-Bénin ?', answer: '4 saisons (deux saisons de pluie et deux saisons sèches).' },
      { question: 'Quelle ville du centre est célèbre pour la fête de l\'igname le 15 août ?', answer: 'Savalou (département des Collines).' },
      { question: 'Sur quel lac est construite la cité lacustre de Ganvié ?', answer: 'Le lac Nokoué (commune de So-Ava).' },
      { question: 'Quels sont les deux poumons commerciaux du Sud-Bénin ?', answer: 'Le Port Autonome de Cotonou (PAC) et le marché international Dantokpa.' },
    ],
  },

  // ==========================================
  // ÉDUCATION SOCIALE (ES) - CIVISME (ECJS)
  // ==========================================
  {
    id: 'es_civ_01',
    subject: 'ES',
    subCategory: 'Civisme',
    saNumber: 'SA 1',
    title: 'L\'organisation décentralisée : Commune, Arrondissement, Village et Quartier de ville',
    theme: 'La gouvernance locale et la démocratie de proximité',
    overview: 'Comprendre la structure de l\'administration décentralisée au Bénin : rôle du Maire, du Chef d\'Arrondissement (CA) et du Chef de Village ou de Quartier (CV/CQ).',
    sections: [
      {
        title: '1. L\'instance dirigeante de la commune (Le Conseil communal, le Maire et le SE)',
        content: `La commune est la collectivité territoriale de base décentralisée au Bénin.
Elle est dirigée par :
1. Le Conseil communal : composé de conseillers élus par les citoyens lors des élections communales.
2. Le Maire : élu parmi les conseillers communaux, il est la première autorité politique de la commune, assisté d'Adjoints.
3. Le Secrétaire Exécutif (SE) : depuis la réforme structurelle de la décentralisation, le SE est le responsable administratif et financier, ordonnateur du budget communal, recruté pour assurer une gestion technique rigoureuse.
Attributions de la commune :
- Délivrance des actes d'état civil (naissances, mariages, décès).
- Construction et entretien des écoles primaires publiques et dispensaires.
- Salubrité publique, assainissement, gestion des marchés communaux et pistes rurales.`,
        keyPoints: [
          'Le Bénin compte 77 communes (dont 3 à statut particulier : Cotonou, Porto-Novo, Parakou).',
          'Le Maire est l\'autorité politique de la commune.',
          'Le Secrétaire Exécutif (SE) gère l\'administration et ordonne les dépenses communales.',
        ],
        cepTips: 'Au CEP : Le Maire dirige la commune assisté de ses adjoints et du Secrétaire Exécutif (SE).',
      },
      {
        title: '2. L\'instance dirigeante de l\'arrondissement (Le Chef d\'Arrondissement - CA)',
        content: `La commune est découpée en arrondissements (le Bénin en compte 546 au total).
- L'instance dirigeante de l'arrondissement est le Chef d'Arrondissement (CA), assisté du Conseil d'arrondissement.
- Le CA est un conseiller communal élu désigné pour représenter le Maire dans l'arrondissement.
- Rôle : Transmettre les demandes des citoyens, légaliser certains documents, maintenir l'ordre et coordonner les actions de développement de proximité.`,
        keyPoints: [
          'Le Bénin compte 546 arrondissements.',
          'L\'autorité dirigeante de l\'arrondissement est le Chef d\'Arrondissement (CA).',
        ],
        cepTips: 'CA = Chef d\'Arrondissement, relais entre le Maire et la population.',
      },
      {
        title: '3. L\'instance dirigeante du village ou du quartier de ville (Le CV ou CQ)',
        content: `L'arrondissement est lui-même subdivisé en villages (en zone rurale) ou en quartiers de ville (en zone urbaine).
- L'autorité dirigeante est le Chef de Village (CV) ou le Chef de Quartier de ville (CQ), assisté d'un conseil de village ou de quartier.
- Rôle du CV ou CQ :
  * Régler à l'amiable les petits conflits de voisinage (conciliation).
  * Veiller à la propreté, à la sécurité et à la quiétude des habitants.
  * Faciliter le recensement de la population et sensibiliser aux campagnes de vaccination et de scolarisation.`,
        keyPoints: [
          'Village en campagne = Chef de Village (CV).',
          'Quartier en ville = Chef de Quartier de ville (CQ).',
          'Rôle essentiel : Conciliation, cohésion sociale et sécurité de proximité.',
        ],
        cepTips: 'La plus petite unité administrative territoriale au Bénin est le village ou le quartier de ville.',
      },
    ],
    flashcards: [
      { question: 'Qui dirige la commune au Bénin ?', answer: 'Le Maire, assisté de ses adjoints et du Secrétaire Exécutif (SE).' },
      { question: 'Qui est l\'autorité dirigeante d\'un arrondissement ?', answer: 'Le Chef d\'Arrondissement (CA).' },
      { question: 'Comment appelle-t-on le responsable d\'un quartier en ville ou d\'un village ?', answer: 'Le Chef de Quartier (CQ) en ville, ou Chef de Village (CV) en campagne.' },
      { question: 'Combien d\'arrondissements compte la République du Bénin ?', answer: '546 arrondissements.' },
    ],
  },
  {
    id: 'es_civ_02',
    subject: 'ES',
    subCategory: 'Civisme',
    saNumber: 'SA 2',
    title: 'Les Pouvoirs dans un État démocratique : Exécutif, Législatif et Judiciaire',
    theme: 'La séparation et l\'équilibre des trois pouvoirs républicains',
    overview: 'Étude des 3 pouvoirs constitutionnels au Bénin : Présidence de la République (Exécutif), Assemblée Nationale (Législatif) et Tribunaux (Judiciaire).',
    sections: [
      {
        title: '1. La Présidence de la République ou le Pouvoir Exécutif',
        content: `Le pouvoir exécutif est chargé d'exécuter et d'appliquer les lois votées par l'Assemblée, et de conduire la politique de la Nation.
- Au Bénin, il est incarné par le Président de la République.
- Le Président est le Chef de l'État, Chef du Gouvernement et Chef Suprême des Armées.
- Il est élu au suffrage universel direct pour un mandat de 5 ans renouvelable une seule fois.
- Il nomme les ministres qui forment le Gouvernement, promulgue les lois et veille au respect des traités internationaux.`,
        keyPoints: [
          'Le pouvoir exécutif appartient au Président de la République.',
          'Mandat présidentiel au Bénin : 5 ans (renouvelable une seule fois).',
          'Le Président est le Chef Suprême des Armées.',
        ],
        cepTips: 'Exécutif = Présidence et Gouvernement (applique les lois).',
      },
      {
        title: '2. L\'Assemblée Nationale ou le Pouvoir Législatif',
        content: `Le pouvoir législatif est chargé d'élaborer et de voter les lois, et de contrôler l'action du gouvernement.
- Il appartient à l'Assemblée Nationale siégeant à Porto-Novo (palais des Gouverneurs / nouveau siège de l'Assemblée).
- Les membres sont les députés, élus par le peuple lors des élections législatives pour un mandat de 5 ans.
- L'Assemblée compte actuellement 109 députés (avec un quota obligatoire d'au moins 24 sièges réservés aux femmes pour promouvoir l'égalité).
- Fonctionnement : L'Assemblée tient deux sessions ordinaires par an et d'éventuelles sessions extraordinaires, sous la direction du Président de l'Assemblée Nationale.`,
        keyPoints: [
          'Le pouvoir législatif vote les lois et contrôle le gouvernement.',
          'L\'Assemblée Nationale compte 109 députés élus pour 5 ans.',
          'Elle siège à Porto-Novo, capitale officielle du Bénin.',
        ],
        cepTips: 'Retenez bien : 109 députés à l\'Assemblée Nationale.',
      },
      {
        title: '3. Le Pouvoir Judiciaire',
        content: `Le pouvoir judiciaire est chargé de faire respecter les lois, de punir les infractions et de régler les litiges entre les personnes :
- Il est totalement indépendant du pouvoir exécutif et du pouvoir législatif.
- Il est exercé par les magistrats (juges) dans les Tribunaux de Première Instance, les Cours d'Appel, la Cour de Répression des Infractions Économiques et du Terrorisme (CRIET) et la Cour Suprême.
- La justice est rendue « Au nom du peuple béninois ».`,
        keyPoints: [
          'Le pouvoir judiciaire fait appliquer la loi et protège les droits des citoyens.',
          'La justice est indépendante de la Présidence et de l\'Assemblée.',
        ],
        cepTips: 'Les trois pouvoirs sont : Exécutif (Président), Législatif (Députés), Judiciaire (Juges).',
      },
    ],
    flashcards: [
      { question: 'Quels sont les trois pouvoirs dans un État démocratique ?', answer: 'Le pouvoir exécutif, le pouvoir législatif et le pouvoir judiciaire.' },
      { question: 'Quelle institution incarne le pouvoir législatif au Bénin ?', answer: 'L\'Assemblée Nationale (109 députés).' },
      { question: 'Qui détient le pouvoir exécutif en République du Bénin ?', answer: 'Le Président de la République (Chef de l\'État et du Gouvernement).' },
      { question: 'Où siège l\'Assemblée Nationale du Bénin ?', answer: 'À Porto-Novo.' },
    ],
  },
  {
    id: 'es_civ_03',
    subject: 'ES',
    subCategory: 'Civisme',
    saNumber: 'SA 3',
    title: 'La CENA, les Institutions républicaines et les Contre-pouvoirs',
    theme: 'Les garanties de l\'État de droit et de la démocratie',
    overview: 'Maîtriser la CENA (élections), la Cour Constitutionnelle, la Haute Cour de Justice, la Cour Suprême et la HAAC.',
    sections: [
      {
        title: '1. La CENA : Institution chargée des élections au Bénin',
        content: `La Commission Électorale Nationale Autonome (CENA) est l'organe permanent chargé de préparer, organiser, superviser et dépouiller les scrutins électoraux au Bénin (élections présidentielles, législatives et communales).
- Rôle : Enregistrer les candidatures, imprimer les bulletins de vote, installer les bureaux de vote, centraliser les procès-verbaux et proclamer les résultats provisoires.
- Siège : Cotonou.`,
        keyPoints: [
          'CENA = Commission Électorale Nationale Autonome.',
          'Elle organise matériellement toutes les élections et proclame les résultats provisoires.',
        ],
        cepTips: 'Attention : La CENA donne les résultats provisoires ; la Cour Constitutionnelle proclame les résultats définitifs de la présidentielle.',
      },
      {
        title: '2. La Cour Constitutionnelle et la Cour Suprême',
        content: `- La Cour Constitutionnelle : Plus haute juridiction en matière constitutionnelle. Elle juge de la conformité des lois avec la Constitution, veille au respect des droits de l'homme et des libertés publiques, et proclame les résultats définitifs de l'élection présidentielle et des législatives. Elle est composée de 7 conseillers nommés pour leur compétence.
- La Cour Suprême : Plus haute juridiction de l'État en matières administrative, judiciaire et des comptes. Elle juge les recours en cassation et statue sur le contentieux des élections communales.`,
        keyPoints: [
          'La Cour Constitutionnelle compte 7 conseillers et protège la Constitution.',
          'La Cour Suprême est le juge administratif et judiciaire suprême.',
        ],
        cepTips: 'La Cour Constitutionnelle est la gardienne suprême de la Constitution béninoise.',
      },
      {
        title: '3. La Haute Cour de Justice et la HAAC (Les Contre-pouvoirs)',
        content: `- La Haute Cour de Justice : Composée de députés et de membres de la Cour Constitutionnelle et de la Cour Suprême, elle a la compétence exclusive de juger le Président de la République et les Ministres en cas de haute trahison ou de crimes commis dans l'exercice de leurs fonctions.
- La Haute Autorité de l'Audiovisuel et de la Communication (HAAC) : Institution de contre-pouvoir garantissant la liberté et la protection de la presse, le respect de la déontologie journalistique et l'égal accès de tous les partis aux médias publics (ORTB, radios, télévisions).`,
        keyPoints: [
          'La Haute Cour de Justice juge le Président et les ministres pour haute trahison.',
          'La HAAC veille à la liberté de la presse et régule les médias.',
        ],
        cepTips: 'HAAC = Haute Autorité de l\'Audiovisuel et de la Communication.',
      },
    ],
    flashcards: [
      { question: 'Quelle institution organise les élections au Bénin ?', answer: 'La CENA (Commission Électorale Nationale Autonome).' },
      { question: 'Combien de conseillers siègent à la Cour Constitutionnelle du Bénin ?', answer: '7 conseillers.' },
      { question: 'Quelle juridiction peut juger le Président de la République en cas de haute trahison ?', answer: 'La Haute Cour de Justice.' },
      { question: 'Quel est le rôle de la HAAC ?', answer: 'Garantir la liberté de la presse et réguler les médias d\'information.' },
    ],
  },
  {
    id: 'es_civ_04',
    subject: 'ES',
    subCategory: 'Civisme',
    saNumber: 'SA 4',
    title: 'Droits et Devoirs de l\'Homme, Conventions CDE et CEDEF',
    theme: 'Les droits fondamentaux et la protection des personnes vulnérables',
    overview: 'La Convention des Droits de l\'Enfant (CDE), la CEDEF (femmes), le droit à la vie, aux soins, à l\'instruction et aux libertés fondamentales.',
    sections: [
      {
        title: '1. La Convention relative aux Droits de l\'Enfant (CDE)',
        content: `Adoptée par l'ONU en 1989 et ratifiée par le Bénin, la CDE protège tous les êtres humains de moins de 18 ans :
- Droit à la vie, au nom dès la naissance et à une nationalité.
- Droit à l'éducation : L'école primaire est obligatoire et gratuite au Bénin.
- Droit à la santé : Droit aux soins médicaux, à une alimentation saine et aux diverses vaccinations.
- Droit d'être protégé contre les violences, les châtiments corporels, le travail précoce (vidomègon maltraité) et le mariage forcé des filles.`,
        keyPoints: [
          'Tout enfant a droit à un nom, une famille, une nationalité, à l\'école et aux soins.',
          'Le travail forcé et l\'exploitation des enfants sont strictement interdits par la loi.',
        ],
        cepTips: 'Au CEP : CDE = Convention relative aux Droits de l\'Enfant.',
      },
      {
        title: '2. La CEDEF / CEDAW (Convention pour les droits de la femme)',
        content: `La Convention sur l'élimination de toutes les formes de discrimination à l'égard de la femme (CEDEF) proclame :
- L'égalité complète des droits entre la femme et l'homme.
- Le droit des filles à aller à l'école au même titre que les garçons.
- L'interdiction des mariages précoces ou forcés et des mutilations génitales féminines (excision).
- Le droit des femmes de voter, d'être élues députées, maires ou ministres, et d'exercer n'importe quel métier.`,
        keyPoints: [
          'CEDEF = Convention sur l\'Élimination de toutes les formes de Discrimination à l\'Égard de la Femme.',
          'Garantit l\'égalité des chances et la protection des femmes.',
        ],
        cepTips: 'La scolarisation des filles est une priorité absolue au Bénin.',
      },
      {
        title: '3. Les Droits Fondamentaux reconnus par la Constitution',
        content: `La Constitution béninoise garantit à chaque individu :
- Le droit à la vie et à l'intégrité corporelle (la peine de mort est abolie au Bénin).
- Le droit à la sécurité de sa personne et de ses biens.
- Le droit à l'instruction et à la culture.
- Le droit aux soins médicaux et aux vaccinations.
- La liberté de circulation et de mouvement (aller et venir librement).
- La liberté d'association, d'expression, d'opinion et de manifestation pacifique.
- Le droit à la différence et la liberté de religion (chacun choisit sa foi sans être discriminé).`,
        keyPoints: [
          'Chacun a droit à la vie, à la sécurité, à la liberté et au respect de sa religion.',
          'La liberté s\'arrête là où commence celle d\'autrui.',
        ],
        cepTips: 'Droits et devoirs vont de pair : on ne peut exiger ses droits sans respecter ses devoirs.',
      },
    ],
    flashcards: [
      { question: 'Que signifie le sigle CDE ?', answer: 'Convention relative aux Droits de l\'Enfant.' },
      { question: 'Que signifie le sigle CEDEF ?', answer: 'Convention sur l\'Élimination de toutes les formes de Discrimination à l\'Égard de la Femme.' },
      { question: 'Citez 3 droits fondamentaux de l\'enfant.', answer: 'Le droit à la vie, le droit à l\'éducation (école) et le droit à la santé (vaccins et soins).' },
      { question: 'La peine de mort existe-t-elle encore au Bénin ?', answer: 'Non, elle est totalement abolie par la loi.' },
    ],
  },
  {
    id: 'es_civ_05',
    subject: 'ES',
    subCategory: 'Civisme',
    saNumber: 'SA 5',
    title: 'Les Obligations du citoyen, Symboles nationaux et Esprit de la Nation',
    theme: 'Devoirs civiques, identification nationale et esprit démocratique',
    overview: 'Le recensement, la carte d\'identité/électeur, la vaccination obligatoire, le respect du bien public, le drapeau et le sens de L\'Aube Nouvelle.',
    sections: [
      {
        title: '1. Les Obligations administratives et citoyennes (Recensement, Cartes, École, Vaccin)',
        content: `Être citoyen implique des devoirs stricts envers la collectivité :
- L'obligation de se faire recenser : Déclarer chaque naissance à l'état civil dans les délais légaux (système ANIP au Bénin qui attribue le Numéro Personnel d'Identification - NPI).
- L'obligation de se faire délivrer sa carte d'identité (Certificat d'Identification Personnelle - CIP / Carte Nationale d'Identité biométrique) et sa carte d'électeur à l'âge de 18 ans.
- L'obligation des parents d'inscrire leurs enfants à l'école dès 5-6 ans.
- L'obligation de faire vacciner ses enfants contre les maladies évitables (PEV : tuberculose, polio, tétanos, rougeole...).
- L'obligation de respecter les droits des autres concitoyens.
- Le paiement régulier et loyal des impôts et taxes (sans impôt, l'État ne peut construire d'écoles ni d'hôpitaux).
- L'esprit de responsabilité et l'esprit de sacrifice pour la patrie en cas de danger.`,
        keyPoints: [
          'L\'identification à l\'ANIP et la déclaration des naissances sont obligatoires.',
          'Faire vacciner et scolariser ses enfants sont des obligations légales des parents.',
          'Payer ses impôts est le premier devoir patriotique du citoyen travailleur.',
        ],
        cepTips: 'Au CEP : NPI = Numéro Personnel d\'Identification ; ANIP = Agence Nationale d\'Identification des Personnes.',
      },
      {
        title: '2. L\'Esprit de la Nation, Symboles et Respect du bien public',
        content: `L'esprit de la nation est le sentiment d'appartenir à une même patrie, au-delà de son ethnie, de sa région ou de sa religion :
- Le Drapeau national tricolore : Vert à la hampe (espérance et agriculture), Jaune (richesse et soleil), Rouge (courage et sang des ancêtres).
- L'Hymne national : « L'Aube Nouvelle » composé en 1960 par l'Abbé Gilbert Dagnon. Son sens profond invite tous les enfants du Bénin à se lever unis, bâtisseurs d'une patrie libre, prospère et fraternelle.
- Le respect du bien public : Les écoles, lampadaires, bancs publics, hôpitaux et routes appartiennent à toute la Nation. Les dégrader ou les vandaliser est un acte incivique grave.`,
        keyPoints: [
          'L\'appartenance à la Nation béninoise est supérieure aux divisions ethniques.',
          'Auteur de L\'Aube Nouvelle : Abbé Gilbert Dagnon.',
          'Le bien public doit être préservé par chaque écolier.',
        ],
        cepTips: 'Au garde-à-vous immobile dès que retentit L\'Aube Nouvelle ou que monte le drapeau.',
      },
      {
        title: '3. Les Comportements d\'un vrai démocrate',
        content: `Un démocrate exemplaire pratique :
- La tolérance envers les opinions différentes des siennes.
- L'acceptation pacifique du verdict des urnes après une élection.
- Le respect de la décision de la majorité, tout en protégeant les droits de la minorité.
- Le refus de la violence verbale ou physique pour imposer ses idées.
- La participation active à la vie citoyenne de son école et de sa communauté.`,
        keyPoints: [
          'La démocratie repose sur le dialogue, le vote libre et la tolérance.',
          'Le vrai démocrate ne recourt jamais à la violence.',
        ],
        cepTips: '« La démocratie est le gouvernement du peuple, par le peuple et pour le peuple ».',
      },
    ],
    flashcards: [
      { question: 'Pourquoi est-il obligatoire de déclarer la naissance d\'un enfant ?', answer: 'Pour lui donner une identité officielle (NPI), une nationalité et lui permettre d\'aller à l\'école.' },
      { question: 'Quelle est la signification de la bande rouge sur le drapeau du Bénin ?', answer: 'Le courage des ancêtres et le sang versé pour la défense de la liberté.' },
      { question: 'Quelles sont les obligations sanitaires des parents envers leurs enfants ?', answer: 'Leur faire administrer toutes les vaccinations obligatoires du calendrier vaccinal.' },
      { question: 'Quelle attitude doit adopter un démocrate après des élections ?', answer: 'Accepter loyalement le résultat proclamé par les institutions compétentes.' },
    ],
  },

  // ==========================================
  // ÉDUCATION SOCIALE (ES) - CODE DE LA ROUTE
  // ==========================================
  {
    id: 'es_route_01',
    subject: 'ES',
    subCategory: 'Code de la route',
    saNumber: 'SA 1',
    title: 'Code de la route : Règles de conduite, Signalisation et Véhicules prioritaires',
    theme: 'La sécurité routière et la circulation urbaine au Bénin',
    overview: 'Maîtriser le sens de circulation à droite, le dépassement à gauche, la priorité à droite, les feux tricolores, les panneaux et les véhicules prioritaires.',
    sections: [
      {
        title: '1. Règles générales de circulation et de conduite',
        content: `En République du Bénin, la circulation des véhicules s'effectue obligatoirement à DROITE de la chaussée.
- Règle de dépassement : Le dépassement d'un véhicule qui roule devant vous se fait TOUJOURS par la GAUCHE, après s'être assuré que la voie est libre, en actionnant le clignotant gauche et en avertissant (klaxon le jour, appel de phares la nuit).
- Règle de priorité à droite : À un carrefour sans feux tricolores, sans agent et sans panneau de priorité, tout conducteur doit obligatoirement céder le passage au véhicule venant de sa DROITE.`,
        keyPoints: [
          'Au Bénin, on roule à droite et on dépasse par la gauche.',
          'Priorité à droite aux intersections non signalisées.',
          'Toujours allumer son clignotant avant de tourner ou de dépasser.',
        ],
        cepTips: 'Question piège du CEP : Par où s\'effectue le dépassement ? Toujours par la GAUCHE !',
      },
      {
        title: '2. Les Signaux routiers les plus courants et l\'Agent de circulation',
        content: `La signalisation routière comprend :
1. Les Feux tricolores :
   - Rouge : Arrêt absolu obligatoire avant la ligne d'arrêt ou le passage piétons.
   - Orange (jaune) : Ralentissement et arrêt obligatoire, sauf si le véhicule est trop près pour s'arrêter en toute sécurité.
   - Vert : Autorisation de passer avec prudence.
2. Les Panneaux de signalisation :
   - Sens interdit : Panneau rond rouge avec barre blanche horizontale (interdiction formelle d'entrer).
   - Intersection / Carrefour : Panneau triangulaire annonçant un danger.
   - Passage à niveau : Annonce la traversée d'une voie ferrée (avec ou sans barrière).
   - Passage piéton : Bandes blanches zébrées peintes sur la chaussée où le piéton a la priorité absolue.
3. L'Agent de circulation (Policier républicain) :
   - Ses indications et gestes priment sur tous les feux tricolores et panneaux !
   - S'il vous fait face ou vous tourne le dos bras tendus : Arrêt obligatoire (équivalent du feu rouge).
   - S'il est de profil bras ballants : Vous pouvez passer (équivalent du feu vert).`,
        keyPoints: [
          'Feu rouge = Arrêt absolu ; Feu orange = Ralentir et s\'arrêter ; Feu vert = Passer.',
          'Sens interdit = Disque rouge avec barre blanche horizontale.',
          'Les ordres de l\'agent de police régulant la circulation sont prioritaires sur les feux et panneaux !',
        ],
        cepTips: 'Quand un policier régule la circulation au carrefour, on oublie les feux et on obéit à l\'agent.',
      },
      {
        title: '3. Les Véhicules prioritaires',
        content: `Certains véhicules d'urgence ont la priorité absolue sur tous les autres usagers de la route lorsqu'ils utilisent leurs avertisseurs spéciaux :
- Les ambulances transportant des malades ou blessés graves.
- Les camions de sapeurs-pompiers en route pour un incendie ou un sauvetage.
- Les véhicules d'escorte de la police républicaine ou de la gendarmerie.
Dès qu'on entend leur sirène (deux tons) ou qu'on aperçoit leurs gyrophares bleus/rouges :
- Tout usager (conducteur de voiture, motocycliste, cycliste, piéton) doit serrer immédiatement à droite, ralentir et s'arrêter si nécessaire pour leur laisser la voie totalement libre.`,
        keyPoints: [
          'Véhicules prioritaires : Ambulance, Pompiers, Police en intervention d\'urgence.',
          'Signalement : Gyrophare allumé et sirène sonore activée.',
          'Obligation : Céder immédiatement le passage en serrant à droite.',
        ],
        cepTips: 'Ne jamais bloquer une ambulance ou un camion de pompiers : chaque seconde sauve des vies.',
      },
    ],
    flashcards: [
      { question: 'De quel côté s\'effectue obligatoirement le dépassement d\'un véhicule ?', answer: 'Par la gauche.' },
      { question: 'Que signifie un feu orange fixe ?', answer: 'Ralentir et s\'arrêter avant le carrefour.' },
      { question: 'Entre un feu tricolore vert et un policier qui lève la main pour vous arrêter, à qui devez-vous obéir ?', answer: 'À l\'agent de police (ses ordres priment sur les feux).' },
      { question: 'Que devez-vous faire à l\'approche d\'une ambulance avec sirène et gyrophares ?', answer: 'Serrer immédiatement à droite et s\'arrêter pour lui céder le passage.' },
    ],
  },
  {
    id: 'es_route_02',
    subject: 'ES',
    subCategory: 'Code de la route',
    saNumber: 'SA 2',
    title: 'Sécurité routière : Piétons, Vélomoteur, Port du casque et Pannes',
    theme: 'La protection de la vie sur les routes et pistes du Bénin',
    overview: 'Comportement du piéton marchant face au danger, équipement du vélomoteur (port du casque obligatoire), circulation de nuit et triangle de panne.',
    sections: [
      {
        title: '1. Les Règles de sécurité pour le Piéton',
        content: `Le piéton est l'usager le plus vulnérable de la route :
- En ville (agglomération) : Le piéton doit toujours marcher sur le trottoir ou sur l'accotement réservé.
- Traversée de la chaussée : Toujours traverser sur les passages pour piétons (bandes zébrées). Regarder d'abord à gauche, puis à droite, puis encore à gauche avant de s'engager. Ne jamais courir sans regarder !
- Hors agglomération (en rase campagne sans trottoir) : RÈGLE CAPITALE : Le piéton doit MARCHER À GAUCHE de la route face aux véhicules qui viennent vers lui ! Cela lui permet de voir arriver le danger en face et d'esquiver en cas de besoin.`,
        keyPoints: [
          'En agglomération : Marcher sur les trottoirs.',
          'Hors agglomération sans trottoir : Marcher OBLIGATOIREMENT à GAUCHE face aux véhicules en approche.',
          'Traverser sur les passages piétons après vérification gauche-droite-gauche.',
        ],
        cepTips: 'Question classique au CEP : De quel côté marche le piéton hors agglomération ? À GAUCHE face au danger !',
      },
      {
        title: '2. L\'Équipement du Vélomoteur et le Port obligatoire du Casque',
        content: `Pour circuler en toute légalité et sécurité sur un deux-roues motorisé au Bénin :
- Le port du casque de protection homologué et solidement attaché sous le menton est STRICTEMENT OBLIGATOIRE pour le conducteur ET pour le passager.
- Équipements techniques obligatoires du vélomoteur :
  * Deux freins efficaces (un avant et un arrière).
  * Un phare avant éclairant blanc ou jaune.
  * Un feu rouge arrière avec catadioptre rouge réfléchissant.
  * Un rétroviseur à gauche pour surveiller les dépassements.
  * Un avertisseur sonore (klaxon) audible à au moins 50 mètres.`,
        keyPoints: [
          'Le port du casque homologué et attaché est obligatoire pour le pilote et son passager.',
          'Un vélomoteur doit obligatoirement avoir freins, phare avant, feu rouge arrière et rétroviseur.',
          'Le casque protège la boîte crânienne et évite les traumatismes crâniens mortels.',
        ],
        cepTips: 'Le passager d\'une moto doit porter un casque tout comme le conducteur.',
      },
      {
        title: '3. Précautions de nuit et en cas de panne sur la route',
        content: `1. Circulation la nuit :
- Vérifier le fonctionnement de tous les feux d'éclairage.
- Les piétons et cyclistes doivent porter des vêtements clairs ou munis de bandes réfléchissantes pour être vus de loin.
2. En cas de panne d'un véhicule sur la chaussée :
- Allumer immédiatement les feux de détresse (warning).
- Revêtir un gilet de sécurité fluorescent rétroréfléchissant.
- Placer obligatoirement le triangle de pré-signalisation sur la chaussée à au moins 30 mètres en amont du véhicule en panne (et à 100 m hors agglomération) pour prévenir les usagers qui arrivent.`,
        keyPoints: [
          'En panne : Triangle de pré-signalisation placé à au moins 30 mètres à l\'arrière du véhicule.',
          'Allumer les feux de détresse et porter un gilet de sécurité fluorescent.',
          'De nuit : Feux en bon état et vêtements clairs pour être visible.',
        ],
        cepTips: 'Distance minimale du triangle de panne : 30 mètres en ville.',
      },
    ],
    flashcards: [
      { question: 'De quel côté de la route un piéton doit-il marcher hors agglomération s\'il n\'y a pas de trottoir ?', answer: 'À gauche, face aux véhicules qui viennent en sens inverse (face au danger).' },
      { question: 'Qui doit porter le casque sur un vélomoteur au Bénin ?', answer: 'Le conducteur et le passager transporté.' },
      { question: 'À quelle distance minimale doit-on placer le triangle de pré-signalisation en cas de panne ?', answer: 'À au moins 30 mètres en arrière du véhicule en panne.' },
      { question: 'Que doit faire un piéton avant de traverser la route ?', answer: 'S\'arrêter au bord du passage piétons, regarder à gauche, puis à droite, puis encore à gauche.' },
    ],
  },

  // ==========================================
  // ÉDUCATION SOCIALE (ES) - MORALE (ECJS)
  // ==========================================
  {
    id: 'es_mor_01',
    subject: 'ES',
    subCategory: 'Morale',
    saNumber: 'SA 1',
    title: 'La Morale individuelle et sociale, la Politesse et l\'Entraide',
    theme: 'La dignité personnelle et l\'harmonie dans les relations humaines',
    overview: 'Morale individuelle (conscience, dignité), morale sociale (vie de groupe), politesse, respect des parents/grands-parents et entraide.',
    sections: [
      {
        title: '1. Quelques aspects de la morale individuelle et sociale',
        content: `- La morale individuelle : Concerne les devoirs de l'homme envers lui-même. Elle comprend le respect de sa propre personne, la dignité, la propreté corporelle et vestimentaire, l'estime de soi et l'écoute de sa conscience morale (la voix intérieure qui nous avertit du bien et du mal).
- La morale sociale : Concerne les devoirs envers la communauté, les voisins et la société. Elle exige le respect des règles collectives, l'esprit civique, la justice et la bienveillance envers autrui.`,
        keyPoints: [
          'La morale individuelle forge le caractère et la dignité personnelle.',
          'La morale sociale assure la concorde et la paix entre les membres de la société.',
          'La conscience morale est le juge intérieur de nos actions.',
        ],
        cepTips: 'La morale nous enseigne à faire le bien et à fuir le mal par conviction.',
      },
      {
        title: '2. Les Marques de politesse et le respect des aînés',
        content: `La politesse est la règle d'or de la vie en société dans la tradition béninoise :
- Saluer courtoisement le matin et en arrivant dans un lieu (« Bonjour », « Bonsoir »).
- Utiliser les mots magiques : « S'il vous plaît », « Merci », « Pardon ».
- Vouvoyer les adultes et les aînés, leur céder la place assise dans les transports ou en réunion.
- Respecter profondément ses parents et ses grands-parents : les écouter docilement, les aider dans les tâches ménagères et prendre soin d'eux avec affection lorsqu'ils vieillissent.`,
        keyPoints: [
          'La politesse adoucit les rapports humains et attire l\'estime de tous.',
          'Le respect des parents et des grands-parents est un devoir filial sacré.',
        ],
        cepTips: '« La politesse est la parure la plus précieuse d\'un enfant bien élevé ».',
      },
      {
        title: '3. L\'Entraide entre camarades, amis et frères et sœurs',
        content: `L'entraide est le soutien spontané et fraternel que l'on apporte à son prochain :
- À l'école : Aider un camarade qui a des difficultés de compréhension sans tricher, lui prêter un stylo s'il l'a oublié, consoler un camarade triste.
- En famille : Partager les corvées entre frères et sœurs, soutenir les plus petits, éviter les disputes égoïstes.
- Dans le quartier : Participer à la solidarité communautaire (Donkpé) et secourir une personne âgée qui porte un lourd panier.`,
        keyPoints: [
          'L\'entraide renforce les liens d\'amitié et de fraternité.',
          'Une joie partagée est doublée, une peine partagée est diminuée de moitié.',
        ],
        cepTips: '« Un seul doigt ne peut pas ramasser la farine » (Proverbe béninois).',
      },
    ],
    flashcards: [
      { question: 'Qu\'est-ce que la conscience morale ?', answer: 'C\'est la voix intérieure qui nous fait distinguer le bien du mal et guide nos actions.' },
      { question: 'Citez 3 marques élémentaires de politesse.', answer: 'Saluer avec respect, dire "merci" et demander "pardon" en cas d\'erreur.' },
      { question: 'Quelle est la différence entre morale individuelle et morale sociale ?', answer: 'La morale individuelle concerne les devoirs envers soi-même (dignité), la morale sociale concerne les devoirs envers les autres.' },
    ],
  },
  {
    id: 'es_mor_02',
    subject: 'ES',
    subCategory: 'Morale',
    saNumber: 'SA 2',
    title: 'Sincérité, Travail, Conscience professionnelle et Maîtrise de soi',
    theme: 'Les vertus cardinales pour réussir sa vie avec honneur',
    overview: 'La sincérité, le respect de la parole donnée, le travail comme nécessité sociale, la conscience professionnelle, la maîtrise de soi contre la médisance.',
    sections: [
      {
        title: '1. La Sincérité et le Respect de la parole donnée',
        content: `La sincérité est la conformité entre ce que l'on pense, ce que l'on dit et ce que l'on fait. Elle bannit le mensonge, l'hypocrisie et la ruse.
- Le respect de la parole donnée : Dans la sagesse ancestrale de nos ancêtres au Bénin, la parole donnée vaut tous les contrats écrits. Manquer à sa promesse déshonore l'homme.
- Un élève sincère reconnaît ses fautes sans chercher de faux prétextes et dit toujours la vérité.`,
        keyPoints: [
          'La sincérité engendre la confiance mutuelle.',
          '« La parole d\'un homme d\'honneur est sacrée ».',
        ],
        cepTips: 'La vérité triomphe toujours du mensonge.',
      },
      {
        title: '2. Le Travail : Une nécessité sociale et la Conscience professionnelle',
        content: `Le travail est le moyen par lequel l'homme transforme la nature, assure sa subsistance et contribue au développement de sa patrie :
- Pourquoi le travail est une nécessité : L'oisiveté et la paresse conduisent à la misère, à la dépendance et au vice.
- La conscience professionnelle : C'est le dévouement et l'amour du travail bien fait. L'enseignant qui prépare soigneusement ses cours, le médecin qui soigne avec dévouement, le maçon qui bâtit solidement et l'écolier qui étudie chaque soir font preuve de conscience professionnelle.`,
        keyPoints: [
          'Le travail éloigne de nous le besoin, l\'ennui et le vice.',
          'La conscience professionnelle exige d\'accomplir sa tâche avec rigueur et probité.',
        ],
        cepTips: 'La devise du Bénin se termine par le mot « TRAVAIL ».',
      },
      {
        title: '3. La Maîtrise de soi face à la Médisance et à la Calomnie',
        content: `- La maîtrise de soi : C'est la capacité de dominer ses pulsions, sa colère, son envie et ses passions pour rester lucide et calme.
- La médisance : Consiste à répandre les défauts ou fautes réelles d'autrui dans le but de lui nuire.
- La calomnie : Consiste à inventer des mensonges infâmes pour détruire la réputation d'une personne innocente. Elle est un péché moral très grave qui brise les familles et les amitiés.`,
        keyPoints: [
          'La colère est mauvaise conseillère : il faut apprendre à se maîtriser.',
          'Médisance = révéler les défauts d\'autrui ; Calomnie = inventer des faussetés.',
        ],
        cepTips: '« Avant de parler, tourne sept fois ta langue dans ta bouche ».',
      },
    ],
    flashcards: [
      { question: 'Pourquoi le travail est-il considéré comme une nécessité sociale ?', answer: 'Parce qu\'il permet à l\'homme de subvenir à ses besoins, d\'être utile à la société et de fuir la misère.' },
      { question: 'Qu\'est-ce que la conscience professionnelle ?', answer: 'Le dévouement, l\'honnêteté et le soin méticuleux apportés à l\'exercice de son métier ou de ses devoirs scolaires.' },
      { question: 'Quelle est la différence entre la médisance et la calomnie ?', answer: 'La médisance colporte des vérités blessantes sur autrui ; la calomnie invente des mensonges pour le salir.' },
    ],
  },
  {
    id: 'es_mor_03',
    subject: 'ES',
    subCategory: 'Morale',
    saNumber: 'SA 3',
    title: 'Lutte contre les Fléaux sociaux, Protection de la nature et Culture de la Paix',
    theme: 'Prévention des déviances, écologie morale et non-violence',
    overview: 'L\'alcoolisme, le tabagisme, la toxicomanie, le vol, la corruption, la délinquance juvénile, la préservation des sites naturels et la résolution pacifique des conflits.',
    sections: [
      {
        title: '1. Les Fléaux sociaux : Alcoolisme, Tabagisme, Toxicomanie et Délinquance',
        content: `Ces fléaux détruisent la jeunesse et la société :
- L'alcoolisme : Consommation excessive d'alcool (sodabi, bière...) qui détruit le foie (cirrhose), anéantit la raison et engendre des violences familiales.
- Le tabagisme : Fumer la cigarette encrasse les poumons et provoque le cancer et les maladies cardiaques.
- La toxicomanie : Consommation de drogues (chanvre indien, tramadol...) qui détruit le cerveau, rend fou ou criminel.
- Le vol et la corruption : Le vol s'approprie le bien d'autrui ; la corruption détourne l'argent public des hôpitaux et écoles pour enrichir illicitement des individus malhonnêtes.
- La délinquance juvénile : Désobéissance aux lois commise par des mineurs en rupture familiale.`,
        keyPoints: [
          'L\'alcool, le tabac et la drogue détruisent irréversiblement la santé et l\'intelligence.',
          'La corruption est un frein majeur au développement du Bénin.',
          'La prison et le déshonneur sanctionnent le vol et la criminalité.',
        ],
        cepTips: 'Dites NON à la première tentation de la cigarette, de l\'alcool et de la drogue.',
      },
      {
        title: '2. Le Respect et la Protection des sites et beautés naturelles',
        content: `Le Bénin regorge de merveilles naturelles (les cascades de Kota à Natitingou, la chute de Tanougou, les collines de Dassa, les berges du lac Ahémé, les forêts sacrées).
- Chaque écolier et citoyen a le devoir moral de :
  * Ne pas jeter de déchets plastiques ou de bouteilles dans la nature.
  * Ne pas mutiler les troncs d'arbres ni cueillir abusivement les fleurs protégées.
  * Lutter contre les feux de brousse sauvages qui ravagent les forêts et tuent les animaux.
  * Planter des arbres pour léguer un environnement vert et verdoyant aux générations futures.`,
        keyPoints: [
          'La nature est un patrimoine commun à protéger.',
          'Les feux de brousse détruisent les sols et la faune.',
          'Reboiser et garder son milieu propre sont des devoirs écologiques essentiels.',
        ],
        cepTips: 'Protéger la nature, c\'est protéger notre propre oxygène et notre eau.',
      },
      {
        title: '3. La Culture de la Paix, la Non-violence et la Résolution pacifique des conflits',
        content: `La paix est le bien le plus précieux d'une nation :
- La non-violence : Refus d'utiliser la force brute, les armes ou les coups pour régler un désaccord.
- Comportements recommandés pour résoudre pacifiquement un conflit :
  1. Garder son calme et respirer profondément pour faire baisser la colère.
  2. Écouter attentivement la version de l'autre sans l'interrompre.
  3. Exprimer son point de vue calmement avec des mots polis et respectueux.
  4. Chercher un terrain d'entente équitable (compromis).
  5. En cas de blocage, faire appel à un médiateur neutre et sage (le maître, le directeur, le chef de village ou un parent).`,
        keyPoints: [
          'La violence n\'a jamais rien résolu : elle engendre toujours plus de haine.',
          'Le dialogue et la conciliation sont les armes des esprits sages et courageux.',
        ],
        cepTips: '« Heureux les artisans de paix, car ils préparent un avenir rayonnant ».',
      },
    ],
    flashcards: [
      { question: 'Quels sont les dangers de l\'alcoolisme et du tabagisme pour la santé ?', answer: 'La destruction du foie (cirrhose), le cancer des poumons et la déchéance mentale et sociale.' },
      { question: 'Pourquoi la corruption est-elle un crime moral grave ?', answer: 'Parce qu\'elle vole l\'argent destiné à soigner les malades et construire les écoles de la Nation.' },
      { question: 'Quelles sont les 3 étapes clés pour résoudre pacifiquement une dispute entre camarades ?', answer: 'Garder son calme, dialoguer par l\'écoute mutuelle et recourir à la médiation du maître.' },
    ],
  },
];
