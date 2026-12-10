/* Generated from data-registry.json. */
window.CARTO_DATA_REGISTRY = {
  "schema_version": 1,
  "title": "Registrul public al datelor",
  "reviewed": "2026-10-09",
  "policy": {
    "workshop_packages_distributed": false,
    "interactive_subsets": "Subseturi tehnice necesare aplicației, distincte de dataseturile complete și de pachetele educaționale.",
    "third_party": "Fiecare produs își păstrează licența. MIT și CC BY 4.0 ale platformei nu relicențiază datele."
  },
  "datasets": [
    {
      "id": "adizmb-schools",
      "name": "Unități învățământ preuniversitar și circumscripții școlare București (anul școlar 2022-2023)",
      "provider": "ADIZMB",
      "official_source": "https://www.adizmb.ro/observatory/unitati-invatamant-preuniversitar-si-circumscriptii-scolare-bucuresti-anul-scolar-2022-2023/",
      "access_url": "https://www.adizmb.ro/observatory/unitati-invatamant-preuniversitar-si-circumscriptii-scolare-bucuresti-anul-scolar-2022-2023/?descarca=shp&file=https%3A%2F%2Fwww.adizmb.ro%2Fwp-content%2Fuploads%2F2024%2F05%2FDate-Deschise-Scoli-si-Circ-Buc-2022-2023_rev1.zip",
      "accessed": "2026-09-20",
      "edition": "1",
      "spatial_coverage": "București",
      "temporal_coverage": "2022-2023",
      "original_format": "GPKG",
      "original_crs": "4326",
      "resolution_or_scale": null,
      "license_name": "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "license_status": "confirmed",
      "attribution_required": true,
      "attribution": "Conține date prelucrate în cadrul Observatorului Urban Metropolitan București, ADIZMB, sursa unor date fiind data.gov.ro, date deschise sub Licența Creative Commons Attribution 4.0. (https://data.gov.ro/organization/men)",
      "modifications": "Crop sector 1",
      "platform_use": "Provocări V1, V3; ateliere T01, T02, T05",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Unități de învățământ — Sectorul 1",
          "file": "data/challenges/sector1/4326_S1_Unitățile de Învățământ Preuniversitar din Municipiul București 2022-2023.geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 90487,
          "operations": [
            "Subset deja decupat geometric după conturul Sectorului 1, conform brief-ului furnizat.",
            "Eliminarea atributelor nefolosite; geometria, identificatorii și valorile păstrate nu au fost modificate.",
            "Eliminarea membrului CRS învechit din GeoJSON; coordonatele originale lon/lat au fost păstrate."
          ]
        }
      ],
      "notes": [
        "Date generale; pot fi incomplete sau neactualizate. Nu fundamentează singure decizii individuale.",
        "Ediția 1 este declarată în registrul furnizat; nu identifică automat versiunea fișierului public curent."
      ]
    },
    {
      "id": "adizmb-medical",
      "name": "Infrastructură de sănătate mun. București și jud. Ilfov",
      "provider": "ADIZMB",
      "official_source": "https://www.adizmb.ro/observatory/infrastructura-de-sanatate-mun-bucuresti-si-jud-ilfov/",
      "access_url": "https://www.adizmb.ro/observatory/infrastructura-de-sanatate-mun-bucuresti-si-jud-ilfov/?descarca=shp&file=https%3A%2F%2Fwww.adizmb.ro%2Fwp-content%2Fuploads%2F2024%2F12%2FDate-Deschise_Unitati-Medicale_Buc-If_2023-2024.zip",
      "accessed": "2026-09-20",
      "edition": "1",
      "spatial_coverage": "București",
      "temporal_coverage": "2024",
      "original_format": "GPKG",
      "original_crs": "4326",
      "resolution_or_scale": null,
      "license_name": "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "license_status": "confirmed",
      "attribution_required": true,
      "attribution": "Conține date prelucrate în cadrul Observatorului Urban Metropolitan București, ADIZMB, sursa unor date fiind Casa de Asigurări de Sănătate a Municipiului București (CSAMB), Casa Județeană de Asigurări de Sănătate Ilfov (CJAS Ilfov), Casa Asigurărilor de Sănătate a Apărării, Ordinii Publice, Siguranței Naționale și Autorității Judecătorești (Casa OPSNAJ), cât și Direcția de Sănătate Publică (DSP)",
      "modifications": "Crop sector 1",
      "platform_use": "Provocări - V4, Tutorial T03, T05",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Medicină de familie — Sectorul 1",
          "file": "data/challenges/sector1/4326_S1_Cabinete Medicină de Familie (Primary Care).geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 50255,
          "operations": [
            "Subset deja decupat geometric după conturul Sectorului 1, conform brief-ului furnizat.",
            "Eliminarea atributelor nefolosite; geometria, identificatorii și valorile păstrate nu au fost modificate.",
            "Eliminarea membrului CRS învechit din GeoJSON; coordonatele originale lon/lat au fost păstrate."
          ]
        },
        {
          "name": "Cabinete și ambulatorii de specialitate — Sectorul 1",
          "file": "data/challenges/sector1/4326_S1_Cabinete și Ambulatorii de Specialitate (Secondary Care).geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 43596,
          "operations": [
            "Subset deja decupat geometric după conturul Sectorului 1, conform brief-ului furnizat.",
            "Eliminarea atributelor nefolosite; geometria, identificatorii și valorile păstrate nu au fost modificate.",
            "Eliminarea membrului CRS învechit din GeoJSON; coordonatele originale lon/lat au fost păstrate."
          ]
        },
        {
          "name": "Spitale — Sectorul 1",
          "file": "data/challenges/sector1/4326_S1_Spitale București-Ilfov (Tertiary Care).geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 26146,
          "operations": [
            "Subset deja decupat geometric după conturul Sectorului 1, conform brief-ului furnizat.",
            "Eliminarea atributelor nefolosite; geometria, identificatorii și valorile păstrate nu au fost modificate.",
            "Eliminarea membrului CRS învechit din GeoJSON; coordonatele originale lon/lat au fost păstrate."
          ]
        }
      ],
      "notes": [
        "Date generale; pot fi incomplete sau neactualizate. Nu fundamentează singure decizii individuale.",
        "Ediția 1 este declarată în registrul furnizat; nu identifică automat versiunea fișierului public curent."
      ]
    },
    {
      "id": "adizmb-sports",
      "name": "Rețeaua de baze sportive din mun. București",
      "provider": "ADIZMB",
      "official_source": "https://www.adizmb.ro/observatory/reteaua-de-baze-sportive-din-mun-bucuresti/",
      "access_url": "https://www.adizmb.ro/observatory/reteaua-de-baze-sportive-din-mun-bucuresti/?descarca=shp&file=https%3A%2F%2Fwww.adizmb.ro%2Fwp-content%2Fuploads%2F2024%2F12%2FDate-Deschise-Baze-sportive-Buc-1991-2024.zip",
      "accessed": "2026-09-20",
      "edition": "1",
      "spatial_coverage": "București",
      "temporal_coverage": "1991-2024",
      "original_format": "GPKG",
      "original_crs": "4326",
      "resolution_or_scale": null,
      "license_name": "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "license_status": "confirmed",
      "attribution_required": true,
      "attribution": "Conține date prelucrate în cadrul Observatorului Urban Metropolitan București, ADIZMB, sursa unor date fiind data.gov.ro, date deschise sub Licența Creative Commons Attribution 4.0. (https://data.gov.ro/organization/men)",
      "modifications": "N/A",
      "platform_use": "Tutorial - T04",
      "educational_download_package": false,
      "interactive_subsets": [],
      "notes": [
        "Date generale; pot fi incomplete sau neactualizate. Nu fundamentează singure decizii individuale.",
        "Ediția 1 este declarată în registrul furnizat; nu identifică automat versiunea fișierului public curent."
      ]
    },
    {
      "id": "administrative-boundaries",
      "name": "Limite administrative - UAT, România (poligon)",
      "provider": "geo-spatial.org (distribuitor); ANCPI (limite administrative, conform provenienței documentate)",
      "official_source": "https://geo-spatial.org/descarcare/date/administrative-boundaries/",
      "access_url": "https://geo-spatial.org/descarcare/date/administrative-boundaries",
      "accessed": "2026-09-20",
      "edition": "1",
      "spatial_coverage": "România",
      "temporal_coverage": null,
      "original_format": "GPKG",
      "original_crs": "3844",
      "resolution_or_scale": null,
      "license_name": "Licența produsului exact necesită confirmare",
      "license_url": "https://geo-spatial.org/acces-liber/date-deschise",
      "license_status": "needs_confirmation",
      "attribution_required": true,
      "attribution": null,
      "modifications": "Decupare pentru Sectorul 1 și Rîșca; export GeoJSON în EPSG:4326. Atributul 2017-09-27 al conturului Sectorului 1 nu confirmă ediția produsului actual.",
      "platform_use": "Provocări - V1,V2, V3, V4, V5, V6\nTutorial - T01, T02, T03, T04, T05, T06",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Sectorul 1, București",
          "file": "data/challenges/sector1/sector1_boundary.geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 76951,
          "operations": []
        },
        {
          "name": "Rîșca, județul Suceava",
          "file": "data/challenges/risca/risca_boundary.geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 61133,
          "operations": []
        }
      ],
      "notes": [
        "Ediția 1 este declarată în registrul furnizat; nu identifică automat versiunea fișierului public curent.",
        "Distribuție prin geo-spatial.org; producătorii originali sunt indicați separat. Redistribuirea subseturilor este confirmată explicit de proprietarul platformei, participant la inițiativă. Licența publicată și textul exact de atribuire ale produsului necesită în continuare documentare; nu deducem o licență CC din politica generală."
      ],
      "workshop_access_note": "Catalog: poligoane UAT / București (limită reunită) pentru T01–T05; poligoane județe pentru T06. Alege GeoPackage în EPSG:3844. Ediția produsului descărcat se consemnează separat de copiile istorice.",
      "redistribution_permission": {
        "status": "owner_confirmed",
        "scope": "Subseturile tehnice distribuite de aplicația interactivă",
        "basis": "Proprietarul platformei participă la inițiativa geo-spatial.org și confirmă autorizarea redistribuirii acestor subseturi. Această confirmare este distinctă de o licență publicată pentru produsul exact."
      }
    },
    {
      "id": "census2021",
      "name": "RECENSĂMÂNTUL POPULAȚIEI ȘI LOCUINȚELOR 2021",
      "provider": "INS (indicatori); Eurostat (grid); geo-spatial.org (distribuitor)",
      "official_source": "https://services.geo-spatial.org/maps/#/viewer/568",
      "access_url": "https://services.geo-spatial.org/data/statistica/Recensamant2021_GridData.gpkg",
      "accessed": "2026-09-20",
      "edition": "1",
      "spatial_coverage": "România",
      "temporal_coverage": "2021",
      "original_format": "GPKG",
      "original_crs": "3844",
      "resolution_or_scale": "Grid nominal 1 km²",
      "license_name": "Licența produsului exact necesită confirmare",
      "license_url": "https://geo-spatial.org/acces-liber/date-deschise",
      "license_status": "needs_confirmation",
      "attribution_required": true,
      "attribution": null,
      "modifications": "Decupare Sectorul 1; selectarea atributelor; export în EPSG:4326. Valorile demografice se referă la celulele întregi și rămân identice originalului.",
      "platform_use": "V2, V3, V4; T05",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Grid de populație — Sectorul 1",
          "file": "data/challenges/sector1/4326_S1_Recensamant2021_GridData — recensamant2021_griddata.geojson",
          "format": "GeoJSON",
          "crs": "EPSG:4326",
          "bytes": 130788,
          "operations": [
            "Subset deja decupat geometric după conturul Sectorului 1, conform brief-ului furnizat.",
            "Eliminarea atributelor nefolosite; geometria, identificatorii și valorile păstrate nu au fost modificate.",
            "Eliminarea membrului CRS învechit din GeoJSON; coordonatele originale lon/lat au fost păstrate."
          ]
        }
      ],
      "notes": [
        "Cele 99 de ID-uri GRD_ID și cele patru atribute demografice păstrate coincid cu GeoPackage-ul național INS distribuit de geo-spatial.org (SHA-256 249408aefcfec5df3fc8b29867c58599fa7c2e90abd531c2b91ca67488d433a4). Populația aparține celulelor integrale de 1 km². V2–V4 estimează contribuția fragmentelor în EPSG:3035 cu ipoteza distribuției uniforme.",
        "Ediția 1 este declarată în registrul furnizat; nu identifică automat versiunea fișierului public curent.",
        "Distribuție prin geo-spatial.org; producătorii originali sunt indicați separat. Redistribuirea subseturilor este confirmată explicit de proprietarul platformei, participant la inițiativă. Licența publicată și textul exact de atribuire ale produsului necesită în continuare documentare; nu deducem o licență CC din politica generală."
      ],
      "documentation_url": "https://doi.org/10.55779/ng52348",
      "redistribution_permission": {
        "status": "owner_confirmed",
        "scope": "Subseturile tehnice distribuite de aplicația interactivă",
        "basis": "Proprietarul platformei participă la inițiativa geo-spatial.org și confirmă autorizarea redistribuirii acestor subseturi. Această confirmare este distinctă de o licență publicată pentru produsul exact."
      }
    },
    {
      "id": "hansen-loss",
      "name": "Tree cover loss",
      "provider": "University of Maryland / GLAD, Hansen et al.; platformă de acces indicată: Global Nature Watch",
      "official_source": "https://glad.earthengine.app/view/global-forest-change",
      "access_url": "https://glad.earthengine.app/view/global-forest-change",
      "accessed": "2026-09-20",
      "edition": "GFC-2024-v1.12 / lossyear / 50N_020E, potrivire exactă cu intermediarul Stereo70 local",
      "spatial_coverage": "Global",
      "temporal_coverage": "2001–2024 în subsetul interactiv",
      "original_format": "Geotiff",
      "original_crs": "4326",
      "resolution_or_scale": "30 m nominal; granula originală v1.12 50N_020E are pas unghiular de 0,00025°",
      "license_name": "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "license_status": "documented_in_metadata",
      "attribution_required": true,
      "attribution": "Hansen, M. C., et al. (2013). High-Resolution Global Maps of 21st-Century Forest Cover Change. Science, 342, 850–853. https://doi.org/10.1126/science.1244693",
      "modifications": "Intermediar reproiectat EPSG:3844; decupare Rîșca și optimizare GeoTIFF fără modificarea valorilor interioare; algoritmul warp din granula geografică rămâne neconfirmat.",
      "platform_use": "Provocări - R3, R4, R5, R6\nTutorial - T06",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Pierdere forestieră — Rîșca",
          "file": "data/challenges/risca/risca_forest_loss_sv.tif",
          "format": "GeoTIFF",
          "crs": "EPSG:3844",
          "bytes": 25659,
          "operations": []
        }
      ],
      "notes": [
        "În banda Hansen lossyear, 0 înseamnă fără pierdere detectată. În subsetul Rîșca, regula de lucru confirmată de autor tratează codul brut 0 ca NoData pentru analiza locală. Exteriorul UAT este exclus prin masca vectorială. GeoTIFF-ul nu declară NoData şi valorile pe disc sunt păstrate. Codul pozitiv k indică anul 2000 + k.",
        "Intermediarul EPSG:3844 Hansen_GFC-2024-v1.12_lossyear_50N_020E_s70.tif coincide în toți cei 360.654 pixeli interiori Rîșca.",
        "Am reprodus clip-ul Rîșca pornind din intermediarul proiectat, cu aceeași grilă, masca UAT la centrul pixelului și umplere cu 0 în exterior. Reproiectarea din granula geografică și masca originală a produsului rămân nedeterminate.",
        "În T06, regulile produsului se verifică împreună cu datamask și cu setările exportului. Convenția de lucru Rîșca se aplică numai fișierului Rîșca."
      ],
      "download_documentation_url": "https://storage.googleapis.com/earthenginepartners-hansen/GFC-2024-v1.12/download.html",
      "display_credit": "Source: Hansen/UMD/Google/USGS/NASA",
      "workshop_editions": {
        "T06": "GFC-2024-v1.12, identificat în numele fișierului folosit de tutorial; identitatea exactă a copiei prelucrate nu este verificată."
      },
      "original_semantics": {
        "lossyear_zero": "no_loss",
        "year_formula": "2000 + code",
        "workshop_codes": [
          1,
          24
        ],
        "datamask": {
          "0": "no data",
          "1": "land",
          "2": "water"
        }
      },
      "workshop_raster_properties": {
        "T06": {
          "edition": "GFC-2024-v1.12 / lossyear / 50N_020E",
          "crs": "EPSG:4326",
          "pixel_size_degrees": [
            0.00025,
            0.00025
          ],
          "data_type": "UInt8",
          "nodata_tag": null,
          "verified_on": "2026-10-09",
          "verification": "Antet GeoTIFF citit prin HTTP Range; fără descărcarea/salvarea rasterului complet."
        }
      }
    },
    {
      "id": "copernicus-dem",
      "name": "Copernicus DEM",
      "provider": "Copernicus / ESA / Uniunea Europeană; DLR și Airbus; acces Copernicus Data Space Ecosystem",
      "official_source": "https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM",
      "access_url": "https://browser.dataspace.copernicus.eu/",
      "accessed": "2026-09-20",
      "edition": null,
      "spatial_coverage": "Global",
      "temporal_coverage": null,
      "original_format": "Geotiff",
      "original_crs": "4326",
      "resolution_or_scale": "30 m",
      "license_name": "Copernicus DEM GLO-30 / GLO-90 — licență gratuită specifică produsului",
      "license_url": "https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM",
      "license_status": "documented_in_metadata",
      "attribution_required": true,
      "attribution": "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved",
      "modifications": "Intermediar reproiectat EPSG:3844; decupare Rîșca și optimizare GeoTIFF fără modificarea valorilor interioare; warp-ul, granulele și conversia verticală upstream rămân nedeterminate.",
      "platform_use": "R1, R2, R6; T06; Raster Styling",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Model digital al elevației — Rîșca",
          "file": "data/challenges/risca/risca_dem_sv.tif",
          "format": "GeoTIFF",
          "crs": "EPSG:3844",
          "bytes": 812716,
          "operations": []
        }
      ],
      "notes": [
        "Produsul Copernicus GLO-30 este un DSM în metri, cu referință verticală EGM2008 (EPSG:3855). În derivatul Stereo70, fișierul declară CRS-ul orizontal; referința verticală efectivă, ediția, granulele și rețeta upstream rămân nedeterminate. O diferență verticală constantă nu modifică panta.",
        "Am reprodus clip-ul Rîșca pornind din intermediarul proiectat, cu aceeași grilă, masca UAT la centrul pixelului și umplere cu 0 în exterior. Reproiectarea din granula geografică și masca originală a produsului rămân nedeterminate.",
        "Intermediarul cop30m_3844-002.tif coincide în toți cei 376.159 pixeli interiori din Rîșca."
      ],
      "license_document_url": "https://dataspace.copernicus.eu/sites/default/files/media/files/2025-06/copernicus_contributing_mission_data_access_v2_cop_dem_licenses.pdf",
      "documentation_url": "https://doi.org/10.5270/ESA-c5d3d65",
      "access_requirements": "Cont gratuit CDSE, înregistrare pentru Copernicus Contributing Missions (CCM) și acceptarea termenilor produsului. Alege GLO-30 DGED; o vizualizare sau un export implicit GLO-90 nu este produsul cerut.",
      "access_documentation_url": "https://documentation.dataspace.copernicus.eu/Data/Others/CCM.html"
    },
    {
      "id": "protected-areas-context",
      "name": "Arii naturale protejate — sursă oficială de context T06",
      "provider": "Ministerul Mediului, Apelor și Pădurilor",
      "official_source": "https://inspire.mmap.ro/geoportal/rest/metadata/item/16c341ac71364a988f46bdcee12a99c2/html",
      "access_url": "https://inspire.mmap.ro/server/rest/directories/arcgisforinspire/INSPIRE/PS_download_MapServer/Main_ATOM_ps.xml",
      "accessed": "2026-10-09",
      "edition": "Revizia 2024-04-15 a metadatelor publice; ediția copiei tutorialului este necunoscută",
      "spatial_coverage": "România",
      "temporal_coverage": null,
      "original_format": "Serviciu ATOM; verifică formatul pachetului oferit",
      "original_crs": "EPSG:3035 în metadatele publice; copia istorică a tutorialului nu este verificată",
      "resolution_or_scale": null,
      "license_name": "Metadatele oficiale indică fără condiții de acces și utilizare",
      "license_url": "https://inspire.mmap.ro/geoportal/rest/metadata/item/16c341ac71364a988f46bdcee12a99c2/html",
      "license_status": "documented_in_metadata",
      "attribution_required": null,
      "attribution": null,
      "modifications": "Niciun fișier distribuit. Importul/conversia/decuparea sunt realizate local de student.",
      "platform_use": "T06 — context sau extensie; nu condiționează comparația Forest Loss peste hillshade.",
      "educational_download_package": false,
      "interactive_subsets": [],
      "notes": [
        "Sursa propusă pentru lucru public nu confirmă automat proveniența copiei istorice din capturi.",
        "La verificarea din 09.10.2026, serviciul oficial a raportat certificat TLS expirat. Nu ocoli verificarea certificatului; comparația raster se poate realiza fără acest context.",
        "La verificarea din 16.10.2026, endpointurile oficiale MMAP de metadate și ATOM nu au putut fi validate prin TLS. Proveniența este păstrată; contextul este opțional și nu condiționează atelierul."
      ],
      "access_requirements": "Portal/ATOM oficial; la verificarea din 09.10.2026 certificatul TLS era expirat. Nu ocoli avertismentul de securitate. Acest context este opțional; rezultatul raster de bază poate fi finalizat fără el."
    },
    {
      "id": "hydrography-context",
      "name": "Râuri și lacuri — context opțional T06",
      "provider": "Proveniența fișierelor istorice necesită confirmare",
      "official_source": null,
      "access_url": null,
      "accessed": null,
      "edition": null,
      "spatial_coverage": "România",
      "temporal_coverage": null,
      "original_format": "GeoPackage în tutorial; formatul sursei originale neconfirmat",
      "original_crs": "CRS original neconfirmat; verifică fișierul",
      "resolution_or_scale": null,
      "license_name": "Licență neconfirmată",
      "license_url": null,
      "license_status": "needs_confirmation",
      "attribution_required": null,
      "attribution": null,
      "modifications": "Niciun fișier distribuit. Importul/conversia/decuparea sunt realizate local de student.",
      "platform_use": "T06 — context sau extensie; nu condiționează comparația Forest Loss peste hillshade.",
      "educational_download_package": false,
      "interactive_subsets": [],
      "notes": [
        "Sursa propusă pentru lucru public nu confirmă automat proveniența copiei istorice din capturi.",
        "Fără sursă verificată, acest strat este opțional și nu este o condiție de finalizare."
      ]
    },
    {
      "id": "relief-context",
      "name": "Unități de relief — extensie opțională T06",
      "provider": "Bogdan Candrea, Petronela Candrea, Mihai Daniel Niță; distribuție geo-spatial.org",
      "official_source": "https://www.geo-spatial.org/vechi/download/romania-seturi-vectoriale",
      "access_url": "https://www.geo-spatial.org/vechi/download/romania-seturi-vectoriale",
      "accessed": "2026-10-09",
      "edition": "Catalog publicat 21.03.2008; identitatea copiei istorice neconfirmată",
      "spatial_coverage": "România",
      "temporal_coverage": null,
      "original_format": "Shapefile oferit de catalog; GeoPackage este produsul de lucru",
      "original_crs": "Stereo70 sau WGS84 în catalog; verifică EPSG-ul pachetului ales",
      "resolution_or_scale": null,
      "license_name": "Licența acestui produs exact necesită verificare",
      "license_url": "https://www.geo-spatial.org/vechi/download/romania-seturi-vectoriale",
      "license_status": "needs_confirmation",
      "attribution_required": null,
      "attribution": null,
      "modifications": "Niciun fișier distribuit. Importul/conversia/decuparea sunt realizate local de student.",
      "platform_use": "T06 — context sau extensie; nu condiționează comparația Forest Loss peste hillshade.",
      "educational_download_package": false,
      "interactive_subsets": [],
      "notes": [
        "Sursa propusă pentru lucru public nu confirmă automat proveniența copiei istorice din capturi."
      ]
    },
    {
      "id": "landforms-context",
      "name": "Landforms geomorfometrice — extensie opțională T06",
      "provider": "Proveniența fișierului istoric necesită confirmare",
      "official_source": null,
      "access_url": null,
      "accessed": null,
      "edition": null,
      "spatial_coverage": "România",
      "temporal_coverage": null,
      "original_format": "GeoPackage în tutorial; format original neconfirmat",
      "original_crs": "CRS original neconfirmat; verifică fișierul",
      "resolution_or_scale": null,
      "license_name": "Licență neconfirmată",
      "license_url": null,
      "license_status": "needs_confirmation",
      "attribution_required": null,
      "attribution": null,
      "modifications": "Niciun fișier distribuit. Importul/conversia/decuparea sunt realizate local de student.",
      "platform_use": "T06 — context sau extensie; nu condiționează comparația Forest Loss peste hillshade.",
      "educational_download_package": false,
      "interactive_subsets": [],
      "notes": [
        "Sursa propusă pentru lucru public nu confirmă automat proveniența copiei istorice din capturi.",
        "Fără sursă verificată, acest strat este opțional și nu este o condiție de finalizare."
      ]
    },
    {
      "id": "anm-eocube-snapshot",
      "name": "ANM daily grids — snapshot educațional EOCube",
      "provider": "ANM / MeteoRomania (producător); UVT / EOCube (procesator și gazdă)",
      "official_source": "https://browser.stac.eocube.ro/collections/anm-daily-grids",
      "access_url": "https://browser.stac.eocube.ro/collections/anm-daily-grids",
      "accessed": null,
      "edition": "open-v1; snapshot exportat 2026-10-16T10:41:19",
      "spatial_coverage": "România",
      "temporal_coverage": "1961–2026; maxime/precipitații până la 2026-10-15, minime până la 2026-10-16; 2026 parțial",
      "original_format": "Zarr; sursa ANM în NetCDF",
      "original_crs": "EPSG:4326",
      "resolution_or_scale": "Grilă nativă 0.01°; sumar spațial 7×12 celule (0.07°×0.12°)",
      "license_name": "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "license_status": "confirmed",
      "attribution_required": true,
      "attribution": "Date meteorologice zilnice gridate: ANM / MeteoRomania, Departamentul de Climatologie; procesare și găzduire UVT / EOCube.Ro. CC BY 4.0.",
      "modifications": "Snapshot furnizat: agregare spațială 7×12, medii anuale (nu totaluri de precipitații), ultima hartă zilnică și rezumate de localități, cuantizare uint8 cu 255 pentru lipsă. Nicio extracție nouă în P07.",
      "platform_use": "L12 Zarr Cloud Data Lab — interactiv offline; layout-urile B/C și timpii sunt modelați, nu acces cloud live.",
      "educational_download_package": false,
      "interactive_subsets": [
        {
          "name": "Snapshot agregat offline ANM/EOCube",
          "file": "data/zarr/anm-snapshot.json",
          "format": "JSON agregat și cuantizat",
          "crs": "EPSG:4326",
          "bytes": 1622791
        }
      ],
      "notes": [
        "Nu este întregul cub zilnic sau un pachet T01–T06.",
        "Extinderea prealocată până în 2050 nu este acoperire observată.",
        "Exporterul Python original nu este distribuit și nu se execută în aplicație; regenerarea completă nu a fost verificată în acest pachet."
      ]
    },
    {
      "id": "anm-eocube-prut-jja-2025",
      "name": "ANM daily grids · Tmax JJA 2025 față de 1991–2020, sectorul Prutului",
      "provider": "Administrația Națională de Meteorologie / MeteoRomania (producător). UVT / EOCube.ro (procesare și găzduire).",
      "official_source": "https://browser.stac.eocube.ro/collections/anm-daily-grids",
      "access_url": "https://browser.stac.eocube.ro/collections/anm-daily-grids",
      "accessed": "2026-12-10",
      "edition": "open-v1; extragere 2026-12-10, frontieră max_temp 2026-12-09",
      "spatial_coverage": "Fereastră în nord-estul României și dincolo de Prut. Extindere raster 26,65–27,86° E și 47,04–47,90° N.",
      "temporal_coverage": "Iunie–august 2025 și iunie–august 1991–2020",
      "original_format": "Zarr; sursa ANM în NetCDF",
      "original_crs": "EPSG:4326",
      "resolution_or_scale": "121 × 86 pixeli de 0,01°",
      "license_name": "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "license_status": "confirmed",
      "attribution_required": true,
      "attribution": "ANM / MeteoRomania, Departamentul de Climatologie. Procesare și găzduire UVT – EOCube.ro. CC BY 4.0.",
      "modifications": "Selecție dreptunghiulară, medii JJA și diferență pe grila nativă. COG Δ/B/A păstrat din ClimaANM. PNG colorate la rezoluție nativă pe domeniul comun, fără contururi externe.",
      "platform_use": "Studiu climatic L12, zarr-cloud-data.html#studiu-climatic. Datele au fost extrase separat de snapshotul educațional.",
      "educational_download_package": true,
      "interactive_subsets": [
        {
          "name": "Rezultat Δ/B/A",
          "file": "data/clima/prut-jja-2025/01_anomalie_termica_medie_tmax_2025-2025_JJA_vs_1991-2020.tif",
          "format": "GeoTIFF COG",
          "crs": "EPSG:4326",
          "bytes": 71408
        },
        {
          "name": "Normala JJA 1991–2020",
          "file": "data/clima/prut-jja-2025/normala-1991-2020.png",
          "format": "PNG",
          "crs": "EPSG:4326",
          "bytes": 7272
        },
        {
          "name": "Media JJA 2025",
          "file": "data/clima/prut-jja-2025/tmax-2025.png",
          "format": "PNG",
          "crs": "EPSG:4326",
          "bytes": 8068
        },
        {
          "name": "Anomalia JJA",
          "file": "data/clima/prut-jja-2025/anomalie.png",
          "format": "PNG",
          "crs": "EPSG:4326",
          "bytes": 11042
        }
      ],
      "notes": [
        "Software separat: Clima ANM 1.1.0, DOI de versiune 10.5281/zenodo.24622456.",
        "Fișa reproductibilă și stilul QML sunt publicate împreună cu GeoTIFF-ul în studiul L12.",
        "Rezultatul prezintă o diferență sezonieră în °C."
      ]
    }
  ]
};
