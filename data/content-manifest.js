'use strict';

// Central inventory. source_section and source_pages always refer to the 1974 book;
// editorial_number is the site's independent learning sequence.
window.CARTO_CONTENT = {
  version: '3.0.0',
  source: {
    authors: 'A. Năstase & D. Cernea',
    title: 'Cartografie generală – manual practic',
    institution: 'Universitatea din București',
    year: 1974,
    url: 'https://biblioteca-digitala.ro/?pub=10971-cartografie-generala'
  },
  groups: [
    { id: 'intro', label: 'INTRODUCERE', lessons: ['home', 'about', 'resources'] },
    { id: 'fundamentals', number: 1, label: '1. FUNDAMENTE GEOSPAȚIALE', lessons: ['coordinates','rectangular-coordinates','sphere','cylinder','cone','ellipse'] },
    { id: 'map', number: 2, label: '2. HARTA ȘI ELEMENTELE EI', lessons: ['map-definition','map-classification','map-importance','map-exterior','map-frame','map-interior'] },
    { id: 'projections', number: 3, label: '3. PROIECȚII ȘI SISTEME DE COORDONATE', lessons: ['earth-to-map','projection-basics','projection-classification','projection-orthographic','projection-stereographic','projection-central','projection-nonperspective','projection-cylindrical','projection-conic','projection-pseudocylindrical','projection-circular','projection-derived'] },
    { id: 'methods', number: 4, label: '4. METODE DE REPREZENTARE', lessons: ['method-diagrams','method-choropleth','method-cartodiagram','method-signs','method-areas','method-qualitative','method-flows','method-isolines','method-dots','relief-models'] },
    { id: 'geospatial-data', label: '5. DATE GEOSPAȚIALE', lessons: ['geospatial-data'] },
    { id: 'analysis', label: '6. ANALIZA DATELOR GEOSPAȚIALE', lessons: ['analysis'] },
    { id: 'practice', label: '7. ATELIERE QGIS · PRACTICĂ', lessons: ['tutorials','T01','T02','T03','T04','T05','T06','T07','workflow'] },
    { id: 'challenges', label: 'PROVOCĂRI GIS · PRACTICĂ', lessons: ['challenges'] }
  ],
  lessons: [
    { id:'challenges', source_section:'', title:'Provocări GIS', short_title:'Provocări GIS', part:'Practică GIS', href:'challenges.html', source_pages:[], figures:[], content_types:['exercițiu'], interactive_components:['challenge-framework'], qgis_correspondence:true, modern_sources_status:'source-reviewed', status:'implemented', theme:'qgis', keywords:['școli','populație','servicii medicale','buffer','intersecție','proximitate','Rîșca','pantă','DEM','pierdere forestieră','raster','medicină de familie','forest loss'] },
    { id:'home', source_section:'', title:'Privire de ansamblu', short_title:'Acasă', part:'Introducere', href:'index.html', source_pages:[], figures:[], content_types:['concept'], interactive_components:['progress-overview'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'overview', keywords:['cartografie','manual','1974','istoric','digital'] },
    { id:'about', source_section:'', title:'Despre proiect', short_title:'Despre proiect', part:'Introducere', href:'about.html', source_pages:[], figures:[], content_types:['context istoric'], interactive_components:[], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'overview', keywords:['metodologie','sursă','reconstrucție'] },
    { id:'resources', source_section:'', title:'Resurse', short_title:'Resurse', part:'Introducere', href:'resources.html', source_pages:[], figures:[], content_types:['concept'], interactive_components:[], qgis_correspondence:false, modern_sources_status:'verified', status:'implemented', theme:'overview', keywords:['manual','qgis','epsg','crs','proiecții','reprezentare'] },
    { id:'earth-to-map', source_section:'', title:'De la Pământ la hartă', short_title:'De la Pământ la hartă', part:'Extensie contemporană', href:'projection-intro.html', source_pages:[], figures:[], content_types:['concept','exemplu','qgis'], interactive_components:['earth-model','flattening','distortion','routes','equal-earth','purpose'], qgis_correspondence:true, modern_sources_status:'verified', status:'implemented', theme:'proiectii', keywords:['Mercator','Equal Earth','geoid','elipsoid','datum','vertical datum','Marea Neagră 1975','loxodromă','ortodromă','deformare','conformă','echivalentă','A/RES/80/307'] },
    { id:'geospatial-data', source_section:'', title:'Date geospațiale', short_title:'Date geospațiale', part:'Extensie contemporană', href:'geospatial-data.html', source_pages:[], figures:[], content_types:['concept','exemplu','qgis'], interactive_components:['vector-raster','feature-table','raster-grid','resolution','vector-processing','raster-processing','model-choice'], qgis_correspondence:true, modern_sources_status:'verified', status:'implemented', theme:'date', keywords:['vector','raster','point','line','polygon','pixel','cell','resolution','GeoPackage','GeoJSON','Shapefile','GeoTIFF','COG','Clip','Buffer','Dissolve','Intersection','Spatial Join','Hillshade','Slope','Aspect','Raster Calculator','Reclassify','Zonal Statistics'] },
    { id:'analysis', source_section:'', title:'Analiza datelor geospațiale', part:'Sinteză contemporană', href:'analysis.html', source_pages:[], figures:[], keywords:['analiză','analiza datelor geospațiale','Clip','filtru','indicator','raster','interpretare'], status:'implemented' },
    { id:'tutorials', source_section:'', title:'Ateliere QGIS', part:'Practică', href:'tutorials/index.html', source_pages:[], figures:[], keywords:['tutorial','QGIS','GeoPackage','simbolizare','symbology','categorized','graduated','layout','processing'], status:'implemented' },
    { id:'T01', source_section:'', title:'T01 · Prima hartă tematică', part:'Ateliere QGIS', href:'tutorials/t01.html', source_pages:[], figures:[], keywords:['T01','școli','atribute','categorized','simbolizare','layout','GeoPackage'], status:'implemented' },
    { id:'T02', source_section:'', title:'T02 · Circumscripții și presiune educațională', part:'Ateliere QGIS', href:'tutorials/t02.html', source_pages:[], figures:[], keywords:['T02','circumscripții','indicator','graduated','expresii','poligoane'], status:'implemented' },
    { id:'T03', source_section:'', title:'T03 · Infrastructura medicală', part:'Ateliere QGIS', href:'tutorials/t03.html', source_pages:[], figures:[], keywords:['T03','medicină','spitale','simboluri','filtru','CT','RMN'], status:'implemented' },
    { id:'T04', source_section:'', title:'T04 · Baze sportive', part:'Ateliere QGIS', href:'tutorials/t04.html', source_pages:[], figures:[], keywords:['T04','baze sportive','stare','proprietate','categorized','filtru'], status:'implemented' },
    { id:'T05', source_section:'', title:'T05 · Populație și servicii publice', part:'Ateliere QGIS', href:'tutorials/t05.html', source_pages:[], figures:[], keywords:['T05','grid','CRS','EPSG:3844','EPSG:4326','Clip','populație','servicii'], status:'implemented' },
    { id:'T06', source_section:'', title:'T06 · Relief și pierdere forestieră', part:'Ateliere QGIS', href:'tutorials/t06.html', source_pages:[], figures:[], keywords:['T06','Suceava','raster','DEM','hillshade','forest loss','Clip Raster by Mask Layer'], status:'implemented' },
    { id:'T07', source_section:'', title:'T07 · Proximitate și overlay', part:'Ateliere QGIS', href:'tutorials/t07.html', source_pages:[], figures:[], keywords:['T07','Orașul Atlas','proximitate','overlay','buffer','dizolvare','intersecție','ponderare areală','Stereo 70'], status:'implemented' },
    { id:'workflow', source_section:'', title:'Fluxul de lucru în QGIS', part:'Practică', href:'workflow.html', source_pages:[], figures:[], keywords:['flux','QGIS','date','CRS','atribute','filtrare','processing','simbolizare','layout','export'], status:'implemented' },
    { id:'coordinates', source_section:'2.1', title:'Coordonatele geografice', short_title:'Coordonatele geografice', part:'Generalități', href:'coordinates.html', source_pages:[{printed:'19–21',pdf:'21–23'}], figures:[{number:'Fig. 10',page:20,caption:'Coordonatele geografice'}], content_types:['concept','figură','formulă','exercițiu','context istoric'], interactive_components:['globe','coordinate-converter','prime-meridian-table','quiz'], qgis_correspondence:true, modern_sources_status:'verified', status:'implemented', theme:'coordonate', keywords:['longitudine','latitudine','colatitudine','meridian origine','Greenwich','DMS'] },
    { id:'rectangular-coordinates', source_section:'', title:'Coordonatele rectangulare', short_title:'Coordonatele rectangulare', part:'Extensie contemporană', href:'lesson.html?id=rectangular-coordinates', source_pages:[], figures:[], content_types:['concept','exemplu','qgis'], interactive_components:['metric-grid','crs-catalogue','zone-selector','transform-lab'], qgis_correspondence:true, modern_sources_status:'verified', status:'implemented', theme:'coordonate', keywords:['coordonate rectangulare','easting','northing','CRS','EPSG','Stereo70','UTM','transformare'] },
    { id:'sphere', source_section:'2.2', title:'Sfera', short_title:'2.2 Sfera', part:'Generalități', href:'lesson.html?id=sphere', source_pages:[{printed:'22–28',pdf:'24–30'}], figures:[
      {number:'Fig. 11',page:22,caption:'Zonă sferică'},
      {number:'Fig. 13',page:24,caption:'Calota sferică'},
      {number:'Fig. 14',page:25,caption:'Trapezul sferic'},
      {number:'Fig. 15',page:25,caption:'Fusul sferic'},
      {number:'Fig. 16',page:26,caption:'Cercuri mari și mici pe sferă'}
    ], content_types:['concept','figură','formulă','exercițiu'], interactive_components:['spherical-geometry-lab'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'geometrie', keywords:['zonă sferică','calotă','trapez sferic','fus sferic','cerc mare','cerc mic'] },
    { id:'cylinder', source_section:'2.3', title:'Cilindrul', short_title:'2.3 Cilindrul', part:'Generalități', href:'lesson.html?id=cylinder', source_pages:[{printed:'28–29',pdf:'30–31'}], figures:[{number:'Fig. 17',page:28,caption:'Cilindrul'}], content_types:['concept','figură','formulă','exemplu'], interactive_components:['solid-lab'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'geometrie', keywords:['rază','înălțime','generatoare','suprafață laterală','volum'] },
    { id:'cone', source_section:'2.4', title:'Conul de rotație', short_title:'2.4 Conul de rotație', part:'Generalități', href:'lesson.html?id=cone', source_pages:[{printed:'29',pdf:'31'}], figures:[{number:'Fig. 18',page:29,caption:'Conul'}], content_types:['concept','figură','formulă','exemplu'], interactive_components:['solid-lab'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'geometrie', keywords:['con','rază','înălțime','generatoare','proiecții conice'] },
    { id:'ellipse', source_section:'2.5', title:'Elipsa', short_title:'2.5 Elipsa', part:'Generalități', href:'lesson.html?id=ellipse', source_pages:[{printed:'29–30',pdf:'31–32'}], figures:[{number:'Fig. 19',page:30,caption:'Construcția elipsei prin dreptunghi'}, {number:'Fig. 20',page:30,caption:'Construcția elipsei cu două cercuri'}], content_types:['concept','figură','exercițiu'], interactive_components:['ellipse-construction'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'geometrie', keywords:['elipsă','axe','focare','construcție','cercuri auxiliare'] },
    { id:'map-definition', source_section:'3', title:'Definiția hărții', short_title:'3. Definiția hărții', part:'Partea I · Capitolul I', href:'lesson.html?id=map-definition', source_pages:[{printed:'37',pdf:'39'}], figures:[], content_types:['concept','context istoric'], interactive_components:['map-plan-comparison'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'harta', keywords:['hartă','plan','scară','generalizare','proiecție'] },
    { id:'map-classification', source_section:'4', title:'Clasificarea hărților', short_title:'4. Clasificarea hărților', part:'Partea I · Capitolul I', href:'lesson.html?id=map-classification', source_pages:[{printed:'38–39',pdf:'40–41'}], figures:[], content_types:['concept','exemplu','context istoric'], interactive_components:['classification-explorer','scale-continuum'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'harta', keywords:['scară','conținut','teritoriu','destinație','culori','clasificare'] },
    { id:'map-importance', source_section:'5', title:'Importanța hărților', short_title:'5. Importanța hărților', part:'Partea I · Capitolul I', href:'lesson.html?id=map-importance', source_pages:[{printed:'40–41',pdf:'42–43'}], figures:[], content_types:['concept','context istoric'], interactive_components:['use-case-map'], qgis_correspondence:false, modern_sources_status:'pending', status:'implemented', theme:'harta', keywords:['învățământ','cercetare','transport','resurse','planificare'] },
    { id:'map-exterior', source_section:'6', title:'Elementele din exteriorul cadrului', short_title:'6. Exteriorul cadrului', part:'Partea I · Capitolul II', href:'lesson.html?id=map-exterior', source_pages:[{printed:'42–56',pdf:'44–58'}], figures:[], content_types:['concept','figură','exercițiu'], interactive_components:['map-anatomy'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'harta', keywords:['titlu','indicativ','scară','grafic de pantă','informații marginale'] },
    { id:'map-frame', source_section:'7', title:'Cadrul hărții', short_title:'7. Cadrul hărții', part:'Partea I · Capitolul II', href:'lesson.html?id=map-frame', source_pages:[{printed:'57–58',pdf:'59–60'}], figures:[{number:'Fig. 37',page:58,caption:'Cadrul hărții'}], content_types:['concept','figură','exercițiu'], interactive_components:['map-anatomy'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'harta', keywords:['cadru interior','cadru geografic','cadru ornamental','rețea geometrică'] },
    { id:'map-interior', source_section:'8', title:'Elementele din interiorul cadrului', short_title:'8. Interiorul cadrului', part:'Partea I · Capitolul II', href:'lesson.html?id=map-interior', source_pages:[{printed:'59–70',pdf:'61–72'}], figures:[{number:'Fig. 42',page:66,caption:'Reprezentarea formelor de relief prin curbe de nivel'}], content_types:['concept','figură','exercițiu'], interactive_components:['map-anatomy'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'harta', keywords:['caroiaj kilometric','planimetrie','altimetrie','curbe de nivel'] },
    { id:'projection-basics', source_section:'11', title:'Noțiuni privind sistemele de proiecție', short_title:'11. Generalități', part:'Partea a II-a · Capitolul IV', href:'lesson.html?id=projection-basics', source_pages:[{printed:'83–84',pdf:'85–86'}], figures:[], content_types:['concept','figură'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', keywords:['plan de proiecție','punct de perspectivă','rețea geografică','rețea cartografică'] },
    { id:'projection-classification', source_section:'12', title:'Clasificarea proiecțiilor cartografice', short_title:'12. Clasificarea proiecțiilor', part:'Partea a II-a · Capitolul IV', href:'lesson.html?id=projection-classification', source_pages:[{printed:'84–90',pdf:'86–92'}], figures:[], content_types:['concept','context istoric'], interactive_components:['projection-lab','projection-filters'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', keywords:['conforme','echivalente','afilactice','normale','transversale','oblice'] },
    { id:'projection-orthographic', source_section:'13', title:'Proiecțiile azimutale perspective ortografice', short_title:'13. Ortografice', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-orthographic', source_pages:[{printed:'91–100',pdf:'93–102'}], figures:[{number:'Fig. 64',page:95,caption:'Emisfera nordică în proiecția ortografică polară'}], content_types:['concept','figură','formulă'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'orthographic', keywords:['azimutală','perspectivă','ortografică','polară','ecuatorială','oblică'] },
    { id:'projection-stereographic', source_section:'14', title:'Proiecțiile azimutale perspective stereografice', short_title:'14. Stereografice', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-stereographic', source_pages:[{printed:'101–109',pdf:'103–111'}], figures:[{number:'Fig. 68',page:101,caption:'Principiul proiecției stereografice polare'}, {number:'Fig. 73',page:107,caption:'Emisfera estică în proiecția stereografică ecuatorială'}], content_types:['concept','figură','formulă'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'stereographic', keywords:['azimutală','stereografică','polară','ecuatorială','oblică'] },
    { id:'projection-central', source_section:'15', title:'Proiecțiile azimutale perspective centrale', short_title:'15. Centrale', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-central', source_pages:[{printed:'110–113',pdf:'112–115'}], figures:[{number:'Fig. 77',page:113,caption:'Rețeaua cartografică în proiecția centrală polară'}], content_types:['concept','figură','formulă'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'gnomonic', keywords:['centrală','gnomonică','azimutală','polară'] },
    { id:'projection-nonperspective', source_section:'16', title:'Proiecțiile azimutale neperspective', short_title:'16. Azimutale neperspective', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-nonperspective', source_pages:[{printed:'112–119',pdf:'114–121'}], figures:[], content_types:['concept','figură','formulă'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'postel', keywords:['Postel','Lambert','azimutală','neperspectivă'] },
    { id:'projection-cylindrical', source_section:'17', title:'Proiecțiile cilindrice', short_title:'17. Cilindrice', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-cylindrical', source_pages:[{printed:'120–132',pdf:'122–134'}], figures:[{number:'Fig. 83',page:120,caption:'Proiecția cilindrică pătratică'}, {number:'Fig. 89',page:132,caption:'Proiecția cilindrică Mercator'}], content_types:['concept','figură','formulă'], interactive_components:['projection-lab','projection-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'mercator', keywords:['cilindrică pătratică','Lambert','Mercator','Gali'] },
    { id:'projection-conic', source_section:'18', title:'Proiecțiile conice', short_title:'18. Conice', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-conic', source_pages:[{printed:'133–136',pdf:'135–138'}], figures:[{number:'Fig. 91',page:135,caption:'Proiecția conică a lui Ptolemeu'}], content_types:['concept','figură','formulă'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'conic-schematic', keywords:['conică','Ptolemeu','paralel tangent'] },
    { id:'projection-pseudocylindrical', source_section:'19', title:'Proiecțiile convenționale pseudocilindrice', short_title:'19. Pseudocilindrice', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-pseudocylindrical', source_pages:[{printed:'137–141',pdf:'139–143'}], figures:[{number:'Fig. 93',page:138,caption:'Construcția rețelei în proiecția Mollweide'}], content_types:['concept','figură','formulă'], interactive_components:['projection-lab','projection-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'mollweide', keywords:['Mollweide','Eckert','pseudocilindrică','trapeziformă'] },
    { id:'projection-circular', source_section:'20', title:'Proiecțiile convenționale circulare', short_title:'20. Circulare', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-circular', source_pages:[{printed:'142–147',pdf:'144–149'}], figures:[{number:'Fig. 96',page:144,caption:'Proiecția Grinten – construcție'}, {number:'Fig. 98',page:147,caption:'Proiecția globulară – construcție'}], content_types:['concept','figură'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'globular-schematic', keywords:['Grinten','globulară','sferică','circulară'] },
    { id:'projection-derived', source_section:'21', title:'Proiecțiile derivate', short_title:'21. Derivate', part:'Partea a II-a · Capitolul V', href:'lesson.html?id=projection-derived', source_pages:[{printed:'148–153',pdf:'150–155'}], figures:[{number:'Fig. 101',page:150,caption:'Proiecția stelată'}], content_types:['concept','figură'], interactive_components:['projection-lab'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'proiectii', projection_key:'star-schematic', keywords:['stelată','Postel','derivată'] },
    { id:'method-diagrams', source_section:'22.1', title:'Diagramele', short_title:'22.1 Diagrame', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-diagrams', source_pages:[{printed:'154–170',pdf:'156–172'}], figures:[{number:'Fig. 106',page:157,caption:'Stereogramă'}, {number:'Fig. 111',page:163,caption:'Diagramă prin sectoare circulare'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['method-studio','same-data-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'diagrams', keywords:['diagrame','benzi','sectoare','cercuri proporționale'] },
    { id:'method-choropleth', source_section:'22.2', title:'Cartograma', short_title:'22.2 Cartogramă', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-choropleth', source_pages:[{printed:'171',pdf:'173'}], figures:[{number:'Fig. 119',page:172,caption:'Cartogramă – producția globală industrială'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['choropleth-demo','same-data-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'choropleth', keywords:['cartogramă','fond','trepte','unități teritoriale','graduated'] },
    { id:'method-cartodiagram', source_section:'22.3', title:'Cartodiagrama', short_title:'22.3 Cartodiagramă', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-cartodiagram', source_pages:[{printed:'172–174',pdf:'174–176'}], figures:[{number:'Fig. 122',page:175,caption:'Cartodiagramă combinată cu cartogramă'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['proportional-symbol-demo','same-data-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'cartodiagram', keywords:['cartodiagramă','diagramă','structură','dinamică','simboluri proporționale'] },
    { id:'method-signs', source_section:'23.1', title:'Metoda semnelor', short_title:'23.1 Semne', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-signs', source_pages:[{printed:'174–176',pdf:'176–178'}], figures:[], content_types:['concept','figură','exemplu','qgis'], interactive_components:['proportional-symbol-demo'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'simbolizare', method_key:'signs', keywords:['semne geometrice','litere','artistice','simbolice','scară arbitrară'] },
    { id:'method-areas', source_section:'23.2', title:'Metoda arealelor', short_title:'23.2 Areale', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-areas', source_pages:[{printed:'176–178',pdf:'178–180'}], figures:[{number:'Fig. 126–127',page:178,caption:'Moduri de delimitare a arealelor'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['same-data-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'areas', keywords:['areal','limită precisă','limită schematică','hașură'] },
    { id:'method-qualitative', source_section:'23.3', title:'Metoda fondului calitativ', short_title:'23.3 Fond calitativ', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-qualitative', source_pages:[{printed:'178–181',pdf:'180–183'}], figures:[{number:'Fig. 130',page:181,caption:'Modele de hașuri'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['qualitative-demo','same-data-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'qualitative', keywords:['fond calitativ','hașuri','categorii','răspândire continuă'] },
    { id:'method-flows', source_section:'23.4', title:'Metoda liniilor de mișcare', short_title:'23.4 Linii de mișcare', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-flows', source_pages:[{printed:'181–184',pdf:'183–186'}], figures:[{number:'Fig. 133',page:182,caption:'Linii dinamice schematice'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['flow-demo'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'flows', keywords:['flux','mișcare','săgeți','linii dinamice'] },
    { id:'method-isolines', source_section:'23.5', title:'Metoda izoliniilor', short_title:'23.5 Izolinii', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-isolines', source_pages:[{printed:'184–185',pdf:'186–187'}], figures:[{number:'Fig. 135',page:184,caption:'Săgeți indicând evoluția unui meandru; începutul secțiunii despre izolinii'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['isoline-demo'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'isolines', keywords:['izolinie','interpolare','curbe de nivel','izoterme','izobare'] },
    { id:'method-dots', source_section:'23.6', title:'Metoda punctului', short_title:'23.6 Metoda punctului', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=method-dots', source_pages:[{printed:'186–188',pdf:'188–190'}], figures:[{number:'Fig. 138',page:187,caption:'Repartiția uniformă a punctelor'}, {number:'Fig. 139',page:188,caption:'Metoda punctului combinată cu cercuri proporționale'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['dot-demo','same-data-comparison'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'reprezentare', method_key:'dots', keywords:['punct','densitate','valoarea punctului','repartiție reală','repartiție uniformă'] },
    { id:'relief-models', source_section:'24', title:'Confecționarea machetelor de hărți în relief', short_title:'24. Machete de relief', part:'Partea a III-a · Capitolul VI', href:'lesson.html?id=relief-models', source_pages:[{printed:'187–189',pdf:'189–191'}], figures:[{number:'Fig. 140',page:189,caption:'Lanțete pentru modelat hărți în relief'}], content_types:['concept','figură','exemplu','qgis'], interactive_components:['terrain-demo'], qgis_correspondence:true, modern_sources_status:'pending', status:'implemented', theme:'relief', method_key:'relief', keywords:['machetă','relief','curbe de nivel','scară verticală','model digital al terenului'] }
  ],
  future: [
    {title:'Calitate și incertitudine',status:'Disponibil',href:'data-quality.html'},
    {title:'Terminologie bilingvă',status:'Disponibil',href:'glossary.html'},
    {title:'Cartografie web',status:'Extindere modernă planificată'}
  ]
};

const cartoLessonsById = Object.fromEntries(window.CARTO_CONTENT.lessons.map(lesson => [lesson.id, lesson]));
for (const lesson of window.CARTO_CONTENT.lessons) {
  if (!['analysis','tutorials','workflow'].includes(lesson.id) && !/^T0[1-7]$/.test(lesson.id)) continue;
  lesson.content_types ??= lesson.id==='analysis'?['concept','qgis']:['tutorial'];
  lesson.interactive_components ??= [];
  lesson.qgis_correspondence ??= true;
  lesson.modern_sources_status ??= 'source-reviewed';
  lesson.theme ??= 'qgis';
}
for (const group of window.CARTO_CONTENT.groups) {
  if (!group.number) continue;
  group.lessons.forEach((id, index) => {
    const lesson = cartoLessonsById[id];
    lesson.editorial_number = `${group.number}.${index + 1}`;
    lesson.editorial_part = group.label;
  });
}

// Local GIS laboratories reuse the central navigation and search registry.
(function(content){
  const records=[
    {id:'formats-interoperability',title:'Formate & interoperabilitate',href:'formats-interoperability.html',keywords:['format','interoperabilitate','Shapefile','GeoPackage','GeoJSON','FlatGeobuf','GeoParquet','GeoTIFF','COG','NetCDF','Zarr','chunk','slice','columnar','HTTP Range','Format Explorer']},
    {id:'topology',title:'Topologie',href:'topology.html',keywords:['topologie','relații spațiale','Touch','Overlap','Contains','Within','Cover','CoveredBy','Cross','Intersect','Disjoint','Equal','Geometry validity','Geometry Checker','Topology Checker','geometrie invalidă','self-intersection','Must be inside','Must contain','dangle','pseudo-node','gap','multipart','Must not overlap','Validate All','Validate Extent','Topological editing','reguli QGIS','target layer','reference layer','Găsește eroarea','Repară topologia','diagnostic','localizare','Snap la endpoint','checkpoint topologie']},
    {id:'raster-styling',title:'Raster Styling',href:'raster-styling.html',keywords:['Rîșca','raster continuu','raster tematic','DEM','Forest Loss','Singleband gray','Stretch to MinMax','Min / max','Cumulative count cut','Singleband pseudocolor','Color ramp','Hillshade','Multiply','Overlay','opacity']},
    {id:'gis-lab',title:'Laborator GIS',href:'gis-lab.html',keywords:['laborator','practică','Provocări GIS','stilizare']},
    {id:'styling-labeling',title:'Stilizare & etichetare',href:'styling-labeling.html',keywords:['stilizare','symbology','symbol layers','marker','casing','renderer','categorized','graduated','rule-based','data-defined','scară','QGIS','etichetare','labeling','placement','callout','buffer','mask','prioritate','obstacles','densitate','repară harta','ierarhie vizuală','teoria clasică','scrierea hărților','amplasarea denumirilor','Capitolul VII','hidronim']},
    {id:'transparency-blending',title:'Transparență & blending',href:'transparency-blending.html',keywords:['transparență','opacitate','opacity','composition','alpha','fill color','symbol opacity','layer opacity','group opacity','Render Layers as a Group','ordinea straturilor','blending','Multiply','Screen','Overlay','Soft light','Hard light','Dodge','Burn','Addition','Difference','Subtract','Mask Below','Masked By Below','hillshade','Repară compoziția']}
  ];
  records.forEach(item=>content.lessons.push({...item,short_title:item.title,source_section:'',part:'Laborator GIS',source_pages:[],figures:[],content_types:['exercițiu'],interactive_components:item.id==='formats-interoperability'?['formats-lab']:item.id==='topology'?['topology-lab']:item.id==='raster-styling'?['raster-styling-lab']:item.id==='styling-labeling'?['styling-lab','labeling-lab','repair-map']:item.id==='transparency-blending'?['transparency-lab','blending-lab']:[],qgis_correspondence:true,modern_sources_status:'source-reviewed',status:'implemented',theme:'qgis'}));
  const practical=content.groups.find(group=>group.id==='challenges');
  if(practical){practical.id='gis-lab';practical.label='LABORATOR GIS';practical.lessons=['gis-lab','styling-labeling','transparency-blending','raster-styling','topology','formats-interoperability',...practical.lessons];}
  else content.groups.push({id:'gis-lab',label:'LABORATOR GIS',lessons:['gis-lab','styling-labeling','transparency-blending','raster-styling','topology','formats-interoperability']});
})(window.CARTO_CONTENT);

// Optional learning route; the seven chapters keep their existing numbering.
(function(content){
  content.lessons.push({id:'map-diagnostics',title:'Ce este greșit în această hartă?',short_title:'Diagnostic de hartă',href:'map-diagnostics.html',part:'Laborator GIS',source_section:'',source_pages:[],figures:[],content_types:['concept','exercițiu','qgis'],interactive_components:['map-diagnostics','comparison-core'],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'qgis',keywords:['diagnostic cartografic','grade metri','Set Layer CRS','Web Mercator măsurare','prea multe clase','total rată','simboluri proporționale','legendă','coliziuni etichete','proveniență','NULL zero','Clip populație','cauzalitate','NoData zero','resampling categorial','topologie overlap','topologie gap','blending']});
  content.groups.find(g=>g.id==='gis-lab').lessons.push('map-diagnostics');
  content.lessons.push({id:'classification-lab',title:'Aceleași date, hărți diferite',short_title:'Aceleași date, hărți diferite',href:'classification-lab.html',part:'Metode de reprezentare',source_section:'',source_pages:[],figures:[],content_types:['concept','exercițiu','qgis'],interactive_components:['classification-lab','comparison-core'],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'reprezentare',keywords:['Equal Interval','Quantile','Jenks','Natural Breaks','clasificare','număr de clase','valori absolute','rate','normalizare','paletă secvențială','paletă divergentă']});
  content.groups.find(g=>g.id==='methods').lessons.push('classification-lab');
  const styling=content.lessons.find(l=>l.id==='styling-labeling');styling.keywords.push('Map Design Studio','coliziuni etichete');styling.interactive_components.push('map-design-studio');
  content.lessons.push({id:'projection-crs-lab',title:'Laborator Proiecții & CRS',short_title:'Laborator Proiecții & CRS',href:'projection-crs-lab.html',part:'Proiecții & CRS',source_section:'',source_pages:[],figures:[],content_types:['concept','exercițiu','qgis'],interactive_components:['projection-crs-lab','comparison-core'],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'proiectii',keywords:['CRS','proiecție','EPSG:4326','EPSG:3857','EPSG:3844','UTM','distanță geodezică','arie','datum','Set Layer CRS','reproiectare']});
  content.groups.find(g=>g.id==='projections').lessons.push('projection-crs-lab');
})(window.CARTO_CONTENT);

// Optional learning route; the seven chapters keep their existing numbering.
(function(content) {
  const additions=[
    {id:'learning-path',title:'Parcurs recomandat',href:'learning-path.html',keywords:['începător','intermediar','avansat','competențe','prerechizite','parcurs']},
    {id:'data-quality',title:'Calitatea și incertitudinea datelor geospațiale',href:'data-quality.html',keywords:['acuratețe','precizie','rezoluție','incertitudine','completitudine','NoData','NULL','lineage','provenance','metadate','calitate']},
    {id:'glossary',title:'Glosar RO–EN',href:'glossary.html',keywords:['glosar','terminologie','română','engleză','QGIS']},
    {id:'final-project',title:'Proiect final integrator',href:'final-project.html',keywords:['proiect final','întrebare spațială','autoevaluare','reproductibilitate','avansat']}
  ];
  content.groups.splice(1,0,{id:'learning',label:'PARCURS ȘI CONSOLIDARE',lessons:additions.map(item=>item.id)});
  for(const item of additions)content.lessons.push({...item,short_title:item.title,source_section:'',part:'Parcurs și consolidare',source_pages:[],figures:[],content_types:['concept','exercițiu'],interactive_components:[],qgis_correspondence:true,modern_sources_status:'source-reviewed',status:'implemented',theme:'învățare'});
})(window.CARTO_CONTENT);

// Discovery metadata belongs to the existing inventory; levels remain in CARTO_LEARNING.
(function(content) {
  const byId=new Map(content.lessons.map(lesson=>[lesson.id,lesson]));
  const describe=(id,experience)=>{byId.get(id).companion=experience;};
  describe('projection-crs-lab',{title:'Proiecții & CRS',category:'Laborator interactiv',description:'Compară sisteme de coordonate, distanțe și suprafețe și observă cum alegerea CRS influențează măsurarea și reprezentarea.',contexts:['rectangular-coordinates','earth-to-map','projection-basics']});
  describe('classification-lab',{category:'Laborator interactiv',description:'Experimentează cu metode de clasificare, numărul de clase, valori absolute și rate și observă cum se schimbă mesajul hărții.',contexts:['method-choropleth']});
  describe('styling-labeling',{title:'Map Design Studio',href:'styling-labeling.html#map-design-studio',category:'Studio interactiv',description:'Explorează ierarhia vizuală, simbolurile, etichetarea, densitatea informației și compromisurile de design.',contextDescription:'Experimentează cu o ierarhie vizuală potrivită scopului, fără să ascunzi contextul.',contexts:['styling-labeling']});
  describe('map-diagnostics',{category:'Laborator de diagnostic',description:'Diagnostichează 18 probleme și riscuri cartografice și GIS, de la CRS și clasificare până la raster, topologie și blending.',contexts:['gis-lab','data-quality','topology','raster-styling','transparency-blending']});
  describe('challenges',{category:'Provocări pe date reale',description:'Aplică operații vector și raster în Sectorul 1 și Rîșca; verifică rezultatul și limitele interpretării.'});
  describe('raster-styling',{category:'Laborator raster',description:'Compară stilizarea unui DEM și a pierderii forestiere, hillshade și legenda valorilor.'});
  describe('topology',{category:'Laborator vector',description:'Identifică relații, verifică reguli și repară probleme topologice în scenele existente.'});
  describe('transparency-blending',{category:'Laborator de compoziție',description:'Separă opacitatea de blending și compară efectele ordinii straturilor.'});
  describe('formats-interoperability',{category:'Experimente ghidate',description:'Compară organizarea formatelor și a serviciilor și alege accesul potrivit scenariului.'});
  content.companion={primary:['projection-crs-lab','classification-lab','styling-labeling','map-diagnostics'],secondary:['challenges','raster-styling','topology','transparency-blending','formats-interoperability']};
  content.lessons.push({id:'digital-companion',title:'Explorează interactiv',short_title:'Explorează interactiv',description:'Un spațiu pentru experimentare, comparație și diagnostic, complementar capitolelor teoretice și atelierelor QGIS.',href:'digital-companion.html',part:'Introducere',source_section:'',source_pages:[],figures:[],content_types:['concept'],interactive_components:[],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'qgis',keywords:['digital companion','laboratoare','experimente','experiențe interactive']});
  content.groups.find(g=>g.id==='intro').lessons.push('digital-companion');
  for(const [id,keywords] of Object.entries({'projection-crs-lab':['proiecții interactive'],'classification-lab':['clasificare interactivă'],'map-diagnostics':['diagnostic hartă'],'challenges':['challenge']}))byId.get(id).keywords.push(...keywords);
  const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

})(window.CARTO_CONTENT);

// Stable v3 IDs extend existing canonical destinations; no duplicate lesson entries.
for(const [id,lab] of Object.entries({"projection-crs-lab":"L03","formats-interoperability":"L10","data-quality":"L13"}))window.CARTO_CONTENT.lessons.find(l=>l.id===id).lab_id=lab;

// P02 adds destinations to their academic chapter; legacy URLs remain stable.
for(const [id,title,lab,group,description,keywords] of [
  ['measurement-lab','Măsurători geospațiale','L04','projections','Editează geometrii și compară lungimi, perimetre și arii plane cu măsurarea elipsoidală.',['măsurători','perimetru','arie','geodezic','gaură','measurement']],
  ['gis-calculator','Calculator GIS','L20','analysis','Calculează expresii pe rastere sintetice și pe atribute; inspectează AST, NULL, NoData și rezultatele.',['calculator','raster calculator','field calculator','CASE WHEN','expresii','densitate','NULL','NoData']]
]){
  window.CARTO_CONTENT.lessons.push({id,title,short_title:title,lab_id:lab,href:id+'.html',part:group==='projections'?'Proiecții & CRS':'Analiză geospațială',source_section:'',source_pages:[],figures:[],keywords,content_types:['concept','exercițiu'],interactive_components:[id],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'qgis',companion:{category:'Laborator v3 · '+lab,description,contexts:[]}});
  window.CARTO_CONTENT.groups.find(g=>g.id===group).lessons.push(id);
}
window.CARTO_CONTENT.lessons.find(l=>l.id==='topology').lab_id='L09';
window.CARTO_CONTENT.companion.packages=['measurement-lab','topology','gis-calculator'];

// P03 reuses existing destinations; only Scale & Resolution needs a new route.
window.CARTO_CONTENT.lessons.push({id:'scale-resolution',title:'Scară și rezoluție',short_title:'Scară și rezoluție',lab_id:'L01',href:'scale-resolution.html',part:'Harta',source_section:'',source_pages:[],figures:[],keywords:['scară','rezoluție','DPI','agregare','scale','resolution'],content_types:['concept','exercițiu'],interactive_components:['scale-resolution'],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'harta',companion:{category:'Laborator v3 · L01',description:'Compară scara, rezoluția raster și tiparul pe modele sintetice.',contexts:['map-classification']}});
window.CARTO_CONTENT.groups.find(g=>g.id==='map').lessons.push('scale-resolution');
for(const [id,lab] of Object.entries({'classification-lab':'L05','raster-styling':'L11','analysis':'L14'}))window.CARTO_CONTENT.lessons.find(l=>l.id===id).lab_id=lab;
window.CARTO_CONTENT.companion.p03=['scale-resolution','classification-lab','raster-styling','analysis'];
// P04 uses one destination per stable laboratory identity.
for(const [id,lab,title,group,keywords] of [
  ['generalization-lab','L02','Generalizare cartografică','map',['generalizare','simplificare','Douglas–Peucker','agregare','deplasare']],
  ['thematic-methods','L06','Metode tematice interactive','methods',['coropletă','cercuri proporționale','fluxuri','puncte','izolinii','cartodiagrame']],
  ['raster-analysis','L15','Analiză raster','analysis',['raster analysis','Raster Calculator','prag','NoData','Forest Loss','2013','2014','mască']]
]){
  window.CARTO_CONTENT.lessons.push({id,lab_id:lab,title,short_title:title,href:id+'.html',part:group==='map'?'Harta':group==='methods'?'Metode de reprezentare':'Analiză geospațială',source_section:'',source_pages:[],figures:[],keywords,content_types:['concept','exercițiu'],interactive_components:[id],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'qgis'});
  window.CARTO_CONTENT.groups.find(g=>g.id===group).lessons.push(id);
}
window.CARTO_CONTENT.companion.p04=['generalization-lab','thematic-methods','raster-analysis'];

// P05 extends the existing L07 destination; two new analytical destinations.
window.CARTO_CONTENT.lessons.find(l=>l.id==='styling-labeling').lab_id='L07';
for(const [id,lab,title,keywords] of [
  ['spatial-statistics','L16','Statistici spațiale și MAUP',['Moran','MAUP','autocorelație','agregare','ponderi','densitate','zoning']],
  ['network-accessibility','L17','Rețele și accesibilitate',['Dijkstra','rețea','traseu minim','network','service area','accesibilitate']]
]){
  window.CARTO_CONTENT.lessons.push({id,lab_id:lab,title,short_title:title,href:id+'.html',part:'Analiză geospațială',source_section:'',source_pages:[],figures:[],keywords,content_types:['concept','exercițiu'],interactive_components:[id],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'qgis'});
  window.CARTO_CONTENT.groups.find(g=>g.id==='analysis').lessons.push(id);
}
window.CARTO_CONTENT.companion.p05=['styling-labeling','spatial-statistics','network-accessibility'];

// P06 preserves L08's stable destination and adds one compatible synthetic decision lab.
window.CARTO_CONTENT.lessons.find(l=>l.id==='map-diagnostics').lab_id='L08';
window.CARTO_CONTENT.lessons.push({id:'spatial-decision',lab_id:'L18',title:'Decizie spațială multicriterială',short_title:'Decizie spațială',href:'spatial-decision.html',part:'Analiză geospațială',source_section:'',source_pages:[],figures:[],keywords:['decizie','multicriterial','normalizare','ponderi','sensibilitate','WLC','suitability','constraints'],content_types:['concept','exercițiu'],interactive_components:['spatial-decision'],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'qgis'});
window.CARTO_CONTENT.groups.find(g=>g.id==='analysis').lessons.push('spatial-decision');
window.CARTO_CONTENT.companion.p06=['map-diagnostics','spatial-decision'];

// P07: one stable destination for each external laboratory; both belong to geospatial data.
for(const [id,lab,title,keywords,description] of [
 ['zarr-cloud-data','L12','Zarr Cloud Data Lab',['Zarr','chunk','ANM','EOCube','sharding','cub temporal','cloud'],'Explorează un snapshot offline, agregări și costurile modelate ale accesului la chunks.'],
 ['georeferencing-lab','L19','Laborator de georeferențiere',['georeferențiere','georeferencing','GCP','RMSE','Stereo 70','PNG','world file'],'Georeferențiază două hărți fictive Stereo 70 și verifică independent rezultatul.']
]){window.CARTO_CONTENT.lessons.push({id,lab_id:lab,title,short_title:title,href:id+'.html',part:'Date geospațiale',source_section:'',source_pages:[],figures:[],keywords,content_types:['concept','exercițiu'],interactive_components:[id],qgis_correspondence:true,modern_sources_status:'verified',status:'implemented',theme:'date',companion:{category:'Laborator v3 · '+lab,description,contexts:['geospatial-data']}});window.CARTO_CONTENT.groups.find(g=>g.id==='geospatial-data').lessons.push(id);}
window.CARTO_CONTENT.companion.p07=['zarr-cloud-data','georeferencing-lab'];
/* v4 organization: identity stays in lessons; these lists contain IDs only.
 * P02–P07 records and adapters above retain their dependency order.
 */
(function(content) {
  const previous = content.groups;
  const chapters = previous.filter(g => ['fundamentals','map','projections','methods','geospatial-data','analysis','practice'].includes(g.id));
  const labs = {
    fundamentals: [], map:['L01','L02'], projections:['L03','L04'],
    methods:['L05','L06','L07','L08','L11'],
    'geospatial-data':['L09','L10','L12','L13','L19'],
    analysis:['L15','L16','L17','L18','L20'], practice:[]
  };
  const byId = new Map(content.lessons.map(l=>[l.id,l]));
  const labId = code => content.lessons.find(l=>l.lab_id===code).id;
  chapters.forEach((group,index)=>{
    group.number=index+1;group.kind='chapter';
    const theory=content.lessons.filter(l=>l.editorial_number?.startsWith((index+1)+'.')).sort((a,b)=>Number(a.editorial_number.split('.')[1])-Number(b.editorial_number.split('.')[1])).map(l=>l.id);
    group.lessons = index<4 ? theory : index===4 ? ['geospatial-data'] : index===5 ? ['analysis'] : ['tutorials','workflow','T01','T02','T03','T04','T05','T06','T07','final-project'];
    if(group.id==='methods')group.lessons.push('transparency-blending');
    group.laboratories=labs[group.id].map(labId);group.lessons.push(...group.laboratories);
    if(group.id==='analysis')group.lessons.push('challenges');
    group.anchor='capitol-'+group.number;
  });
  content.groups=[
    {id:'orientation',kind:'orientation',label:'Orientare',lessons:['learning-path','digital-companion']},
    ...chapters,
    {id:'reference',kind:'reference',label:'Referințe',lessons:['glossary','resources','about']}
  ];
  for(const lesson of content.lessons){
    const group=content.groups.find(g=>g.lessons.includes(lesson.id));
    lesson.source_part=lesson.part;
    lesson.canonicalSection=group?.id||null;
    lesson.navigationOrder=group?.lessons.indexOf(lesson.id)??null;
    lesson.kind=lesson.lab_id?(lesson.id==='analysis'?'mixed':'laboratory'):/^T0[1-7]$/.test(lesson.id)?'workshop':lesson.editorial_number||lesson.id==='geospatial-data'?'lesson':lesson.id==='final-project'?'project':lesson.id==='workflow'||lesson.id==='transparency-blending'?'extension':lesson.id==='challenges'?'collection':'reference';
    lesson.thematicLabel=group?.label||'Orientare';
    lesson.editorial_part=group?.kind==='chapter'?group.label:undefined;
    if(lesson.companion?.category?.startsWith('Laborator v3'))lesson.companion.category='Laborator interactiv';
  }
  byId.get('gis-lab').canonical_id='digital-companion';
  byId.get('digital-companion').title='Catalogul laboratoarelor';
  byId.get('digital-companion').short_title='Catalogul laboratoarelor';
  byId.get('digital-companion').keywords.push('Laborator GIS');
  byId.get('digital-companion').description='Cele 20 de laboratoare din browser, organizate după temă și dificultate; nu necesită instalarea QGIS.';
  content.chapters=chapters;
  content.canonicalId=id=>byId.get(id)?.canonical_id||id;
  content.resourceEyebrow=id=>{const lesson=byId.get(content.canonicalId(id));return [lesson?.thematicLabel,lesson?.lab_id&&'Laborator '+lesson.lab_id].filter(Boolean).join(' · ');};
  content.contextualEyebrow=(id,label)=>{
    if(!/DIGITAL COMPANION|^CONSOLIDARE · ÎNVĂȚARE ȘI APLICARE|^LABORATOR GIS\b|^Laboratoare v3\b|^P0[2-7]\b/i.test(label))return label;
    const suffix=label.startsWith('LABORATOR GIS')?label.split(' · ').slice(1).filter(part=>!/^QGIS\b/.test(part)).join(' · '):label.includes('MAP DESIGN STUDIO')?'Map Design Studio':'';
    return [content.resourceEyebrow(id),suffix].filter(Boolean).join(' · ');
  };
  content.chapterFor=id=>chapters.find(g=>g.id===byId.get(content.canonicalId(id))?.canonicalSection);
  content.resourceLabel=id=>{const l=byId.get(id);return [l.lab_id||l.editorial_number,l.title].filter(Boolean).join(' · ');};
  const escape=text=>String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  content.navigationMarkup=({prefix='',currentId=''}={})=>{
    currentId=content.canonicalId(currentId);
    const item=id=>`<a class="nav-item${id===currentId?' active':''}" href="${escape(prefix+byId.get(id).href)}"${id===currentId?' aria-current="page"':''}>${escape(content.resourceLabel(id))}</a>`;
    return content.groups.map(group=>{
      if(group.kind!=='chapter')return `<div class="nav-links" aria-label="${escape(group.label)}"><p class="nav-section-label">${escape(group.label)}</p>${group.lessons.map(item).join('')}</div>`;
      const families=group.id==='projections'?group.lessons.filter(id=>Number(byId.get(id).editorial_number?.split('.')[1])>=4&&byId.get(id).editorial_number?.startsWith('3.')):[];
      let familyPrinted=false,labPrinted=false;
      const body=group.lessons.map(id=>{
        if(families.includes(id)){
          if(familyPrinted)return '';familyPrinted=true;
          return `<details class="nav-subgroup" data-nav-key="projection-families"${families.includes(currentId)?' open':''}><summary>Familii de proiecții — Aprofundare matematică</summary>${families.map(item).join('')}</details>`;
        }
        const separator=group.laboratories.includes(id)&&!labPrinted;
        if(separator)labPrinted=true;
        return (separator?'<p class="nav-section-label">Laboratoare</p>':'')+item(id);
      }).join('');
      return `<details class="nav-group" data-nav-key="${group.id}"${group.lessons.includes(currentId)?' open':''}><summary>${escape(group.label)}</summary>${body}</details>`;
    }).join('');
  };
  content.breadcrumbMarkup=(id,prefix='')=>{
    const canonical=content.canonicalId(id),lesson=byId.get(canonical),group=content.groups.find(g=>g.id===lesson?.canonicalSection);
    if(!lesson)return '';
    return `<nav class="lesson-breadcrumb" aria-label="Poziție în platformă"><a href="${prefix}index.html">Explorare geospațială</a>${group?` <span aria-hidden="true">→</span> ${group.anchor?`<a href="${prefix}index.html#${group.anchor}">${escape(group.label)}</a>`:escape(group.label)}`:''} <span aria-hidden="true">→</span> <span aria-current="page">${escape(content.resourceLabel(canonical))}</span></nav>`;
  };
  content.chapterContinuation=id=>{
    const group=content.chapterFor(id);if(!group)return null;
    const index=group.lessons.indexOf(id),next=group.lessons[index+1];
    if(next)return {id:next,label:'Următoarea resursă din capitol'};
    const following=chapters[chapters.indexOf(group)+1];
    return following?{id:following.lessons[0],label:'Explorează capitolul următor'}:null;
  };
})(window.CARTO_CONTENT);
