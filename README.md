<!-- SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> -->
# SolarisTerminator

**Demo:** https://amurlaniakea.github.io/SolarisTerminator/

![SolarisTerminator](docs/captura.png)

[Español](#español) · [Français](#français) · [English](#english)

## Español

Simulador educativo del ciclo día-noche y del terminador: mapa 2D y globo, estaciones, crepúsculos, husos horarios y duración del día. Sin dependencias.

Ejecutar: `python3 -m http.server 8000` · Tests: `node --test tests/*.test.js`

Usa fórmulas solares de baja precisión (1950-2050), no el algoritmo SPA; SPA se cita como referencia de alta precisión. El huso mostrado es el nominal, no el legal.

Autor: Pedro Sordo Martínez ([amurlaniakea](https://github.com/amurlaniakea)) · AGPL-3.0-or-later

Incluye órbita y estaciones, comparación de ciudades, camino del Sol, recorridos y modo aula.

Muestra la hora oficial de cada ciudad (zonas IANA del navegador) y organiza el contenido en pestañas.

## Français

Simulateur pédagogique du cycle jour-nuit et du terminateur : carte 2D et globe, saisons, crépuscules, fuseaux et durée du jour. Sans dépendances.

Lancer: `python3 -m http.server 8000` · Tests: `node --test tests/*.test.js`

Formules solaires de basse précision (1950-2050), pas l’algorithme SPA, cité comme référence de haute précision. Le fuseau affiché est nominal, non légal.

Auteur: Pedro Sordo Martínez ([amurlaniakea](https://github.com/amurlaniakea)) · AGPL-3.0-or-later

Avec orbite et saisons, comparaison de villes, course du Soleil, parcours et mode classe.

Affiche l’heure légale de chaque ville (fuseaux IANA du navigateur) et organise le contenu en onglets.

## English

Educational simulator of the day-night cycle and the terminator: 2D map and globe, seasons, twilight, time zones and day length. No dependencies.

Run: `python3 -m http.server 8000` · Tests: `node --test tests/*.test.js`

Uses low-precision solar formulas (1950-2050), not the SPA algorithm, which is cited as the high-precision reference. The zone shown is nominal, not legal.

Author: Pedro Sordo Martínez ([amurlaniakea](https://github.com/amurlaniakea)) · AGPL-3.0-or-later

Includes orbit and seasons, city comparison, sun path, guided tours and classroom mode.

Shows each city’s legal time (browser IANA time zones) and organizes content into tabs.

## References / Referencias / Références

- NOAA GML, [General Solar Position Calculations](https://gml.noaa.gov/grad/solcalc/solareqns.PDF)
- Reda, I. & Andreas, A. (2004). Solar Energy 76(5):577–589. https://doi.org/10.1016/j.solener.2003.12.003
- [JPL, Approximate Positions of the Planets](https://ssd.jpl.nasa.gov/planets/approx_pos.html)
- [NOAA, Tides and Water Levels](https://oceanservice.noaa.gov/education/tutorial-tides/)
- Meeus, J. (1998). Astronomical Algorithms, 2nd ed.
- [Natural Earth](https://www.naturalearthdata.com/) (public domain)

[MagoPredator SPAIN](https://dev.to/magopredator) — «Tecnósfera al servicio de la Biósfera.» «La Paz Es El Camino.»
