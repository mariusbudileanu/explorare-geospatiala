# Changelog

## v5.0.0 — publicată — 2026-12-10

- Corectează definițiile și etaloanele pentru cartogramă, cuantilele R7 și azimutalele polare, precum și diagnosticul de georeferențiere.
- Documentează datele Sector 1 și Rîșca, diferența dintre codul brut și masca analitică și verificările de CRS din ateliere.
- Îmbunătățește parcursul de 24 de pași, căutarea RO/EN, accesul mobil și cu tastatura și paginile de lectură statică.
- Leagă U03 de L01 și adaugă orientarea pe unități, lecțiile de relief și proiecții și figurile aferente.
- Extinde L19 cu ghid și transfer PNG–PGW în Stereo 70. Adaugă T07 pentru proximitate, dizolvare și ponderare areală în Orașul Atlas.
- Extinde L12 cu o probă offline hartă–serie și cu studiul Tmax JJA 2025, produs cu [Clima ANM 1.1.0](https://doi.org/10.5281/zenodo.24622456).
- Păstrează conținutul T01 și face generatorul reproductibil pe checkout-uri CRLF și LF. [Notele ediției](https://github.com/mariusbudileanu/explorare-geospatiala/releases/tag/v5.0.0) fixează snapshotul publicat și citarea.

## v4.0.0 — publicată — 2026-10-23

- Păstrează cele 73 de destinații, L01–L20, T01–T06 și cele șapte capitole, cu un catalog canonic și navigare contextuală.
- Integrează parcursul recomandat de 24 de pași, introducerile 1.2i/WFi/T01n și trei aplicații ale proiectului final; accesul rămâne liber.
- Include corecțiile auditate și stabilizarea tehnică din Etapele 4–6, cu limitele QA și datele originale păstrate.
- Publică metadatele software-ului 4.0.0, cu data 2026-10-23 și [GitHub Release v4.0.0](https://github.com/mariusbudileanu/explorare-geospatiala/releases/tag/v4.0.0); DOI-ul specific versiunii va fi consemnat după atribuire și verificare.
- Baseline-ul publicat v3.0.0 rămâne imuabil. Documentele istorice de release de mai jos nu sunt rescrise.

## v3.0.0

Changes below summarize the accepted development history since `v2.0.0` (`ee0bf9aaba344042095d5d2804389b7016694d54`). Scientific baseline: `3f4ce5d2a6c4c7deea4ca8ee3fcabf5cfb01e17b`; this release-preparation patch changes documentation and metadata, not laboratory calculations.

### Educational expansion

- Retains seven academic sections, the optional learning pathway, glossary, formative checks, final project and QGIS workshops T01–T06.
- Extends Digital Companion to twenty stable laboratory identities. Eleven routes are new: L01 scale/resolution, L02 generalization, L04 measurement, L06 thematic methods, L12 Zarr, L15 raster analysis, L16 spatial statistics/MAUP, L17 networks, L18 multicriteria decisions, L19 georeferencing and L20 GIS Calculator.
- Upgrades nine v2 routes: L03 CRS, L05 classification, L07 Map Design Studio, L08 diagnostics, L09 topology, L10 interoperability, L11 Raster Styling, L13 data quality and L14 analysis. Existing URLs are retained.
- Adds RO/EN laboratory interfaces and explanations; legacy content is predominantly Romanian. Keyboard controls, responsive layouts, themes, reset, supported URL state and static fallback remain part of the laboratory contracts.

### Scientific and technical work

- Reuses shared projection/geodesic, classification, cartographic, topology, raster, expression, comparison and lifecycle services rather than parallel diagnostic calculation engines.
- Adds educational aggregation, spatial weights/Moran's I, shortest paths/reachable sets and weighted multicriteria evaluation with documented assumptions and constraints.
- Integrates the embedded ANM/EOCube Zarr snapshot and offline chunk-access model; does not introduce live cloud data acquisition.
- Integrates two fictional EPSG:3844 map sheets, seven georeferencing methods and PNG/PGW export, with separate inverse-consistency diagnostics and export protection.
- Addresses confirmed audit findings: restored controls/model agreement; reset and browser-history state; mixed historical/future temporal chunks; Hansen product-specific terminology; inverse-safety feedback; vector IF/CASE NULL handling; disconnected-site eligibility; and raster CASE NoData propagation with lazy evaluation.
- Keeps scientific algorithms, fixtures and data frozen at the accepted baseline during release preparation. Independent audits and numerical/browser regression checks provide bounded evidence, not universal certification.

### Documentation and provenance

- Prepares CFF version 3.0.0 and the verified concept DOI without inventing a version DOI or release date. Retains Marius Budileanu and the verified University of Bucharest, Faculty of Geography affiliation.
- Preserves MIT for original code, CC BY 4.0 for original educational content, and third-party licenses/permissions. Documents the qualifications attached to the owner-confirmed geo-spatial.org subset redistribution authorization.
- Keeps full external workshop datasets outside the archive; source/download/preparation instructions remain linked to the canonical registry.

See [release notes](docs/releases/v3.0.0.md), [publication checklist](docs/releases/v3.0.0-publication.md) and [laboratory inventory](README.md#digital-companion--20-de-laboratoare) for scope and limitations.

## v2.0.0 — 2026-10-16

Published Digital Companion baseline: [GitHub Release](https://github.com/mariusbudileanu/explorare-geospatiala/releases/tag/v2.0.0), [version DOI](https://doi.org/10.5281/zenodo.23422848). The [concept DOI](https://doi.org/10.5281/zenodo.23422847) identifies the version family. This historical entry does not reassign the v2 DOI to v3.
