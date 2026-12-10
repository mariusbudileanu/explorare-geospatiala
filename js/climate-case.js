(() => {
  'use strict';
  const study = document.querySelector('#studiu-climatic');
  if (!study) return;
  const controls = study.querySelector('.climate-view');
  const buttons = [...controls.querySelectorAll('button[data-climate-view]')];
  const panels = [...study.querySelectorAll('[data-climate-panel]')];
  const label = study.querySelector('#clima-vizualizare');

  function show(view) {
    for (const panel of panels) panel.hidden = panel.dataset.climatePanel !== view;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.climateView === view));
    label.textContent = view === 'delta' ? 'Este afișată anomalia Δ.' : 'Sunt afișate hărțile A și B.';
  }

  for (const button of buttons) button.addEventListener('click', () => show(button.dataset.climateView));
  controls.hidden = false;
  show('ab');
})();
