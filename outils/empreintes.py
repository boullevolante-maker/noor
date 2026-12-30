#!/usr/bin/env python3
"""À lancer après toute modification du site, avant de publier : python3 outils/empreintes.py

Écrit dans sw.js l'empreinte de chaque fichier de l'app. C'est elle qui dit aux téléphones qu'une nouvelle version existe,
et quels fichiers télécharger. Avec --verifie, ne change rien et signale seulement si c'est à refaire."""
import glob
import hashlib
import json
import os
import re
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOTIFS = ['index.html', 'data/*.js', 'fonts/*.woff*', 'letters/*.mp3', 'syllabes/*.mp3', 'manifest.webmanifest', 'icon*']


def empreinte(octets):
    return hashlib.sha256(octets).hexdigest()[:16]


def main():
    os.chdir(RACINE)
    fichiers = {f: empreinte(open(f, 'rb').read()) for m in MOTIFS for f in sorted(glob.glob(m))}
    liste = json.dumps(fichiers, indent=2)
    version = empreinte(liste.encode())[:8]
    avant = open('sw.js', encoding='utf-8').read()
    apres, n = re.subn(r"(?s)(/\* empreintes \*/\n).*?(/\* fin des empreintes \*/)",
                       lambda m: f"{m[1]}const VERSION = '{version}';\nconst FICHIERS = {liste};\n{m[2]}", avant)
    if n != 1:
        sys.exit('sw.js : repères des empreintes introuvables')
    if apres == avant:
        print(f'à jour : version {version}, {len(fichiers)} fichiers')
    elif '--verifie' in sys.argv:
        sys.exit('empreintes à refaire : python3 outils/empreintes.py')
    else:
        open('sw.js', 'w', encoding='utf-8').write(apres)
        print(f'version {version}, {len(fichiers)} fichiers')


main()
