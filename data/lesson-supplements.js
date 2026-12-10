/* Adaptări pentru web din unitățile Fable U03, U04 și U09. */
(function (root) {
  'use strict';
  const scaleRoute = 'lesson.html?id=map-exterior#u03';
  const state = encodeURIComponent(JSON.stringify({v:1,state:{a:10000,b:50000,mapMM:100,dpi:300}}));
  const experimentRoute = 'scale-resolution.html?L01='+state+'#v3-L01';
  const figure = (id,number,width,height,alt,caption) =>
    `<figure class="lesson-figure" data-figure="${id}">
      <p class="small lesson-figure-hint" data-search-exclude>Derulează imaginea lateral ca să vezi toate etichetele.</p>
      <div class="lesson-figure-viewport" tabindex="0" role="group" aria-label="Figura ${number}. Derulează dacă imaginea depășește lățimea ferestrei.">
        <img src="assets/lessons/${id}.svg" width="${width}" height="${height}" alt="${alt}">
      </div>
      <figcaption><strong>Fig. ${number}.</strong> ${caption} Sursă: Marius Budileanu, <cite>Explorare geospațială</cite> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
    </figure>`;

  const scale = `<section id="u03" class="lesson-section lesson-guide" data-reading-section>
    <h2>U03 · Harta și scara</h2>
    <p class="lead">O hartă micșorează, selectează și simbolizează realitatea. Ce distanță de pe teren încape într-un cadru de 100 mm dacă treci de la 1:10&nbsp;000 la 1:50&nbsp;000?</p>
    <h3>De la raport la distanță</h3>
    <p>Pe o hartă la 1:<var>N</var>, scara numerică este raportul <var>d</var><sub>hartă</sub> / <var>d</var><sub>teren</sub> = 1 / <var>N</var>. Folosește aceeași unitate pentru cele două distanțe. Înmulțește distanța pe hartă cu <var>N</var> pentru a obține distanța pe teren.</p>
    <ul>
      <li><strong>1:10&nbsp;000.</strong> 100 mm × 10&nbsp;000 = 1&nbsp;000&nbsp;000 mm = 1 km. Cadrul pătrat cuprinde 1 km².</li>
      <li><strong>1:50&nbsp;000.</strong> 100 mm × 50&nbsp;000 = 5&nbsp;000&nbsp;000 mm = 5 km. Cadrul pătrat cuprinde 25 km².</li>
    </ul>
    <p>Fracția 1/10&nbsp;000 este mai mare decât 1/50&nbsp;000. La aceeași dimensiune a cadrului, scara mai mare arată un teritoriu mai restrâns. La scară mai mică, selecția și simplificarea pot păstra lizibilă informația necesară.</p>
    ${figure('fig3-1','3.1',760,400,'Două cadre de 100 mm. A, la 1:10 000, acoperă 1 km pe latură. B, la 1:50 000, acoperă 5 km pe latură. Conturul punctat din B arată teritoriul acoperit de A.','Cadrul B cuprinde de cinci ori mai mult teren pe fiecare latură și de 25 de ori mai multă suprafață.')}
    <h3>Când rămâne corectă bara grafică?</h3>
    <p>Bara gradată exprimă distanțele de pe teren. La 1:25&nbsp;000, 1 km ocupă 40 mm. Micșorează uniform harta și bara la 50%. Același kilometru ocupă 20 mm, iar scara numerică efectivă devine 1:50&nbsp;000. Valoarea numerică tipărită trebuie actualizată. Bara rămâne valabilă dacă a fost calibrată pentru acel cadru și este redimensionată uniform împreună cu el. După o deformare diferită pe orizontală și verticală, o singură bară nu mai justifică măsurarea în toate direcțiile.</p>
    ${figure('fig3-2','3.2',790,270,'Originalul la 1:25 000 are o bară de 40 mm pentru 1 km. Copia la jumătate are o bară de 20 mm pentru același kilometru și scara reală 1:50 000.','Marcajele de teren ale barei rămân valabile la redimensionarea comună. Raportul 1:25 000 păstrat ca text pe copie a devenit incorect.')}
    <h3>Rezoluția, tiparul și ecranul</h3>
    <p>Rezoluția spațială a rasterului descrie pasul grilei pe teren. Rezoluția de tipar descrie câte puncte încap într-un inch. În modelul L01, la 300 dpi un punct ocupă 25,4 / 300 ≈ 0,0847 mm pe hârtie, echivalent cu aproximativ 0,847 m la 1:10&nbsp;000 și 4,233 m la 1:50&nbsp;000. Valorile descriu punctul de tipar proiectat pe teren. Grila sursă din laborator are celule de 10 m la ambele scări.</p>
    <p>Zoomul mărește afișarea datelor existente. Pentru o scară fizică măsurabilă pe ecran ai nevoie de dimensiunea fizică a afișării. O celulă mai fină nu garantează o poziție mai exactă.</p>
    <h3>Prezice, apoi verifică în L01</h3>
    <p>Înainte să deschizi laboratorul, notează ce se va întâmpla cu distanța pentru 100 mm și cu pasul grilei sursă când schimbi numai numitorul A de la 10&nbsp;000 la 50&nbsp;000. În L01 setează A la 50&nbsp;000 și apasă „Aplică / Rulează”. Compară rândul „100 mm → 1:…” și cele două panouri cu celule.</p>
    <p><a class="outline-button" href="${experimentRoute}">Verifică predicția în L01 · activitate interactivă</a></p>
    <details><summary>Verifică explicația după predicție</summary>
      <p><strong>Alegere corectă.</strong> 100 mm trec de la 1 km la 5 km pe teren. Celula sursă rămâne de 10 m. Numitorul se aplică distanței de pe hartă.</p>
      <p><strong>Eroare tipică.</strong> „Terenul acoperit scade la o cincime.” Aceasta ar descrie lungimea pe hartă dacă distanța pe teren ar rămâne fixă. Aici lungimea de 100 mm este fixă, deci distanța pe teren se înmulțește cu cinci.</p>
    </details>
  </section>`;

  const relief = `<section id="curbe-nivel" class="lesson-section lesson-guide" data-reading-section>
    <h2>Citește relieful prin curbe de nivel</h2>
    <p>O curbă unește puncte cu aceeași altitudine. Echidistanța este diferența de cotă dintre curbe normale consecutive. În modelul Regiunea Atlas este 10 m. Curbele principale, îngroșate, apar din 50 în 50 m. Între curba de 450 m și cea de 500 m sunt cinci intervale de 10 m, cu patru curbe normale intermediare. Curbele ajutătoare întrerupte au convenția indicată în legendă.</p>
    <p>Citește întâi cotele date. În jurul Dealului Mare, cotele cresc spre interior. Ultima curbă este la 510 m, iar punctul de cotă marchează 514,9 m. De-a lungul văii, vârful „V”-ului arată spre amonte.</p>
    ${figure('fig4-4','4.4',640,500,'Regiunea Atlas. Curbe normale la 10 m, curbe principale la 50 m. Dealul Mare are cota 514,9 m. Marcaje distincte indică șaua, valea și versanții cu curbe dese sau rare.','Urmărește curbele de la 450 m la 500 m, apoi citește cota Dealului Mare. „V”-ul din vale indică direcția spre amonte.')}
    <h3>Compară pante pe aceeași hartă</h3>
    <p>Compară aceeași echidistanță și aceeași scară, pe direcții aproximativ perpendiculare pe curbe. Curbele apropiate indică o pantă mai mare. Pentru o diferență de nivel <var>e</var> și distanța orizontală <var>d</var>, panta în procente este 100 × <var>e</var>/<var>d</var>, iar unghiul este arctan(<var>e</var>/<var>d</var>).</p>
    <p><strong>Exemplu.</strong> La 1:50&nbsp;000, 2 mm între curbe vecine înseamnă 100 m orizontali. Cu <var>e</var> = 10 m, panta medie pe segment este 10%, adică aproximativ 5,7°.</p>
    <p>Pe profil, poziționezi fiecare intersecție cu o curbă după distanța de la A și cota curbei. Linia A–B de 6&nbsp;083 m depășește 500 m fără a ajunge la curba de 510 m. Modelul dă 503,4 m de-a lungul liniei. Exagerarea verticală ×10 ajută lectura, iar panta se calculează folosind distanțele reale de pe cele două axe.</p>
    ${figure('fig4-5','4.5',640,583,'Linia A–B pe hartă, graficul pantelor și profilul comparat cu terenul sintetic. Profilul are 6 083 m, exagerare verticală de zece ori și cota maximă 503,4 m.','Intersecțiile cu curbele fixează cote cunoscute ale profilului. Cota de 503,4 m vine din modelul terenului și precizează intervalul citit dintre 500 și 510 m.')}
    <details><summary>Verifică: 2 mm sau 4 mm între curbe cu aceeași echidistanță?</summary>
      <p>Segmentul de 2 mm este mai abrupt. La 4 mm, distanța orizontală este 200 m și aceeași urcare de 10 m înseamnă 5% (aproximativ 2,9°). Între 450 m și 500 m diferența este 50 m, nu 40 m: numeri intervalele, inclusiv cele de la capete.</p>
    </details>
  </section>`;

  const experimentText = {
    ro: {
      title:'Experimentul U03 · Schimbă numitorul, măsoară din nou',
      guide:'Pornește cu numitorul A = 10 000, B = 50 000, Hartă → teren = 100 mm și 300 DPI. Notează ce prezici pentru distanță și pentru pasul celulelor sursă. Schimbă numai A la 50 000 și apasă „Aplică / Rulează”.',
      compare:'Citește rândul „100 mm → 1:…” (conversia folosește A), aria acoperită de cadre și „Pixel pe teren A / B”. Cu A = 10 000, latura cadrului acoperă 1 000 m și pixelul de tipar reprezintă 0,847 m la sol. După schimbare citești 5 000 m și 4,233 m pentru A. Celula raster sursă rămâne de 10 m.',
      select:'Care afirmație corespunde observației tale? Deschide alegerea ca să vezi explicația.',
      choices:[
        ['Distanța crește de la 1 km la 5 km; celula sursă rămâne de 10 m.','Alegere justificată. Numitorul se aplică distanței de pe hartă. Grila sursă este independentă de scara de tipar.'],
        ['Distanța scade de la 1 km la 200 m.','Revizuiește alegerea. Ai împărțit distanța la cinci. Pentru aceiași 100 mm pe hartă, înmulțești distanța pe teren cu cinci.']
      ],
      back:'Înapoi la U03 · Harta și scara', next:'Continuă cu introducerea X/Y', setup:'Deschide starea de pornire (100 mm)'
    },
    en: {
      title:'U03 experiment · Change the denominator and measure again',
      guide:'Start with scale denominator A = 10,000, B = 50,000, Map → ground = 100 mm and 300 DPI. Predict the ground distance and source cell size. Change only A to 50,000 and select “Apply / Run”.',
      compare:'Read the “100 mm → 1:…” row (it uses scale A), compare frame coverage and read “Ground pixel A / B”. With A = 10,000, the frame is 1,000 m wide on the ground and the printed pixel represents 0.847 m. After the change, A shows 5,000 m and 4.233 m. The source raster cell stays 10 m wide.',
      select:'Which statement matches your observation? Open your choice to read the explanation.',
      choices:[
        ['The distance increases from 1 km to 5 km; the source cell stays at 10 m.','Correct. The denominator multiplies the map distance. The source grid is independent of print scale.'],
        ['The distance decreases from 1 km to 200 m.','Reconsider. You divided the distance by five. For the same 100 mm on the map, the ground distance is multiplied by five.']
      ],
      back:'Return to U03 · The map and its scale (Romanian)', next:'Continue to the X/Y introduction (Romanian)', setup:'Open the starting state (100 mm)'
    }
  };
  const scaleExperiment = position => Object.entries(experimentText).map(([lang,t]) =>
    position==='before'
      ? `<div class="scale-experiment-guide" lang="${lang}"><h3>${t.title}</h3><p>${t.guide}</p><p><a href="${experimentRoute}">${t.setup}</a></p></div>`
      : `<div class="scale-experiment-guide" lang="${lang}"><p>${t.compare}</p><p>${t.select}</p>${t.choices.map(([statement,feedback])=>`<details><summary>${statement}</summary><p>${feedback}</p></details>`).join('')}<p><a href="${scaleRoute}">${t.back}</a> · <a href="lesson.html?id=rectangular-coordinates#concept-rect">${t.next}</a></p><noscript><p><a href="lectii/map-exterior.html#u03">${t.back}</a></p></noscript></div>`
  ).join('');

  root.CARTO_LESSON_SUPPLEMENTS={scaleRoute,scaleExperiment,mapLesson:id=>id==='map-exterior'?scale:id==='map-interior'?relief:''};
})(typeof window==='undefined'?globalThis:window);
