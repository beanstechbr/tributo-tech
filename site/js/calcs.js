/* Hub RTC — motor de calculadoras: 19 engines × 21 presets = 399 */
(function () {
  const money = v => 'R$ ' + (isFinite(v) ? v : 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pct = v => (isFinite(v) ? v : 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
  const num = (v, d) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : (d || 0); };

  const PRESETS = [
    { id: 'geral', nome: 'Geral', aliq: 27, red: 0, is: 0 },
    { id: 'varejo', nome: 'Comércio varejista', aliq: 27, red: 0, is: 0 },
    { id: 'atacado', nome: 'Comércio atacadista', aliq: 27, red: 0, is: 0 },
    { id: 'industria', nome: 'Indústria', aliq: 27, red: 0, is: 0 },
    { id: 'servicos', nome: 'Serviços', aliq: 27, red: 0, is: 0 },
    { id: 'tech', nome: 'Tecnologia', aliq: 27, red: 0, is: 0 },
    { id: 'saude', nome: 'Saúde', aliq: 27, red: 60, is: 0 },
    { id: 'educacao', nome: 'Educação', aliq: 27, red: 60, is: 0 },
    { id: 'agro', nome: 'Agronegócio', aliq: 27, red: 0, is: 0 },
    { id: 'alimentos', nome: 'Alimentos e bebidas', aliq: 27, red: 0, is: 4 },
    { id: 'energia', nome: 'Energia elétrica', aliq: 27, red: 0, is: 0 },
    { id: 'combustiveis', nome: 'Combustíveis', aliq: 27, red: 0, is: 0 },
    { id: 'transporte', nome: 'Transporte', aliq: 27, red: 0, is: 0 },
    { id: 'logistica', nome: 'Logística', aliq: 27, red: 0, is: 0 },
    { id: 'construcao', nome: 'Construção civil', aliq: 27, red: 0, is: 0 },
    { id: 'imobiliario', nome: 'Imobiliário', aliq: 27, red: 0, is: 0 },
    { id: 'financeiro', nome: 'Financeiro', aliq: 27, red: 0, is: 0 },
    { id: 'seguros', nome: 'Seguros', aliq: 27, red: 0, is: 0 },
    { id: 'telecom', nome: 'Telecom', aliq: 27, red: 0, is: 0 },
    { id: 'mineracao', nome: 'Mineração', aliq: 27, red: 0, is: 1 },
    { id: 'turismo', nome: 'Turismo e hotelaria', aliq: 27, red: 40, is: 0 }
  ];

  const F = {
    valor: (d = 10000) => ({ k: 'valor', label: 'Valor da operação (R$)', def: d }),
    aliq: p => ({ k: 'aliq', label: 'Alíquota de referência (%) — estimativa', def: p.aliq, step: 0.1 }),
    red: p => ({ k: 'red', label: 'Redução aplicável (%)', def: p.red, step: 1 }),
    is: p => ({ k: 'is', label: 'Imposto Seletivo (%)', def: p.is, step: 0.1 }),
    cbs: { k: 'cbs', label: 'CBS de referência (%) — estimativa', def: 9.3, step: 0.1 },
    ibs: { k: 'ibs', label: 'IBS de referência (%) — estimativa', def: 17.7, step: 0.1 }
  };
  const aliqEf = v => num(v.aliq) * (1 - num(v.red) / 100);

  const ENGINES = [
    { id: 'carga', nome: 'Carga IBS/CBS padrão', desc: 'Tributo sobre o valor da operação com a alíquota de referência e a redução do setor.',
      fields: p => [F.valor(), F.aliq(p), F.red(p)],
      calc: v => { const a = aliqEf(v), t = num(v.valor) * a / 100; return { big: money(t), bigLabel: 'IBS + CBS estimados', rows: [['Base de cálculo', money(num(v.valor))], ['Alíquota efetiva', pct(a)], ['Total com tributo', money(num(v.valor) + t)], ['Carga sobre o total', pct(t / (num(v.valor) + t) * 100)]] }; } },
    { id: 'teste2026', nome: 'Fase de teste 2026', desc: 'CBS 0,9% + IBS 0,1% compensáveis com PIS/COFINS devidos no regime atual.',
      fields: p => [F.valor(), { k: 'pc', label: 'PIS/COFINS devidos no mês (R$)', def: 925 }, { k: 'disp', label: 'Dispensa por obrigações acessórias?', type: 'select', opts: ['Não', 'Sim'], def: 'Não' }],
      calc: v => { const cbs = num(v.valor) * 0.009, ibs = num(v.valor) * 0.001, tot = cbs + ibs; const comp = Math.min(tot, num(v.pc)); const recolher = v.disp === 'Sim' ? 0 : Math.max(0, tot - comp); return { big: money(recolher), bigLabel: 'A recolher em 2026 (após compensação)', rows: [['CBS 0,9%', money(cbs)], ['IBS 0,1%', money(ibs)], ['Compensação com PIS/COFINS', money(comp)], ['PIS/COFINS remanescentes', money(Math.max(0, num(v.pc) - comp))]] }; } },
    { id: 'cbs2027', nome: 'CBS plena 2027 + IS', desc: 'PIS/COFINS extintos; CBS de referência + Imposto Seletivo do setor.',
      fields: p => [F.valor(), F.cbs, F.is(p)],
      calc: v => { const cbs = num(v.valor) * num(v.cbs) / 100, is = num(v.valor) * num(v.is) / 100; return { big: money(cbs + is), bigLabel: 'CBS + IS estimados (2027)', rows: [['CBS', money(cbs)], ['Imposto Seletivo', money(is)], ['IS integra base do IBS/CBS', 'sim'], ['Total com tributos', money(num(v.valor) + cbs + is)]] }; } },
    { id: 'transicao', nome: 'Carga por ano da transição', desc: 'Compara a carga total ano a ano: ICMS/ISS caem 90→60% (2029–2032) enquanto IBS sobe.',
      fields: p => [F.valor(), { k: 'ano', label: 'Ano', type: 'select', opts: ['2026', '2027', '2028', '2029', '2030', '2031', '2032', '2033'], def: '2027' }, { k: 'icms', label: 'ICMS atual (%)', def: 18 }, { k: 'iss', label: 'ISS atual (%) — se serviço', def: 0 }, { k: 'pc', label: 'PIS/COFINS atual (%)', def: 9.25 }, F.cbs, F.ibs, F.red(p)],
      calc: v => { const ano = +v.ano, val = num(v.valor); const f = { 2029: .9, 2030: .8, 2031: .7, 2032: .6, 2033: 0 }[ano] ?? 1; const antigos = (num(v.icms) + num(v.iss)) * f; const pc = ano <= 2026 ? num(v.pc) : 0; const cbs = ano <= 2026 ? 0.9 : num(v.cbs); const ibs = ano <= 2028 ? 0.1 : num(v.ibs) * (1 - f); const ef = (cbs + ibs) * (1 - num(v.red) / 100); const tot = antigos + pc + ef; return { big: pct(tot), bigLabel: 'Carga total estimada em ' + ano, rows: [['ICMS/ISS (reduzidos)', pct(antigos)], ['PIS/COFINS', pct(pc)], ['CBS', pct(cbs * (1 - num(v.red) / 100))], ['IBS', pct(ibs * (1 - num(v.red) / 100))], ['Valor dos tributos', money(val * tot / 100)]] }; } },
    { id: 'simples-das', nome: 'Simples: DAS efetivo', desc: 'Estimativa do DAS pela alíquota efetiva informada (confira a tabela oficial da LC 123).',
      fields: () => [{ k: 'rbt', label: 'Receita bruta 12 meses (R$)', def: 1200000 }, { k: 'anexo', label: 'Anexo', type: 'select', opts: ['I — Comércio', 'II — Indústria', 'III — Serviços', 'IV — Serviços', 'V — Serviços'], def: 'III — Serviços' }, { k: 'aef', label: 'Alíquota efetiva do DAS (%)', def: 10.5, step: 0.01 }],
      calc: v => { const das = num(v.rbt) * num(v.aef) / 100; return { big: money(das / 12), bigLabel: 'DAS mensal estimado', rows: [['DAS anual', money(das)], ['Alíquota efetiva', pct(num(v.aef))], ['Anexo', v.anexo], ['Parcela IBS/CBS no DAS', 'conforme repartição do anexo']] }; } },
    { id: 'simples-comp', nome: 'Simples vs. regime regular', desc: 'Compara o DAS unificado com IBS/CBS por fora, considerando créditos de entrada.',
      fields: p => [{ k: 'receita', label: 'Receita anual (R$)', def: 1200000 }, { k: 'das', label: 'Alíquota efetiva do DAS (%)', def: 10.5, step: 0.01 }, F.aliq(p), F.red(p), { k: 'cred', label: 'Créditos de entrada (% da receita)', def: 6, step: 0.1 }, { k: 'b2b', label: 'Vendas B2B (%)', def: 50 }],
      calc: v => { const r = num(v.receita); const das = r * num(v.das) / 100; const reg = r * (aliqEf(v) - num(v.cred)) / 100; const dif = reg - das; return { big: money(Math.abs(dif)), bigLabel: dif > 0 ? 'DAS é mais barato por ano (estimativa)' : 'Regime regular é mais barato por ano (estimativa)', rows: [['Carga DAS', money(das)], ['Carga regular líquida de créditos', money(reg)], ['Crédito transferido ao cliente B2B', money(r * num(v.b2b) / 100 * aliqEf(v) / 100)], ['Decisão', 'simule também o efeito comercial do crédito']] }; } },
    { id: 'split', nome: 'Split payment e caixa', desc: 'Tributo segregado na liquidação: líquido recebido e custo do prazo.',
      fields: p => [F.valor(), F.aliq(p), F.red(p), { k: 'prazo', label: 'Prazo de recebimento (dias)', def: 30 }, { k: 'taxa', label: 'Custo de capital (% ao mês)', def: 1.2, step: 0.1 }],
      calc: v => { const t = num(v.valor) * aliqEf(v) / 100; const liq = num(v.valor) - t; const custo = t * num(v.taxa) / 100 * num(v.prazo) / 30; return { big: money(liq), bigLabel: 'Líquido recebido (tributo segregado)', rows: [['Tributo segregado no pagamento', money(t)], ['Custo de capital do tributo no prazo', money(custo)], ['Prazo', num(v.prazo) + ' dias'], ['Ação', 'renegocie prazos e capital de giro']] }; } },
    { id: 'cashback', nome: 'Cashback / devolução', desc: 'Devolução estimada para famílias CadÚnico (percentuais sujeitos a regulamentação).',
      fields: () => [F.valor(300), { k: 'cat', label: 'Categoria', type: 'select', opts: ['Geral (20%)', 'Energia / GLP (100%)', 'Personalizado'], def: 'Geral (20%)' }, { k: 'perc', label: 'Percentual de devolução (%)', def: 20 }],
      calc: v => { const p = v.cat.startsWith('Geral') ? 20 : v.cat.startsWith('Energia') ? 100 : num(v.perc); const dev = num(v.valor) * p / 100; return { big: money(dev), bigLabel: 'Devolução estimada', rows: [['Percentual aplicado', pct(p)], ['Consumo', money(num(v.valor))], ['Beneficiário', 'inscrito no CadÚnico'], ['Status', 'percentuais e operação serão regulamentados']] }; } },
    { id: 'seletivo', nome: 'Imposto Seletivo', desc: 'IS por categoria, com integração à base do IBS/CBS.',
      fields: p => [F.valor(), { k: 'cat', label: 'Categoria IS', type: 'select', opts: ['Bebidas / fumo / veículos (definida em lei)', 'Extração (máx. 1%)', 'Sem IS'], def: p.is > 0 ? 'Extração (máx. 1%)' : 'Sem IS' }, F.is(p), F.aliq(p), F.red(p)],
      calc: v => { let isA = num(v.is); if (v.cat.startsWith('Extração')) isA = Math.min(isA || 1, 1); if (v.cat === 'Sem IS') isA = 0; const is = num(v.valor) * isA / 100; const base = num(v.valor) + is; const ic = base * aliqEf(v) / 100; return { big: money(is + ic), bigLabel: 'IS + IBS/CBS estimados', rows: [['Imposto Seletivo', money(is)], ['Base IBS/CBS (com IS)', money(base)], ['IBS/CBS', money(ic)], ['Total', money(num(v.valor) + is + ic)]] }; } },
    { id: 'cesta', nome: 'Economia da cesta básica', desc: 'Itens da cesta nacional em alíquota zero: economia frente à tributação cheia.',
      fields: p => [F.valor(1000), { k: 'fora', label: 'Parcela fora da lista (%)', def: 20 }, F.aliq(p)],
      calc: v => { const dentro = num(v.valor) * (1 - num(v.fora) / 100); const econ = dentro * num(v.aliq) / 100; return { big: money(econ), bigLabel: 'Economia estimada (itens em alíquota zero)', rows: [['Valor em alíquota zero', money(dentro)], ['Valor tributado', money(num(v.valor) - dentro)], ['Tributo evitado', money(econ)], ['Atenção', 'classificação por NCM da lista oficial']] }; } },
    { id: 'red60', nome: 'Redução de 60%', desc: 'Saúde, educação, dispositivos e itens listados: alíquota reduzida em 60%.',
      fields: p => [F.valor(), F.aliq(p)],
      calc: v => { const cheia = num(v.valor) * num(v.aliq) / 100, red = cheia * 0.4; return { big: money(cheia - red), bigLabel: 'Tributo com redução de 60%', rows: [['Alíquota efetiva', pct(num(v.aliq) * 0.4)], ['Tributo cheio', money(cheia)], ['Economia', money(red)]] }; } },
    { id: 'red30', nome: 'Redução de 30% (profissões)', desc: 'Profissões regulamentadas em sociedade profissional: redução de 30%.',
      fields: p => [F.valor(), F.aliq(p)],
      calc: v => { const cheia = num(v.valor) * num(v.aliq) / 100, red = cheia * 0.7; return { big: money(cheia - red), bigLabel: 'Tributo com redução de 30%', rows: [['Alíquota efetiva', pct(num(v.aliq) * 0.7)], ['Tributo cheio', money(cheia)], ['Economia', money(red)], ['Requisito', 'sociedade profissional habilitada']] }; } },
    { id: 'creditos', nome: 'Apuração com créditos', desc: 'Débitos das saídas menos créditos financeiros das entradas.',
      fields: p => [{ k: 'vendas', label: 'Vendas tributadas (R$)', def: 100000 }, { k: 'compras', label: 'Compras com crédito (R$)', def: 60000 }, F.aliq(p), F.red(p)],
      calc: v => { const a = aliqEf(v); const deb = num(v.vendas) * a / 100, cred = num(v.compras) * a / 100; const saldo = deb - cred; return { big: money(Math.max(0, saldo)), bigLabel: saldo >= 0 ? 'A recolher (estimativa)' : 'Saldo credor a transportar/ressarcir', rows: [['Débitos', money(deb)], ['Créditos', money(cred)], ['Saldo', money(saldo)], ['Carga sobre valor adicionado', pct(a)]] }; } },
    { id: 'exporta', nome: 'Exportação e ressarcimento', desc: 'Saída imune com manutenção de créditos: saldo a ressarcir.',
      fields: p => [{ k: 'exp', label: 'Receita de exportação (R$)', def: 200000 }, { k: 'cred', label: 'Créditos acumulados (R$)', def: 18000 }, F.aliq(p)],
      calc: v => ({ big: money(num(v.cred)), bigLabel: 'Saldo credor a ressarcir (estimativa)', rows: [['Tributo na exportação', 'R$ 0,00 (imunidade)'], ['Créditos mantidos', money(num(v.cred))], ['Prazo de devolução', 'conforme LC 214 e regulamentação'], ['Exportação indireta', 'comprove o destino exterior']] }) },
    { id: 'importa', nome: 'Importação de bens', desc: 'IBS/CBS na importação sobre valor aduaneiro + II + IS.',
      fields: p => [{ k: 'fob', label: 'Valor FOB (R$)', def: 50000 }, { k: 'frete', label: 'Frete + seguro (R$)', def: 5000 }, { k: 'ii', label: 'Imposto de Importação (%)', def: 14 }, F.is(p), F.aliq(p), F.red(p)],
      calc: v => { const va = num(v.fob) + num(v.frete); const ii = va * num(v.ii) / 100; const is = (va + ii) * num(v.is) / 100; const base = va + ii + is; const ic = base * aliqEf(v) / 100; return { big: money(ii + is + ic), bigLabel: 'Tributos estimados na importação', rows: [['Valor aduaneiro', money(va)], ['II', money(ii)], ['IS', money(is)], ['IBS/CBS (crédito imediato)', money(ic)], ['Base IBS/CBS', money(base)]] }; } },
    { id: 'imovel', nome: 'Operação imobiliária', desc: 'Venda com redutor de ajuste (custo) e redutor social residencial.',
      fields: p => [{ k: 'venda', label: 'Valor de venda (R$)', def: 500000 }, { k: 'custo', label: 'Redutor de ajuste — custo documentado (R$)', def: 300000 }, { k: 'social', label: 'Redutor social (R$)', def: 100000 }, F.aliq(p)],
      calc: v => { const base = Math.max(0, num(v.venda) - num(v.custo) - num(v.social)); const t = base * num(v.aliq) / 100; return { big: money(t), bigLabel: 'IBS/CBS estimados na venda', rows: [['Base após redutores', money(base)], ['Redutor de ajuste', money(num(v.custo))], ['Redutor social', money(num(v.social))], ['Carga sobre o preço', pct(t / num(v.venda) * 100)]] }; } },
    { id: 'margem', nome: 'Preço para manter margem', desc: 'Preço necessário na nova carga para preservar a margem atual.',
      fields: p => [{ k: 'custo', label: 'Custo do produto/serviço (R$)', def: 100 }, { k: 'margem', label: 'Margem desejada (%)', def: 30 }, { k: 'atual', label: 'Carga tributária atual (%)', def: 18 }, F.aliq(p), F.red(p)],
      calc: v => { const c = num(v.custo), m = num(v.margem) / 100; const pa = c * (1 + m) / (1 - num(v.atual) / 100); const pn = c * (1 + m) / (1 - aliqEf(v) / 100); return { big: money(pn), bigLabel: 'Preço necessário na carga RTC (estimativa)', rows: [['Preço na carga atual', money(pa)], ['Variação de preço', pct((pn / pa - 1) * 100)], ['Carga RTC efetiva', pct(aliqEf(v))], ['Lembrete', 'créditos do cliente B2B mudam a negociação']] }; } },
    { id: 'anual', nome: 'Impacto anual da transição', desc: 'Economia ou aumento de carga anualizado: atual vs. RTC líquido de créditos.',
      fields: p => [{ k: 'receita', label: 'Receita anual (R$)', def: 5000000 }, { k: 'atual', label: 'Carga atual efetiva (%)', def: 15 }, F.aliq(p), F.red(p), { k: 'cred', label: 'Créditos RTC (% da receita)', def: 8, step: 0.1 }],
      calc: v => { const r = num(v.receita); const a = r * num(v.atual) / 100; const n = r * (aliqEf(v) - num(v.cred)) / 100; const d = n - a; return { big: money(Math.abs(d)), bigLabel: d > 0 ? 'Aumento anual estimado' : 'Economia anual estimada', rows: [['Carga atual', money(a)], ['Carga RTC líquida', money(n)], ['Variação', pct((n / a - 1) * 100)], ['Ação', 'simule por ano da transição (2026–2033)']] }; } },
    { id: 'difal', nome: 'DIFAL vs. destino RTC', desc: 'Diferencial de alíquota interestadual hoje vs. tributação plena no destino.',
      fields: () => [{ k: 'valor', label: 'Valor da operação (R$)', def: 20000 }, { k: 'orig', label: 'Alíquota interestadual (%)', def: 12 }, { k: 'dest', label: 'Alíquota interna destino (%)', def: 18 }, { k: 'ano', label: 'Ano', type: 'select', opts: ['2026', '2029', '2032', '2033'], def: '2026' }],
      calc: v => { const f = { 2026: 1, 2029: .9, 2032: .6, 2033: 0 }[v.ano]; const difal = num(v.valor) * Math.max(0, num(v.dest) - num(v.orig)) / 100 * f; return { big: money(difal), bigLabel: 'DIFAL estimado em ' + v.ano, rows: [['Diferencial de alíquota', pct(Math.max(0, num(v.dest) - num(v.orig)))], ['Fator de transição', pct(f * 100)], ['Em 2033', 'DIFAL extinto; IBS pleno no destino'], ['Requisito atual', 'lei estadual anterior (LC 190/2022)']] }; } }
  ];

  const catalog = [];
  ENGINES.forEach(e => PRESETS.forEach(p => {
    catalog.push({ id: e.id + '-' + p.id, engine: e.id, preset: p.id, titulo: e.nome + ' — ' + p.nome, desc: e.desc });
  }));

  function open(item) {
    const e = ENGINES.find(x => x.id === item.engine), p = PRESETS.find(x => x.id === item.preset);
    return { engine: e, preset: p, fields: e.fields(p), run: vals => e.calc(vals) };
  }

  window.RTC_CALCS = { PRESETS, ENGINES, catalog, open, money, pct, num };
})();
