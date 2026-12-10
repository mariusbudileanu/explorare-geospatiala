# Date și metode · Data and methods

## RO

ClimaANM calculează mai întâi media Tmax din zilele valide ale fiecărei veri și fiecărei celule, apoi media pe ani a acelor valori sezoniere. O vară are 92 de zile. Un pixel sezonier intră în calcul cu cel puțin 83 de zile valide (90%). Motorul exclude sezoanele care depășesc frontiera datelor. În A, fiecare vară validă are aceeași pondere, iar verile lipsă sunt omise fără un prag separat de ani. B folosește doar vara 2025. Δ se calculează acolo unde ambele benzi au valori.

Dreptunghi cerut: 26,65–27,85° E și 47,05–47,90° N. Fereastra raster aliniată de ClimaANM are 121 × 86 celule de 0,01°, în EPSG:4326, cu margini 26,65–27,86° E și 47,04–47,90° N. Nordul este sus. Cele trei imagini păstrează grila nativă, pixel cu pixel, fără reducerea rezoluției sau contururi externe.

Extragere pentru studiu la 10 decembrie 2026 din cubul anm-daily-grids (open-v1), cu Tmax disponibil până la 9 decembrie 2026. Date de la Administrația Națională de Meteorologie (ANM / MeteoRomania), cu procesare și găzduire UVT – EOCube.ro, CC BY 4.0. [Colecția EOCube](https://browser.stac.eocube.ro/collections/anm-daily-grids) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Motorul anomalia termică din ClimaANM 1.1.0 a calculat benzile în ordinea Δ, B, A. Paleta comună A–B acoperă 24–30 °C. Δ folosește intervalul −2 până la +2 °C, cu zero neutru. Nicio valoare validă nu este tăiată. Masca nativă este păstrată în GeoTIFF. În PNG, hașura gri reprezintă celulele fără date comune. În GeoTIFF, normala A are 8.761 de celule valide. Dintre ele, 7.467 au valori și în B. Hărțile web afișează acest domeniu comun, iar banda 3 păstrează normala completă din fereastră.

Deschide fișa din pagina Start a aplicației sau rulează din directorul instalării ClimaANM, dând calea fișei oriunde a fost descărcată.

    instrumente\pixi.exe run --locked python clima\ruleaza.py "C:\cale\reproducere.json"

Marius Budileanu (2026). Clima ANM 1.1.0 [Software]. Zenodo. [DOI 10.5281/zenodo.24622456](https://doi.org/10.5281/zenodo.24622456)

## EN

ClimaANM first averages valid daily Tmax values for each summer and grid cell, then averages those seasonal means across years. A summer has 92 days. A seasonal pixel enters the calculation with at least 83 valid days (90%). The engine excludes seasons beyond the observation boundary. In A, each valid summer has equal weight and missing summers are omitted without a separate minimum number of years. B uses summer 2025 alone. Δ is calculated where both bands have values.

Requested box: 26.65–27.85° E and 47.05–47.90° N. ClimaANM aligned the raster window to 121 × 86 cells of 0.01° in EPSG:4326, with edges at 26.65–27.86° E and 47.04–47.90° N. North is up. All three images preserve the native grid pixel for pixel, without downsampling or external boundary overlays.

Study data were extracted on 10 December 2026 from the anm-daily-grids cube (open-v1), with Tmax available through 9 December 2026. Data are from the Romanian National Meteorological Administration (ANM / MeteoRomania), processed and hosted by UVT – EOCube.ro, CC BY 4.0. [EOCube collection](https://browser.stac.eocube.ro/collections/anm-daily-grids) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

ClimaANM 1.1.0 stored the bands in Δ, B, A order. A and B share a 24–30 °C scale. Δ uses −2 to +2 °C with a neutral zero. The limits include all valid values. The GeoTIFF preserves the native mask, and the PNGs hatch cells outside the common valid domain. In the GeoTIFF, normal A has 8,761 valid cells. Of those, 7,467 are also valid in B. The web maps show the common domain, and band 3 preserves the full normal within the window.

Open the record from the app home page or run the command above from the ClimaANM installation, with the path to the downloaded record.

Marius Budileanu (2026). Clima ANM 1.1.0 [Software]. Zenodo. [DOI 10.5281/zenodo.24622456](https://doi.org/10.5281/zenodo.24622456)
