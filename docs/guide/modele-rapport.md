# Modèle de rapport LaTeX (UPPA)

Les rapports de travaux pratiques et de projets du cours se rédigent en Markdown et se compilent en PDF avec pandoc + pdflatex, exactement comme les informes de SRDSI avec la plantilla de l'EHU : la source versionnée est le `informe.md`, le `.tex` intermédiaire n'est jamais commité, et le `informe.pdf` généré est versionné comme livrable.

[:material-file-pdf-box: Rapport d'exemple compilé (PDF)](../assets/pdf/rapport-exemple-campusbooking.pdf){ .md-button }
[:material-code-braces: Dossier latex/ du dépôt](https://github.com/KingJorjai/UPPA-DevOpsII/tree/main/latex){ .md-button }

## Source de la plantilla

Il n'existe pas de modèle LaTeX officiel de rapport à l'UPPA (la bibliothèque ne fournit que des feuilles de style Word/LibreOffice pour les mémoires de master). Le point de départ est donc **texUPPA** (`git.univ-pau.fr/ccombier/texuppa`, LPPL), les classes/styles de la charte graphique UPPA :

- `thesuppa` (classe de thèse complète, 2014) a été testée puis **écartée** : elle échoue sur TeX Live 2026 (`\@removefromreset already defined` dans `thesul.cls`) et sa portada de doctorado est disproportionnée pour un rapport de TP ;
- `artuppa` (classe article UPPA, avec `UPPAheader`/`UPPAstyle`/`Ucolors`) compile correctement : c'est elle qui est vendorizada dans `latex/` du dépôt, avec quatre adaptations documentées (compatibilité pandoc : ni `babel` chargé par la classe ni `\maketitle` automatique ; en-tête simple ; logo couleur ; bleu aligné sur la charte 2021 `#2698D0` ; notes de bas de page arabes).

Le logo UPPA couleur est la propriété de l'UPPA (usage institutionnel) ; les classes texUPPA sont sous LPPL. Voir le `latex/README.md` du dépôt pour le détail, la provenance de chaque fichier et les références (charte graphique UPPA 2021, ajustements d'accessibilité 2025).

## Structure d'un rapport

Chaque rapport est un dossier autonome, comme en SRDSI :

```text
<rapport>/
├── informe.md      # métadonnées YAML (title, subtitle, author, date, lang) + contenu
├── img/            # figures référencées par le Markdown
├── Makefile        # pandoc → informe.pdf
└── informe.pdf     # généré, versionné
```

Compilation (`pandoc` et `pdflatex` requis) :

```bash
cd latex/exemples/rapport-campusbooking
make informe
```

Le `Makefile` passe la classe par `TEXINPUTS` vers le dossier central `latex/` (chemins absolus entre guillemets : pandoc lance pdflatex depuis un répertoire temporaire et le chemin du dépôt peut contenir des espaces). Les titres sont numérotés dans le Markdown lui-même (`# 1. Introduction`), comme en SRDSI.

## Exemple fourni

[`latex/exemples/rapport-campusbooking/`](https://github.com/KingJorjai/UPPA-DevOpsII/tree/main/latex/exemples/rapport-campusbooking) contient une synthèse complète des TP CampusBooking (introduction, architecture et stratégie de tests avec la diapositive de la pyramide, méthodologie, résultats, conclusion) construite à partir des comptes rendus existants. C'est le gabarit à copier pour un nouveau rapport.

!!! note "Portabilité"
    La chaîne utilise `pdflatex` avec les fontes TeX Gyre de TeX Live, sans dépendance aux fontes système (Calibri/Trebuchet MS de la charte restent possibles avec XeLaTeX si un rapport l'exige).
