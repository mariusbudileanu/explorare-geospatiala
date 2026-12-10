/* User-facing notes for the calculated and conceptual examples already in the projection lab. */
(function (root) {
  'use strict';
  const polar = '<p>Pe sferă, <var>R</var> este raza, <var>φ</var> este latitudinea, <var>λ</var> diferența de longitudine față de meridianul central, iar <var>ρ</var> este distanța pe plan față de pol. În formule, unghiurile sunt în radiani. Motorul folosește <var>R</var> = 1 și normalizează <var>λ</var> între −180° inclusiv și 180° exclusiv. În SVG, axa verticală este orientată în jos: <var>x</var> = −<var>ρ</var> sin <var>λ</var>, <var>y</var> = −<var>ρ</var> cos <var>λ</var>. Meridianul central pornește în sus, iar estul este în sens antiorar.</p>';
  const planar = '<p>Pentru rețelele pe sferă, <var>R</var> este raza, <var>φ</var> latitudinea și <var>λ</var> diferența de longitudine față de meridianul central. Unghiurile din formule sunt în radiani, iar <var>x</var> și <var>y</var> au unitatea lui <var>R</var>. Motorul folosește raza unitară și schimbă semnul lui <var>y</var> pentru axa SVG orientată în jos.</p>';
  const notes = {
    classification: {
      title:'Clasifică după criterii diferite',
      paragraphs:`<ul>
        <li><strong>Familia.</strong> Azimutală pe un plan, cilindrică, conică sau convențională, construită prin alte reguli. Familia descrie organizarea rețelei.</li>
        <li><strong>Aspectul.</strong> Poziția formei auxiliare față de axa Pământului. La cilindru, axele coincid în aspect normal, sunt perpendiculare în aspect transversal și înclinate în aspect oblic. Pentru un plan azimutal, centrul poate fi polar, ecuatorial sau oblic.</li>
        <li><strong>Contactul.</strong> În schema tangentă, forma auxiliară atinge modelul. În schema secantă, îl intersectează. Paralelele sau liniile standard se identifică din definiția proiecției.</li>
        <li><strong>Construcția.</strong> Proiecțiile de perspectivă au un punct de vedere geometric (la infinit, pe sferă sau în centru, după caz). Cele neperspective sunt definite printr-o regulă matematică fără această construcție optică.</li>
        <li><strong>Proprietatea.</strong> Conforme: păstrează unghiurile local. Echivalente: păstrează ariile. Echidistante: păstrează distanțe numai pe liniile sau față de punctele specificate. Afilactice: acceptă compromisuri între deformări. În toate cazurile, verifică ce se deformează la distanță de liniile sau punctele de referință.</li>
      </ul><p>Compară Mercator și cilindrica Lambert. Ambele au familie cilindrică și aspect normal. Mercator păstrează unghiurile locale, iar Lambert păstrează ariile. Cercurile mici de test ilustrează schimbarea formei. Panourile se încadrează independent, așa că dimensiunea lor pe ecran nu măsoară factorul de arie între proiecții.</p>`
    },
    orthographic: {
      title:'Ortografică polară · o emisferă văzută de la distanță',
      paragraphs:`<p>Razele paralele proiectează emisfera vizibilă pe planul tangent la Polul Nord. Ecuatorul formează orizontul. De-a lungul unei paralele, lungimea se păstrează în aspect polar. Distanțele în direcție radială se comprimă spre margine, iar ariile sunt deformate.</p>
      <p class="formula-card">ρ = <var>R</var> cos <var>φ</var>, pentru 0 ≤ <var>φ</var> ≤ π/2.</p>${polar}
      <p>În laborator, fixează meridianul central la 0° și reperul la 60° N. Reperul se află pe meridianul central la ρ/<var>R</var> = 0,500, la jumătate din raza orizontului. La ecuator ajunge pe contur.</p>`
    },
    stereographic: {
      title:'Stereografică polară · unghiuri locale, arii variabile',
      paragraphs:`<p>Razele pornesc de la Polul Sud către planul tangent la Polul Nord. Proiecția este conformă: direcțiile se întâlnesc local la aceleași unghiuri. Scara crește spre exterior, astfel că ariile nu se păstrează. Polul opus centrului nu are imagine finită.</p>
      <p class="formula-card"><var>c</var> = π/2 − <var>φ</var>, ρ = 2<var>R</var> tan(<var>c</var>/2), cu <var>c</var> distanța unghiulară față de pol.</p>${polar}
      <p>Modelul afișează numai latitudinile de la 0° la 90° N. La 60° N, ρ/<var>R</var> ≈ 0,536. Compară cu 0,500 în ortografică folosind coordonatele normalizate; cele două imagini se potrivesc separat în panourile lor.</p>`
    },
    central: {
      title:'Centrală polară · marile cercuri devin drepte',
      paragraphs:`<p>Razele ies din centrul sferei către planul tangent la Polul Nord. Planul oricărui cerc mare trece prin centrul sferei, iar intersecția lui cu planul hărții este o dreaptă. Proprietatea permite trasarea unui arc de cerc mare vizibil. Distanțele, ariile și unghiurile locale se deformează în general.</p>
      <p class="formula-card">ρ = <var>R</var> tan(π/2 − <var>φ</var>), pentru 0 &lt; <var>φ</var> ≤ π/2.</p>${polar}
      <p>Reperul de la 60° N are ρ/<var>R</var> ≈ 0,577. Când scazi latitudinea spre ecuator, raza tinde la infinit. Limita la 15° N în desen menține rețeaua în cadru și lasă ecuatorul în afara imaginii.</p>`
    },
    nonperspective: {
      title:'Postel și Lambert azimutală · distanță ori arie',
      paragraphs:`<p>Aici, <var>c</var> = π/2 − <var>φ</var> este distanța unghiulară față de Polul Nord. Cele două reguli pun punctele pe aceeași direcție radială, la distanțe diferite.</p>
      <ul><li><strong>Postel.</strong> ρ = <var>R</var><var>c</var>. Păstrează distanța de la centru la punct. În afara centrului, scara de-a lungul paralelelor crește.</li>
      <li><strong>Lambert azimutală.</strong> ρ = 2<var>R</var> sin(<var>c</var>/2). Păstrează aria. Scara radială scade, iar cea de-a lungul paralelelor crește, deformând forma.</li></ul>${polar}
      <p>Compară la 60° N: ρ/<var>R</var> ≈ 0,524 în Postel și 0,518 în Lambert. În ambele cazuri desenul se oprește la 75° S. Polul opus are direcție radială nedefinită.</p>`
    },
    cylindrical: {
      title:'Cilindrice normale · unde se păstrează scara',
      paragraphs:`<p>Meridianele sunt verticale și echidistante. Felul în care se distribuie paralelele schimbă distorsiunile.</p>
      <ul><li><strong>Pătratică.</strong> <var>x</var> = <var>Rλ</var>, <var>y</var> = <var>Rφ</var>. Distanțele sunt corecte pe meridiane și de-a lungul ecuatorului. Forma și aria se deformează spre poli.</li>
      <li><strong>Lambert cilindrică.</strong> <var>x</var> = <var>Rλ</var>, <var>y</var> = <var>R</var> sin <var>φ</var>. Conservă ariile. Paralelele se îndesesc spre poli, unde deformarea formei crește.</li>
      <li><strong>Mercator sferică.</strong> <var>x</var> = <var>Rλ</var>, <var>y</var> = <var>R</var> ln tan(π/4 + <var>φ</var>/2). Conservă unghiurile local. La 60° N, factorul liniar este sec 60° = 2, iar factorul local de arie este 4. Polii nu au coordonate finite. Vizualizarea se oprește la ±80°.</li>
      <li><strong>Gall stereografică.</strong> <var>x</var> = <var>Rλ</var>/√2, <var>y</var> = <var>R</var>(1 + 1/√2) tan(<var>φ</var>/2). Are scară adevărată la ±45°, cu deformări de formă și arie în rest. Vizualizarea se oprește la ±80°.</li></ul>${planar}
      <p>În comparație, alege Mercator și Lambert cilindrică. La aceeași latitudine de 60° N, <var>y</var>/<var>R</var> ≈ 1,317 la Mercator și 0,866 la Lambert. Sunt coordonate sferice normalizate. Pentru măsurători în sisteme de referință folosește <a href="projection-crs-lab.html#v3-L03">L03 · Proiecții și CRS</a>.</p>`
    },
    conic: {
      title:'Conica lui Ptolemeu · recunoaște familia în schemă',
      paragraphs:`<p>Meridianele unei rețele conice normale sunt drepte convergente spre vârful comun. Paralelele sunt arce de cerc concentrice. Proiecțiile conice pot avea o paralelă standard în cazul tangent sau două în cazul secant. Proprietatea depinde de metodă: conica simplă păstrează distanțele pe meridiane, Lambert conformă păstrează unghiurile local, iar Albers păstrează ariile.</p>
      <p>În demonstrație, exemplul Ptolemeu este o schemă conceptuală. Urmărește cele trei arce la razele 90, 165 și 240 unități SVG, toate măsurate din același vârf. Sunt dimensiuni ale desenului, fără corespondență cu latitudini sau distanțe pe teren.</p>`
    },
    pseudocylindrical: {
      title:'Mollweide calculată și Eckert trapeziformă conceptuală',
      paragraphs:`<p>În rețelele pseudocilindrice din lecție, paralelele sunt drepte orizontale, iar meridianul central este drept. Meridianele laterale au forme diferite. Mollweide păstrează ariile, în timp ce unghiurile și formele se deformează, mai ales la periferie.</p>
      <p class="formula-card">Unghiul auxiliar <var>θ</var> rezolvă 2<var>θ</var> + sin(2<var>θ</var>) = π sin <var>φ</var>. Apoi <var>x</var> = (2√2/π)<var>Rλ</var> cos <var>θ</var>, <var>y</var> = √2<var>R</var> sin <var>θ</var>. La poli, <var>x</var> = 0 și <var>y</var> = ±√2<var>R</var>.</p>${planar}
      <p>La ecuator și diferența de longitudine de 90°, <var>x</var>/<var>R</var> = ±√2 în funcție de direcție, iar <var>y</var> = 0. Compară cu exemplul Eckert I/II: schema trapeziformă are meridiane frânte la ecuator și poli reprezentați prin segmente. Desenul comun nu distinge proprietățile variantelor I și II.</p>`
    },
    circular: {
      title:'Van der Grinten I și globulara · două construcții circulare',
      paragraphs:`<p>Van der Grinten I reprezintă globul întreg în cerc. Este o proiecție de compromis, cu exagerarea ariilor spre poli. Globulara ilustrează construcția unei emisfere. Axele drepte și conturul circular apar în ambele schițe, dar diviziunile de pe margine și arcele paralelelor sunt diferite.</p>
      <p>Comută între „Globulară” și „Grinten”. Găsește ecuatorul orizontal și meridianul central vertical. Ele sunt diametre ale aceluiași contur SVG cu raza de 170 unități. Aici raza caracterizează desenul și nu permite măsurători geografice sau compararea ariilor.</p>`
    },
    derived: {
      title:'Proiecții derivate · decuparea în lobi',
      paragraphs:`<p>O reprezentare întreruptă împarte globul în regiuni, fiecare cu propria orientare. Poziția tăieturilor schimbă continuitatea hărții. Proprietățile în interiorul lobilor depind de metoda folosită. Distanțele dintre puncte din lobi diferiți nu se citesc traversând o întrerupere a hărții.</p>
      <p>Exemplul stelat din manual pornește de la <a href="lesson.html?id=projection-nonperspective#model-proiectie">Postel polară</a>. Schița din laborator arată zece vârfuri și două cercuri centrate în același punct. Ea ilustrează ideea de lobi, fără puncte geografice proiectate sau proprietăți măsurabile pe conturul stelat. În Postel, separat, distanța de la pol este <var>R</var>(π/2 − <var>φ</var>).</p>`
    }
  };
  root.CARTO_PROJECTION_LESSONS = id => {
    const note = notes[id.replace(/^projection-/, '')];
    if (!note) return '';
    return `<section id="model-proiectie" class="lesson-section lesson-guide" data-reading-section><h2>${note.title}</h2>${note.paragraphs}<p><a href="#exploreaza">Verifică în demonstrația lecției</a> · <a href="#comparatie">Compară rețelele</a></p></section>`;
  };
})(window);
