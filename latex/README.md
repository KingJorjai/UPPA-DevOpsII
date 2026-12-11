# Modèle de rapport LaTeX UPPA — DevOps II

Chaîne de production des rapports de travaux pratiques et de projets du cours DevOps II (Master 1 SIGLIS, UPPA), sur le même principe qu'en SRDSI (EHU) :

```text
informe.md  ──pandoc──▶  informe.pdf      (pdflatex, classe artuppa)
```

La source versionnée est le `.md` ; le `.tex` intermédiaire n'est jamais commité ; le `informe.pdf` généré est commité comme livrable (auxiliaires LaTeX ignorés par git).

## Décision d'implémentation (spike texUPPA, décembre 2026)

Source de départ : **texUPPA** (`git.univ-pau.fr/ccombier/texuppa`, licence LPPL), qui fournit des classes/styles en accord avec la charte graphique UPPA. Deux voies ont été testées sur TeX Live 2026 :

- **`thesuppa` (classe de thèse complète) : écartée.** Son exemple `rapportExemple` échoue à la compilation : `! LaTeX Error: Command \@removefromreset already defined` dans `TUL/thesul.cls` (code de 2014 incompatible avec le noyau LaTeX actuel). C'est en outre une classe de doctorat (jury, école doctorale) disproportionnée pour un rapport de TP.
- **`artuppa` (classe article UPPA) : retenue, vendorizada et adaptée.** Son exemple compile sans erreur sur TeX Live 2026. Le sous-ensemble ci-dessous est copié dans ce dossier avec quatre adaptations locales, signalées par des commentaires « Adaptation DevOps II » dans chaque fichier :

| Fichier | Origine texUPPA | Adaptation locale |
| --- | --- | --- |
| `artuppa.cls` | `cls/artuppa.cls` | Ni `babel` chargé par la classe (pandoc le charge lui-même : évite le `Option clash`), ni `\maketitle` automatique (pandoc l'appelle). En-tête par défaut `\HeaderSimple` au lieu de `\HeaderUPPA` (marge haute de 4 cm et logo de 2 cm à chaque page, disproportionnés). Titres colorés en `Ubleu1`. |
| `UPPAheader.sty` | `cls/UPPAheader.sty` | Logo couleur `LogoUPPAcouleurRVB` par défaut (la charte privilégie la couleur), au lieu du monochrome `LogoUPPAnoir`. |
| `UPPAstyle.sty` | `cls/UPPAstyle.sty` | Notes de bas de page en numérotation arabe par défaut (au lieu d'alphabétique remise à zéro par page). |
| `Ucolors.sty` | `Ucolors/Ucolors.sty` | Bleu principal aligné sur la **charte graphique UPPA 2021** : `#2698D0` au lieu du `#67B0E2` de 2014. |
| `logos/` | `logos/` de texUPPA | Logo UPPA couleur (PNG) et noir (PDF). Le logo est la propriété de l'UPPA ; usage institutionnel dans les rapports du cours. |

La charte actuelle (2021, ajustements d'accessibilité 2025) recommande Calibri pour les textes et Trebuchet MS pour les titres. Cette chaîne utilise `pdflatex` (comme SRDSI) avec les fontes TeX Gyre du système TeX Live : portable et sans dépendance de fontes système. Une variante XeLaTeX reste possible si un rapport l'exige.

## Utilisation

Prérequis : `pandoc` (≥ 3.x), `pdflatex` (TeX Live complet ou édition de base + les paquets du préambule : geometry, fancyhdr, titlesec, xcolor, tikz, setspace, helvet…).

Chaque rapport suit l'organisation SRDSI : un dossier avec un `informe.md` (métadonnées YAML + contenu en français), un dossier `img/` pour les figures, et un `Makefile` :

```make
# TEXINPUTS pointe vers ce dossier latex/ (adapter la profondeur relative) ;
# chemins absolus via $(CURDIR) car pandoc lance pdflatex depuis un dossier
# temporaire, et entre guillemets car le chemin du dépôt peut contenir des espaces.
TEXINPUTS="$(CURDIR)/../..:$(CURDIR)/../../logos:" pandoc informe.md -o informe.pdf \
  --pdf-engine=pdflatex -V documentclass=artuppa \
  --toc -V toc-title="Sommaire"
```

Les titres numérotés sont écrits dans le Markdown (`# 1. Introduction`, comme en SRDSI) : ne pas ajouter `--number-sections`, qui les doublerait.

(le `:` final de `TEXINPUTS` conserve les chemins système par défaut ; sans lui, `article.cls` devient introuvable).

Métadonnées dans le YAML du `.md` — la classe les met en forme sur la page de titre (logo, titre, sous-titre, auteur, date) et en en-tête/pied de page :

```yaml
---
title: "Titre du rapport"
subtitle: "UE DevOps II · Master 1 SIGLIS"
author: [Prénom Nom]
date: "Décembre 2026"
lang: fr
header-includes: |
  \usepackage{float}
  \floatplacement{figure}{H}
---
```

Exemple complet et compilé : [`exemples/rapport-campusbooking/`](exemples/rapport-campusbooking/) (synthèse des TP CampusBooking, construite à partir des comptes rendus de `projets/campus-booking/rendus/`).

## Références

- texUPPA — <https://git.univ-pau.fr/ccombier/texuppa> (LPPL ; classes de Germain Vallverdu, 2014)
- Charte graphique UPPA 2021 — <https://organisation.univ-pau.fr/fr/decouvrir-l-uppa/charte-graphique.html>
- Mémoires de master à l'UPPA (la bibliothèque ne fournit que des feuilles de style Word/LibreOffice) — <https://bibliotheques.univ-pau.fr/en/research-support/your-dissertation.html>
- Recommandations de rédaction/redaction (ED-SEA, UPPA) — <https://ed-sea.univ-pau.fr/fr/pendant-la-these/rediger-sa-these.html>
