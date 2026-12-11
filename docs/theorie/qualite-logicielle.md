# Qualité logicielle : pourquoi testons-nous ?

Source : chapitre 1 « Tests et qualité logicielle ».

[:material-file-pdf-box: Support original : chapitre 1 (PDF)](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf){ .md-button }

## Des systèmes qui tombent en panne

Les systèmes logiciels peuvent tomber en panne, parfois discrètement, parfois de façon catastrophique. Les tests ne sont pas un luxe : ils protègent contre des centaines d'heures perdues et des millions d'euros perdus.

### Des défaillances célèbres : réelles, coûteuses, évitables

| Cas | Cause identifiée dans le support | Coût |
| --- | --- | --- |
| Ariane 5 (1996) | Un module réutilisé jamais retesté dans le nouvel environnement : débordement d'entier, autodestruction après 37 s | 370 millions € |
| Knight Capital (2012) | Un robot de trading démarré avec du code non initialisé/ancien : 4 millions de transactions en 45 min | 440 millions $ |
| GitLab (2017) | Un administrateur supprime la base de production par accident ; la sauvegarde n'avait jamais été testée | 18 h d'interruption |
| Toyota Prius / Tesla Autopilot | Tests de régression automatisés insuffisants | problèmes de sécurité |
| Application Calculatrice iOS (2017) | Aucun test unitaire : `1+2+3` affichait 23 | embarrassant et visible |

Chaque cas est une diapositive du support : [Ariane 5](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=5), [Knight Capital](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=6), [GitLab](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=7), [Toyota/Tesla](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=8), [Calculatrice iOS](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=9).

![Diapositive originale : défaillance d'Ariane 5 (module réutilisé jamais retesté, 370 millions €)](../assets/img/slides/ariane-5.png){ width=90% }

*Diapositive originale : [chapitre 1, p. 5](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=5).*

### Les leçons du chapitre

Les échecs ne sont pas dus à de « mauvais développeurs ». Les causes reviennent sans cesse :

- absence de test, tests inappropriés, dépendance excessive aux tests manuels ;
- manque de reproductibilité des bugs et de leur automatisation ;
- stratégie de tests inadéquate.

Tester, ce n'est pas uniquement détecter les bugs : c'est **maîtriser les risques**. ([diapositive des leçons, p. 10](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=10))

## Qualité ≠ absence de bugs

![Diapositive originale : enjeux industriels, qualité et dette technique](../assets/img/slides/enjeux-industriels.png){ width=90% }

*Diapositive originale : [chapitre 1, p. 11](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=11).*

- La qualité, c'est l'aptitude à répondre aux besoins et à évoluer sans tout casser.
- Un bug en production coûte **10× à 100×** plus cher qu'en conception.
- La **dette technique** : coder vite aujourd'hui, c'est payer des intérêts demain.

## Pourquoi c'est central en DevOps

Les logiciels modernes sont distribués, conteneurisés, asynchrones, interconnectés, fréquemment mis à jour, déployés en continu et conçus par des équipes ([diapositive, p. 12](../assets/pdf/chapitre-1-tests-et-qualite-logicielle.pdf#page=12)). Sans tests automatisés, le DevOps ne peut tout simplement pas exister : c'est le fil conducteur de tous les TP de CampusBooking.
