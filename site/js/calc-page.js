/* tributo.tech — runner das páginas estáticas de calculadora (SEO programático) */
(function () {
  const C = window.RTC_CALCS;
  const cfg = window.CALC_PAGE;
  const item = C.catalog.find(c => c.id === cfg.id);
  const { engine, preset, fields, run } = C.open(item);
  const $ = s => document.querySelector(s);
  const form = $('#calcForm'), res = $('#calcResult');
  let last = null;

  fields.forEach(f => {
    const lab = document.createElement('label');
    if (f.type === 'select') lab.className = 'full';
    lab.append(document.createTextNode(f.label));
    let inp;
    if (f.type === 'select') { inp = document.createElement('select'); f.opts.forEach(o => { const op = document.createElement('option'); op.value = o; op.textContent = o; inp.append(op); }); inp.value = f.def; }
    else { inp = document.createElement('input'); inp.type = 'number'; inp.step = f.step || 1; inp.value = f.def; }
    inp.name = f.k; lab.append(inp); form.append(lab);
  });
  const btn = document.createElement('button'); btn.className = 'btn btn-gold full'; btn.type = 'submit'; btn.textContent = 'Calcular'; form.append(btn);

  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const vals = {}; new FormData(form).forEach((v, k) => vals[k] = v);
    const r = run(vals);
    res.hidden = false; $('#calcPdfRow').hidden = false;
    res.innerHTML = '<div class="big">' + r.big + '</div><p class="fine" style="margin:2px 0 0">' + r.bigLabel + '</p><table>' + r.rows.map(([k, v]) => '<tr><td>' + k + '</td><td>' + v + '</td></tr>').join('') + '</table>';
    last = { title: engine.nome + ' — ' + preset.nome, setor: preset.nome, inputs: fields.map(f => [f.label, vals[f.k]]), result: r, filename: 'tributo-tech-' + item.id };
  });
  $('#calcPdf').addEventListener('click', () => { if (last) window.RTC_PDF.generate(last); });
})();
