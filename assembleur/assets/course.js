/* Registre du cours. Pour ajouter une séance : modifier uniquement ce fichier, puis republier.
   Les chemins sont relatifs au dossier assembleur/.
   - diaporama : page du diaporama de la séance
   - tp        : sujet de TP interactif (réponses enregistrées dans le navigateur, export JSON)
   - fichiers  : fichiers de départ à télécharger
   - depot     : lien Google Classroom où déposer le travail
   - statut    : "disponible" | "bientot" */
window.COURSE = {
  titre: "TP assembleur · Microprocesseur",
  module: "Programmation en assembleur MC68000 avec le simulateur EASy68K",
  ecole: "ENSIAS · Université Mohammed V de Rabat",
  annee: "2026–2027",
  enseignant: "Prof. Yassine Ben-Aboud",
  classroom: "https://classroom.google.com/c/OTAzOTA4NTAxNzE1?cjc=42fv4z4n",
  seances: [
    {
      n: 1, titre: "Prise en main d’EASy68K", duree: "2 h · diaporama d’introduction, puis TP 1", statut: "disponible",
      resume: "Registres et drapeaux, écrire, assembler et exécuter pas à pas un programme, premières additions, addition en mémoire.",
      diaporama: "s1/seance1.html", tp: "s1/tp.html",
      fichiers: [
        { nom: "EASy68K.zip", type: "simulateur (Windows, sans installation)", chemin: "outils/EASy68K.zip" },
        { nom: "TP1_00.X68", type: "premier programme", chemin: "s1/code/TP1_00.X68" },
        { nom: "TP1_II2.X68", type: "addition en mémoire", chemin: "s1/code/TP1_II2.X68" }
      ],
      depot: "https://classroom.google.com/c/OTAzOTA4NTAxNzE1?cjc=42fv4z4n"
    },
    {
      n: 2, titre: "Mémoire et addition sur 64 bits", duree: "2 h · diaporama, puis TP 2", statut: "disponible",
      resume: "Retenue et ADDX, adresses, adressage absolu et indirect, addition sur 64 bits, boucles (TP 1 partie II.3 et TP 2).",
      diaporama: "s2/seance2.html", tp: "s2/tp.html",
      fichiers: [
        { nom: "TP1_II3.X68", type: "addition 64 bits, à corriger", chemin: "s2/code/TP1_II3.X68" },
        { nom: "TP2.X68", type: "addition 64 bits par registres d’adresses", chemin: "s2/code/TP2.X68" }
      ],
      depot: "https://classroom.google.com/c/OTAzOTA4NTAxNzE1?cjc=42fv4z4n"
    },
    {
      n: 3, titre: "Pile et sous-programmes", duree: "2 h · diaporama, puis TP 3", statut: "disponible",
      resume: "JSR, RTS, pile, adressage relatif au PC (TP 3).",
      diaporama: "s3/seance3.html",
      fichiers: [ { nom: "S3_PILE.X68", type: "pile et sous-programme", chemin: "s3/code/S3_PILE.X68" } ],
      depot: "https://classroom.google.com/c/OTAzOTA4NTAxNzE1?cjc=42fv4z4n"
    }
  ]
};
