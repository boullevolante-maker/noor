# Noor — Apprendre le Coran

Application web pour apprendre l'alphabet arabe, lire et mémoriser le Coran,
avec la récitation de **Mishary Rashid Al-Afasy**.

- Parcours en cinq étapes, de la première lettre aux sourates : on reprend là où on s'était arrêté
- Alphabet pas à pas : 7 petits groupes de lettres, avec des exercices ; les 28 lettres restent consultables librement
- Voyelles et signes pas à pas : 4 petits groupes (voyelles courtes, voyelles longues, soukoun et chadda, tanwîn), avec des exercices ; puis des mots à lire
- Les 114 sourates : texte arabe, phonétique, traduction française
- Chaque mot en trois temps : écouter, comprendre (sens dans le verset, syllabes, lettres, règles), puis lire sans aide
- Lire un verset sans aide : après les mots des leçons, un verset en arabe seul ; l'élève touche les mots qui le bloquent, puis vérifie avec la récitation et la phonétique. Trois paliers : versets courts, plus longs, puis plusieurs de suite. C'est l'élève qui juge
- Vocabulaire du Coran : le sens des mots, cinq par cinq, en commençant par tes sourates ; d'abord des fiches, puis des questions dans les deux sens ; les mots appris reviennent dans la révision du jour, et dès que dix sont en retard, Noor propose de les revoir avant d'en apprendre d'autres
- Mots difficiles : un mot marqué « Pas encore » revient le lendemain, puis de moins en moins souvent, et sort de la liste après un mois sans faute ; un mot déclaré lu est vérifié une fois, un autre jour
- Boucles de mémorisation, mode « récite après lui », tajwîd en couleurs
- Découper un verset en 2, 3 ou 4 parties : là où le récitateur s'arrête, en évitant de séparer deux mots qui vont ensemble
- Conseil du jour : quand deux lettres ou deux signes sont confondus plusieurs fois, même à l'intérieur d'un mot, l'accueil propose de les comparer ; sinon, le parcours continue
- Comparer deux lettres : côte à côte, puis six questions ; les sons proches se travaillent à l'oreille
- Réciter de mémoire : une sourate n'est marquée mémorisée qu'après avoir été récitée versets cachés, un par un ; c'est l'élève qui juge, Noor n'écoute pas. Les versets où il hésite reviennent dans la révision du jour. Une longue sourate se récite passage par passage
- Révision du jour : jusqu'à six questions sur ce qui est déjà appris (ce qui est raté revient le lendemain, ce qui est su s'espace), puis une sourate mémorisée à réciter ; une longue sourate se révise passage par passage
- Quiz sur les lettres, la lecture et le Coran : choisir, composer un mot, remettre des versets dans l'ordre ; pour lire un mot, les réponses ont les mêmes consonnes et d'autres signes ; chaque erreur est expliquée et se revoit, et la fin propose une seule chose à faire ensuite
- Série de jours, sauvegarde de la progression
- Mode simple pour les personnes âgées
- Installable sur téléphone (« Ajouter à l'écran d'accueil »), hors ligne

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'application (écrans, styles, logique) |
| `data/quran.js` | Texte, phonétique, traduction et minutage des sourates |
| `data/mots.js` | Minutage réel de chaque mot dans la récitation |
| `data/sens.txt` | Sens de chaque mot en français, chargé au premier besoin |
| `letters/` | Prononciation des 28 lettres |
| `sw.js`, `manifest.webmanifest`, `icon*` | Installation, ouverture immédiate et fonctionnement hors ligne |
| `outils/empreintes.py` | À lancer avant de publier (voir ci-dessous) |
| `syllabes/` | Voix des syllabes, des signes et des mots d'exemple : deux fichiers son, avec leur licence (CC BY-SA 4.0) |
| `fonts/` | Polices Amiri et Inter (licence SIL OFL 1.1), gardées dans l'app pour le mode avion |

## Publier une modification

```
python3 outils/empreintes.py
```

L'app s'ouvre avec la copie gardée sur le téléphone, sans attendre le réseau. Cette commande met à jour dans `sw.js`
l'empreinte de chaque fichier : c'est ce qui prévient les téléphones qu'une nouvelle version existe. Ils ne téléchargent
que les fichiers modifiés, puis remplacent tout d'un coup. Si on l'oublie, la nouvelle version arrive quand même, mais
une ouverture plus tard.

Un appui long sur le « ن », en haut de l'accueil, affiche la durée des dernières ouvertures sur ce téléphone.

## Sources

- Texte arabe : Tanzil (lecture de Hafs)
- Traduction française : Rachid Maach (QuranEnc)
- Sens des mots : traduction mot à mot du Dr Usama Nonnenmacher (github.com/DrUsamaN/CoranMot), qu'il autorise dans tout projet islamique, sans la modifier et en citant la source
- Phonétique : equran.id, relue lettre par lettre d'après le texte arabe (335 versets corrigés), puis passée en écriture française (ch, dj, dh, th, gh, ou)
- Couleurs du tajwîd : règles de Noor, comparées lettre par lettre à quran-ws/quran-tajweed
- Récitation : Mishary Rashid Al-Afasy — versets via everyayah.com,
  sourates complètes via quranicaudio.com (minutage quran.com)
- Minutage des mots : quran-align, Colin Fair (github.com/cpfair/quran-align, CC BY 4.0), adapté
- Passages des longues sourates : leurs divisions traditionnelles (rukûʿ), liste de Tanzil
- Sons des lettres : projet libre KLettres (KDE, GPL), silences retirés et volume égalisé
- Voix des syllabes et des mots d'exemple : Mufti Mohammed Ghiyas Mohiuddin, *Al Qaida Al Nooraniya* (Qamar Apps, CC BY-SA 4.0), extraits découpés et volume égalisé (`syllabes/LICENCE.md`)

Les traductions sont des approximations du sens, pas le Coran lui-même.
