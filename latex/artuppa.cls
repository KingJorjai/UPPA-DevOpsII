%% artuppa.cls
%% Copyright 2014 by Germain Vallverdu
%
% Classe article UPPA
%
% babel language have to be given with class arguments
%
% This work may be distributed and/or modified under the
% conditions of the LaTeX Project Public License, either version 1.3
% of this license or (at your option) any later version.
% The latest version of this license is in
%   http://www.latex-project.org/lppl.txt
% and version 1.3 or later is part of all distributions of LaTeX
% version 2005/12/01 or later.
%
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{artuppa}[17/10/2012, modele pour la classe article V1.0]

% default options
\DeclareOption*{\PassOptionsToClass{\CurrentOption}{article}}
\ProcessOptions\relax

% load base class
\LoadClass[a4paper, 11pt]{article}

% --- Adaptation DevOps II (pandoc, 2026) ----------------------------------
% babel n'est pas chargé ici : le gabarit pandoc le charge lui-même (avec la
% langue globale « french » passée en option de classe). Le charger ici
% provoque un « Option clash for package babel ».
% Pas de \maketitle automatique non plus : pandoc l'appelle déjà.
% ---------------------------------------------------------------------------

% -----------------------------------------------------------------------------
% Standard packages
% -----------------------------------------------------------------------------
\RequirePackage{xspace}
\RequirePackage{amsmath}
\RequirePackage{amsfonts}
\RequirePackage{amssymb}
\RequirePackage{graphicx}
\RequirePackage{float}
\RequirePackage{array}

% -----------------------------------------------------------------------------
% UPPA packages
% -----------------------------------------------------------------------------
\RequirePackage{UPPAheader}
\RequirePackage{UPPAstyle}

% Titres colorés (nuance foncée de la charte, contraste adapté au texte large)
\titleformat*{\section}{\sffamily\Large\bfseries\color{Ubleu1}}
\titleformat*{\subsection}{\sffamily\large\bfseries\color{Ubleu1}}

% En-tête par défaut : version simple (texte courant, marges raisonnables).
% L'en-tête \HeaderUPPA d'origine impose un logo de 2 cm et une marge haute
% de 4 cm sur chaque page, disproportionnée pour un rapport de TP.
\HeaderSimple

\endinput
