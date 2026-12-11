INF_MD = informe.md
INF_PDF = informe.pdf

.PHONY: informe check clean

informe: $(INF_PDF)

# Le `:` final de TEXINPUTS conserve les chemins TeX système par défaut.
# (../.. = dossier latex/ depuis cet exemple ; chemins absolus via CURDIR car
# pandoc lance pdflatex depuis un répertoire temporaire.)
$(INF_PDF): $(INF_MD) ../../artuppa.cls ../../UPPAheader.sty ../../UPPAstyle.sty ../../Ucolors.sty
	TEXINPUTS="$(CURDIR)/../..:$(CURDIR)/../../logos:" pandoc $(INF_MD) -o $(INF_PDF) --pdf-engine=pdflatex -V documentclass=artuppa --toc -V toc-title="Sommaire"

check:
	test -f $(INF_PDF)

clean:
	rm -f *.aux *.log *.out *.toc *.fls *.fdb_latexmk *.synctex.gz
