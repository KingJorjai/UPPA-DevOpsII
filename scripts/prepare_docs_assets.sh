#!/usr/bin/env bash
# Copia a docs/assets los PDFs del curso y renderiza las diapositivas/páginas
# que usan las páginas de teoría, igual que en SRDSI.
#
# docs/assets/ está ignorado por git: el material original (theorie/ y
# projets/campus-booking/pedagogie/) es la única fuente de verdad y el sitio
# se construye a partir de estas copias. Nunca editar docs/assets a mano.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$ROOT/docs/assets"
CHAP="$ROOT/theorie/chapitre-1-tests-et-qualite-logicielle/QualiteLogicielleChapitre1-1.pdf"
FICHA="$ROOT/projets/campus-booking/pedagogie/S1_Fiche_Architecture_CampusBooking.pdf"

command -v pdftoppm >/dev/null || { echo 'pdftoppm (poppler-utils) es necesario para renderizar las diapositivas.' >&2; exit 1; }

rm -rf "$DEST"
mkdir -p "$DEST/pdf" "$DEST/img/slides"

cp -a "$CHAP" "$DEST/pdf/chapitre-1-tests-et-qualite-logicielle.pdf"
cp -a "$FICHA" "$DEST/pdf/fiche-s1-architecture-campusbooking.pdf"
cp -a "$ROOT/theorie/tests-unitaires-backend/C1-2-Backend-Unit-Testing.pdf" "$DEST/pdf/tests-unitaires-backend.pdf"
cp -a "$ROOT/theorie/chapitre-3-tests-frontend/QualiteLogicielleChapitre3-TestsFrontEnd.pdf" "$DEST/pdf/chapitre-3-tests-frontend.pdf"
cp -a "$ROOT/theorie/tests-unitaires-isolation-mocks/S03-Isolation-Mocks-TDD-etud.pdf" "$DEST/pdf/isolation-mocks-tdd.pdf"
cp -a "$ROOT/latex/exemples/rapport-campusbooking/informe.pdf" "$DEST/pdf/rapport-exemple-campusbooking.pdf"

render() {
    # render <pdf-origen> <pagina> <nombre-salida>
    local src=$1 page=$2 out=$3
    pdftoppm -png -singlefile -r 150 -f "$page" -l "$page" "$src" "$DEST/img/slides/tmp-render"
    mv "$DEST/img/slides/tmp-render.png" "$DEST/img/slides/$out"
}

# Diapositivas del capítulo 1 que se muestran en la teoría.
render "$CHAP" 5  "ariane-5.png"             # Défaillances célèbres : Ariane 5
render "$CHAP" 11 "enjeux-industriels.png"   # Pourquoi testons-nous ? (10x-100x, dette)
render "$CHAP" 13 "pyramide-de-tests.png"    # La pyramide des tests (Martin Fowler)

# Página 1 de la ficha S1 (arquitectura), mostrada en la página de arquitectura.
render "$FICHA" 1 "fiche-s1-architecture.png"

echo "Assets preparados en $DEST ($(find "$DEST" -type f | wc -l) ficheros)."
