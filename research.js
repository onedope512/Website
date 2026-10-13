// An illustrated process guide. All specimen and SEM drawings are schematics,
// never experimental images or measurements.
(function researchWorkbench(){
  const svg = document.getElementById('researchSpecimen');
  if(!svg) return;
  const stages = {
    print: {
      label: 'LP-PBF build chamber', status: 'Completed', title: 'Print at varied laser powers',
      copy: 'LP-PBF fuses 316L powder layer by layer. The blocks were printed at different laser powers so their cross sections can later be compared.',
      next: 'Next: expose the interior with a water cut.',
      alt: 'Schematic of a laser building a 316L steel block in a powder bed'
    },
    cut: {
      label: 'Cross-section cut', status: 'Completed', title: 'Cut through each block',
      copy: 'We used water cutting to split the printed blocks and reveal the interior. A cross section gives us a surface to prepare and inspect.',
      next: 'Next: mount the cut pieces for handling.',
      alt: 'Schematic of a water stream cutting through a printed steel block'
    },
    mount: {
      label: 'Mounted cross section', status: 'Completed', title: 'Mount the specimens',
      copy: 'The cut pieces were placed in molds. Mounting keeps the small samples stable while their exposed faces are polished.',
      next: 'Next: polish the exposed surface using six machines.',
      alt: 'Schematic of a cut steel specimen held inside a round mount'
    },
    polish: {
      label: 'Surface-prep preview', status: 'Next step', title: 'Polish through six machines',
      copy: 'Polishing is the next planned stage. Move the control to preview how successive machines prepare the exposed face for microscopy; the marks shown here are illustrative.',
      next: 'Next: inspect the prepared cross sections under an SEM.',
      alt: 'Illustration of an embedded steel specimen with surface scratches that change as the polishing preview advances'
    },
    inspect: {
      label: 'Example SEM view', status: 'Planned', title: 'Measure porosity under SEM',
      copy: 'The planned SEM inspection will let us identify and quantify voids in each cross section, compare the blocks by laser power, and document the findings.',
      next: 'Results pending: no measured porosity or microscope images are posted yet.',
      alt: 'Synthetic microscope practice view showing possible pore shapes, not an experimental image'
    }
  };

  const buttons = [...document.querySelectorAll('[data-research-stage]')];
  const status = document.getElementById('researchStatus');
  const title = document.getElementById('researchStageTitle');
  const copy = document.getElementById('researchStageCopy');
  const next = document.getElementById('researchNext');
  const visualLabel = document.getElementById('researchVisualLabel');
  const polishControl = document.getElementById('researchPolishControl');
  const polish = document.getElementById('researchPolish');
  const polishValue = document.getElementById('researchPolishValue');
  const inspectControl = document.getElementById('researchInspectControl');
  const focus = document.getElementById('researchFocus');
  const focusValue = document.getElementById('researchFocusValue');
  const annotations = document.getElementById('researchAnnotations');
  const poreKey = document.getElementById('researchPoreKey');
  let active = 'print';

  const frame = '<rect x="1" y="1" width="558" height="318" rx="4" fill="#182c42" stroke="#46617a"/>' +
    '<path d="M40 64H520 M40 128H520 M40 192H520 M40 256H520 M112 28V292 M224 28V292 M336 28V292 M448 28V292" fill="none" stroke="#7390a7" stroke-opacity=".12"/>';
  const steel = '<defs><linearGradient id="steel-shine"><stop stop-color="#657a8b"/><stop offset=".48" stop-color="#dce6e9"/><stop offset="1" stop-color="#8aa0ac"/></linearGradient></defs>';
  const mount = '<circle cx="280" cy="161" r="115" fill="#d6cbb5" stroke="#f3e9d7" stroke-width="4"/>' +
    '<circle cx="280" cy="161" r="94" fill="none" stroke="#a69e8e" stroke-width="2" stroke-dasharray="5 7"/>' +
    '<rect x="218" y="113" width="124" height="96" rx="3" fill="url(#steel-shine)" stroke="#617687" stroke-width="4"/>';
  const label = (text, x, y) => `<text x="${x}" y="${y}" fill="#d7e4eb" font-size="12" font-family="IBM Plex Mono, monospace">${text}</text>`;

  function draw(){
    const level = Math.max(0, Math.min(6, Number(polish.value)));
    let art = '';
    if(active === 'print'){
      const layers = Array.from({length: 9}, (_, i) => `<path d="M201 ${208 - i * 11}H359" stroke="#344e60" stroke-width="2"/>`).join('');
      art = '<rect x="64" y="228" width="432" height="28" fill="#7f929d"/><rect x="76" y="211" width="408" height="17" fill="#c3b49a"/>' +
        '<rect x="197" y="110" width="166" height="100" fill="url(#steel-shine)" stroke="#dce6e9" stroke-width="2"/>' + layers +
        '<path d="M280 25V98" stroke="#f5b24e" stroke-width="6"/><path d="M273 98L280 114L287 98" fill="#f5b24e"/>' +
        '<circle cx="280" cy="113" r="13" fill="#f5b24e" opacity=".35"/>' + label('LASER', 298, 53) + label('316L POWDER BED', 76, 283);
    } else if(active === 'cut'){
      art = '<rect x="94" y="222" width="372" height="18" fill="#61788a"/><rect x="177" y="94" width="206" height="126" fill="url(#steel-shine)" stroke="#dce6e9" stroke-width="3"/>' +
        '<path d="M280 26V234" stroke="#82c9e1" stroke-width="5" stroke-dasharray="10 6"/><path d="M272 230L280 249L288 230" fill="#82c9e1"/>' +
        label('WATER CUT', 303, 66) + label('EXPOSED CROSS SECTION', 176, 283);
    } else if(active === 'mount' || active === 'polish'){
      const count = active === 'mount' ? 14 : 14 - level * 2;
      const scratches = Array.from({length: count}, (_, i) => {
        const x = 228 + (i * 37 % 106), y = 123 + (i * 29 % 76);
        return `<path d="M${x} ${y}l${10 + i % 4 * 6} -7" stroke="#334c5d" stroke-width="1.5" opacity=".55"/>`;
      }).join('');
      art = mount + scratches + label('STEEL', 375, 141) +
        '<path d="M342 151H371" stroke="#e7edf0"/>' + label(active === 'mount' ? 'MOUNTED FACE' : `POLISHING PREVIEW ${level}/6`, 159, 300);
    } else {
      const blur = Math.abs(Number(focus.value) - 70) / 13;
      const grains = '<path d="M118 57L161 83L140 143L93 169L114 224L188 244L234 207L262 151L224 84L161 83 M262 151L333 128L384 171L435 139 M234 207L289 238L337 216L384 171 M333 128L321 72 M384 171L403 249" fill="none" stroke="#a8b7bd" stroke-width="3" opacity=".56"/>';
      const pores = '<path d="M156 168q21 -22 37 2q-4 24 -28 19q-20 -2 -9 -21Z" fill="#18242b"/>' +
        '<ellipse cx="364" cy="105" rx="15" ry="19" fill="#18242b"/>' +
        '<circle cx="282" cy="211" r="8" fill="#1d2b32"/>';
      const callouts = annotations.getAttribute('aria-pressed') === 'true' ?
        '<circle cx="174" cy="174" r="32" fill="none" stroke="#f7b454" stroke-width="2"/>' +
        '<circle cx="364" cy="105" r="29" fill="none" stroke="#83d7e8" stroke-width="2"/>' +
        '<path d="M150 149L95 113 M386 87L453 56" stroke="#e7edf0"/>' +
        label('IRREGULAR / LOF?', 51, 102) + label('ROUNDED / KEYHOLE?', 361, 47) : '';
      art = '<rect x="50" y="31" width="460" height="241" fill="#899ca2" stroke="#dce6e9" stroke-width="3"/>' +
        `<g style="filter:blur(${blur.toFixed(2)}px)">` + grains + pores + '</g>' + callouts +
        '<rect x="413" y="247" width="70" height="5" fill="#e7edf0"/>' +
        label('SYNTHETIC EXAMPLE · NOT A RESULT', 90, 299);
    }
    svg.innerHTML = steel + frame + art;
  }

  function select(stage){
    if(!stages[stage]) return;
    active = stage;
    const data = stages[stage];
    buttons.forEach(button => {
      const selected = button.dataset.researchStage === stage;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    visualLabel.textContent = data.label;
    status.textContent = data.status;
    status.classList.toggle('is-next', stage === 'polish' || stage === 'inspect');
    title.textContent = data.title;
    copy.textContent = data.copy;
    next.textContent = data.next;
    svg.setAttribute('aria-label', data.alt);
    polishControl.hidden = stage !== 'polish';
    inspectControl.hidden = stage !== 'inspect';
    poreKey.hidden = stage !== 'inspect' || annotations.getAttribute('aria-pressed') !== 'true';
    draw();
  }

  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.researchStage)));
  polish.addEventListener('input', () => { polishValue.value = polish.value + ' / 6'; draw(); });
  focus.addEventListener('input', () => { focusValue.value = focus.value + '%'; draw(); });
  annotations.addEventListener('click', () => {
    annotations.setAttribute('aria-pressed', String(annotations.getAttribute('aria-pressed') !== 'true'));
    poreKey.hidden = annotations.getAttribute('aria-pressed') !== 'true';
    draw();
  });
  select('print');
})();
