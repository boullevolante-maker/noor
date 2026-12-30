# Noor — Apprendre le Coran

Application web pour apprendre l'alphabet arabe, lire et mémoriser le Coran,
avec la récitation de **Mishary Rashid Al-Afasy**.

- Parcours en cinq étapes, de la première lettre aux sourates : on reprend là où on s'était arrêté
- Alphabet pas à pas : 7 petits groupes de lettres, avec des exercices ; les 28 lettres restent consultables librement
- Voyelles et signes pas à pas : 4 petits groupes (voyelles courtes, voyelles longues, soukoun et chadda, tanwîn), avec des exercices ; puis des mots à lire
- Les 114 sourates : texte arabe, phonétique, traduction française
- Chaque mot en trois temps : écouter, comprendre (syllabes, lettres, règles), puis lire sans aide
- Boucles de mémorisation, mode « récite après lui », tajwîd en couleurs
- Révision du jour : une sourate mémorisée à réciter, au bon moment
- Quiz sur les lettres, la lecture et le Coran : choisir, composer un mot, remettre des versets dans l'ordre ; chaque erreur est expliquée et se revoit
- Série de jours, sauvegarde de la progression
- Mode simple pour les personnes âgées
- Installable sur téléphone (« Ajouter à l'écran d'accueil »), hors ligne

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'application (écrans, styles, logique) |
| `data/quran.js` | Texte, phonétique, traduction et minutage des sourates |
| `data/mots.js` | Minutage réel de chaque mot dans la récitation |
| `letters/` | Prononciation des 28 lettres |
| `sw.js`, `manifest.webmanifest`, `icon*` | Installation et fonctionnement hors ligne |
| `fonts/` | Polices Amiri et Inter (licence SIL OFL 1.1), gardées dans l'app pour le mode avion |

## Sources

- Texte arabe : Tanzil (lecture de Hafs)
- Traduction française : Rachid Maach (QuranEnc)
- Phonétique : equran.id, relue lettre par lettre d'après le texte arabe (335 versets corrigés), puis passée en écriture française (ch, dj, dh, th, gh, ou)
- Couleurs du tajwîd : règles de Noor, comparées lettre par lettre à quran-ws/quran-tajweed
- Récitation : Mishary Rashid Al-Afasy — versets via everyayah.com,
  sourates complètes via quranicaudio.com (minutage quran.com)
- Minutage des mots : quran-align, Colin Fair (github.com/cpfair/quran-align, CC BY 4.0), adapté
- Sons des lettres : projet libre KLettres (KDE, GPL), silences retirés et volume égalisé

Les traductions sont des approximations du sens, pas le Coran lui-même.
