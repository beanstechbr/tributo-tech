/* tributo.tech — i18n PT/EN/ZH. Seletor no topo; preferência em localStorage.
   Conteúdo jurídico profundo permanece em português (fonte oficial) com nota traduzida. */
(function () {
  const DICT = {
    pt: {
      nav_setores: 'Setores', nav_calc: 'Calculadoras', nav_div: 'Divergências', nav_receita: 'APIs Receita', nav_dash: 'Dashboard',
      foot_edu: 'Conteúdo educacional · não é aconselhamento', foot_suite: 'suíte',
      hero_eyebrow: 'EC 132/2023 · LC 214/2025 · dados oficiais + jurimetria',
      hero_1: 'Cinco tributos viram três.', hero_2: 'Entenda, calcule e decida.',
      hero_sub: 'O hub gratuito da Reforma Tributária do Consumo: páginas por setor, 399 calculadoras que explicam, jurimetria real do STJ e tudo das APIs oficiais da Receita.',
      hero_btn1: 'Escolher meu setor', hero_btn2: 'Abrir calculadoras',
      scrub_label: 'Arraste para ver a transição em 3D',
      sec_setores: 'O que muda no seu setor', sec_setores_lead: 'Cada página traz as mudanças-chave, 20 entendimentos com base legal, pontos de atenção, modelos de e-mail e FAQ.',
      sec_nav: 'Tudo em páginas curtas', sec_faq: 'Perguntas frequentes',
      calc_btn: 'Calcular', pdf_btn: 'Baixar relatório em PDF', copy_btn: 'Copiar e-mail', copied: 'Copiado ✓',
      ex_formula: 'Fórmula', ex_example: 'Exemplo resolvido', ex_interpret: 'Como interpretar',
      faq_calc: 'FAQ desta calculadora', related: 'Calculadoras relacionadas', sector_link: 'Página completa do setor: o que muda, 20 entendimentos e pontos de atenção',
      orient: 'Resultado orientativo. Alíquotas de referência são estimativas; a final será fixada por resolução do Senado. Cálculo oficial: APIs da Receita Federal. Não é aconselhamento jurídico ou contábil.',
      legal_note: 'Conteúdo jurídico em português (fonte oficial). Interface e calculadoras traduzidas.',
      crumbs_home: 'Início', crumbs_calc: 'Calculadoras',
      lang_name: 'Português'
    },
    en: {
      nav_setores: 'Sectors', nav_calc: 'Calculators', nav_div: 'Disputes', nav_receita: 'Receita APIs', nav_dash: 'Dashboard',
      foot_edu: 'Educational content · not advice', foot_suite: 'suite',
      hero_eyebrow: 'EC 132/2023 · LC 214/2025 · official data + jurimetrics',
      hero_1: 'Five taxes become three.', hero_2: 'Understand, calculate, decide.',
      hero_sub: 'The free hub of Brazil’s Consumption Tax Reform: sector pages, 399 calculators that explain, real STJ jurimetrics and everything from the official Receita Federal APIs.',
      hero_btn1: 'Choose my sector', hero_btn2: 'Open calculators',
      scrub_label: 'Drag to see the transition in 3D',
      sec_setores: 'What changes in your sector', sec_setores_lead: 'Each page brings the key changes, 20 legal understandings, attention points, email templates and FAQ.',
      sec_nav: 'Everything in short pages', sec_faq: 'Frequently asked questions',
      calc_btn: 'Calculate', pdf_btn: 'Download PDF report', copy_btn: 'Copy email', copied: 'Copied ✓',
      ex_formula: 'Formula', ex_example: 'Worked example', ex_interpret: 'How to interpret',
      faq_calc: 'Calculator FAQ', related: 'Related calculators', sector_link: 'Full sector page: what changes, 20 understandings and attention points',
      orient: 'Indicative result. Reference rates are estimates; the final rate will be set by Senate resolution. Official calculation: Receita Federal APIs. Not legal or accounting advice.',
      legal_note: 'Legal content in Portuguese (official source). Interface and calculators translated.',
      crumbs_home: 'Home', crumbs_calc: 'Calculators',
      lang_name: 'English'
    },
    zh: {
      nav_setores: '行业', nav_calc: '计算器', nav_div: '争议', nav_receita: '税务局 API', nav_dash: '仪表板',
      foot_edu: '教育内容 · 非专业建议', foot_suite: '套件',
      hero_eyebrow: 'EC 132/2023 · LC 214/2025 · 官方数据 + 司法计量',
      hero_1: '五税归三。', hero_2: '理解、计算、决策。',
      hero_sub: '巴西消费税改革免费中心：行业页面、399 个带讲解的计算器、STJ 真实司法计量，以及联邦税务局官方 API 全览。',
      hero_btn1: '选择我的行业', hero_btn2: '打开计算器',
      scrub_label: '拖动查看 3D 过渡',
      sec_setores: '您行业的变化', sec_setores_lead: '每个页面包含关键变化、20 条法律见解、注意事项、邮件模板和常见问题。',
      sec_nav: '短页面，全内容', sec_faq: '常见问题',
      calc_btn: '计算', pdf_btn: '下载 PDF 报告', copy_btn: '复制邮件', copied: '已复制 ✓',
      ex_formula: '公式', ex_example: '示例', ex_interpret: '如何解读',
      faq_calc: '计算器常见问题', related: '相关计算器', sector_link: '完整行业页面：变化、20 条见解与注意事项',
      orient: '结果仅供参考。参考税率为估计值；最终税率将由参议院决议确定。官方计算：联邦税务局 API。非法律或会计建议。',
      legal_note: '法律内容为葡萄牙语（官方来源）。界面与计算器已翻译。',
      crumbs_home: '首页', crumbs_calc: '计算器',
      lang_name: '中文'
    }
  };

  const ENGINES_I18N = {
    en: {
      carga: ['Standard IBS/CBS load', 'Tax on the operation value with the reference rate and sector reduction.'],
      teste2026: ['2026 test phase', 'CBS 0.9% + IBS 0.1%, offset against current PIS/COFINS.'],
      cbs2027: ['Full CBS 2027 + IS', 'PIS/COFINS extinct; reference CBS + Selective Tax.'],
      transicao: ['Load by transition year', 'Year-by-year total load: ICMS/ISS fall 90→60% (2029–2032) as IBS rises.'],
      'simples-das': ['Simples: effective DAS', 'DAS estimate from the informed effective rate (check official LC 123 tables).'],
      'simples-comp': ['Simples vs. regular regime', 'Compares unified DAS with IBS/CBS outside, net of input credits.'],
      split: ['Split payment & cash', 'Tax segregated at settlement: net received and cost of the term.'],
      cashback: ['Cashback / refund', 'Estimated refund for low-income CadÚnico families.'],
      seletivo: ['Selective Tax', 'IS by category, integrated into the IBS/CBS base.'],
      cesta: ['Basic basket savings', 'National basket items at zero rate: savings vs. full taxation.'],
      red60: ['60% reduction', 'Health, education, devices and listed items: 60% rate reduction.'],
      red30: ['30% reduction (professions)', 'Regulated professions in professional societies: 30% reduction.'],
      creditos: ['Assessment with credits', 'Output debits minus broad financial input credits.'],
      exporta: ['Exports & refund', 'Immune output with credit maintenance: balance to refund.'],
      importa: ['Goods import', 'IBS/CBS on customs value + II + IS.'],
      imovel: ['Real estate operation', 'Sale with adjustment reducer (cost) and social reducer.'],
      margem: ['Price to keep margin', 'Price needed under the new load to preserve current margin.'],
      anual: ['Annual transition impact', 'Annualized savings or increase: current vs. RTC net of credits.'],
      difal: ['DIFAL vs. RTC destination', 'Interstate rate differential today vs. full destination taxation.']
    },
    zh: {
      carga: ['标准 IBS/CBS 税负', '按参考税率与行业减免对交易值计税。'],
      teste2026: ['2026 测试阶段', 'CBS 0.9% + IBS 0.1%，可抵扣现行 PIS/COFINS。'],
      cbs2027: ['2027 全额 CBS + IS', 'PIS/COFINS 取消；参考 CBS + 选择性税。'],
      transicao: ['过渡年度税负', '逐年总税负：ICMS/ISS 降至 90→60%（2029–2032），IBS 同步上升。'],
      'simples-das': ['Simples：实际 DAS', '按申报实际税率估算 DAS（请核对 LC 123 官方表）。'],
      'simples-comp': ['Simples vs 常规税制', '比较统一 DAS 与外部 IBS/CBS（扣除进项抵免）。'],
      split: ['Split payment 与现金', '结算时分离税款：实收净额与账期成本。'],
      cashback: ['返税 / 退税', '低收入 CadÚnico 家庭估算退税。'],
      seletivo: ['选择性税', '按类别征收 IS，并入 IBS/CBS 税基。'],
      cesta: ['基本菜篮节省', '国家菜篮清单零税率：相对全额征税的节省。'],
      red60: ['减免 60%', '医疗、教育、器械及清单项目：税率减免 60%。'],
      red30: ['减免 30%（职业）', '受监管职业的专业会社：减免 30%。'],
      creditos: ['抵免核算', '销项减去广泛财务进项抵免。'],
      exporta: ['出口与退税', '出口免税并保留抵免：应退余额。'],
      importa: ['货物进口', '完税价格 + II + IS 上的 IBS/CBS。'],
      imovel: ['不动产交易', '出售适用调整减除（成本）与社会减除。'],
      margem: ['保持利润的价格', '新税负下保持当前利润所需价格。'],
      anual: ['过渡年度影响', '年度节省或增加：现行 vs RTC（扣除抵免）。'],
      difal: ['DIFAL vs RTC 目的地', '现行州际税差 vs 目的地全额征税。']
    }
  };

  const PRESETS_I18N = {
    en: { geral: 'General', varejo: 'Retail', atacado: 'Wholesale', industria: 'Industry', servicos: 'Services', tech: 'Technology', saude: 'Healthcare', educacao: 'Education', agro: 'Agribusiness', alimentos: 'Food & beverages', energia: 'Electric energy', combustiveis: 'Fuels', transporte: 'Transport', logistica: 'Logistics', construcao: 'Construction', imobiliario: 'Real estate', financeiro: 'Financial', seguros: 'Insurance', telecom: 'Telecom', mineracao: 'Mining', turismo: 'Tourism & hospitality' },
    zh: { geral: '通用', varejo: '零售', atacado: '批发', industria: '工业', servicos: '服务业', tech: '科技', saude: '医疗', educacao: '教育', agro: '农业', alimentos: '食品饮料', energia: '电力', combustiveis: '燃料', transporte: '运输', logistica: '物流', construcao: '建筑', imobiliario: '房地产', financeiro: '金融', seguros: '保险', telecom: '电信', mineracao: '矿业', turismo: '旅游酒店' }
  };

  const lang = () => localStorage.getItem('rtc-lang') || 'pt';
  window.T = (k, fb) => (DICT[lang()] && DICT[lang()][k]) || fb || k;

  function apply() {
    const L = lang();
    document.documentElement.lang = L === 'zh' ? 'zh-CN' : L;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (DICT[L][k] != null) el.textContent = DICT[L][k];
    });
    if (window.RTC_CALCS && ENGINES_I18N[L]) {
      window.RTC_CALCS.ENGINES.forEach(e => {
        const t = ENGINES_I18N[L][e.id];
        if (t) { e._nomePt = e._nomePt || e.nome; e._descPt = e._descPt || e.desc; e.nome = t[0]; e.desc = t[1]; }
      });
      if (PRESETS_I18N[L]) {
        window.RTC_CALCS.PRESETS.forEach(p => {
          p._nomePt = p._nomePt || p.nome;
          p.nome = PRESETS_I18N[L][p.id] || p._nomePt;
        });
      }
      window.RTC_CALCS.catalog.forEach(c => {
        const e = window.RTC_CALCS.ENGINES.find(x => x.id === c.engine);
        const p = window.RTC_CALCS.PRESETS.find(x => x.id === c.preset);
        if (e && p) c.titulo = e.nome + ' — ' + p.nome;
      });
    }
    if (window.CALC_PAGE && window.RTC_CALCS) {
      const item = window.RTC_CALCS.catalog.find(c => c.id === window.CALC_PAGE.id);
      const h1 = document.querySelector('.calc-main h1');
      if (item && h1) {
        const e = window.RTC_CALCS.ENGINES.find(x => x.id === item.engine);
        const p = window.RTC_CALCS.PRESETS.find(x => x.id === item.preset);
        if (e && p) h1.textContent = e.nome + ' — ' + p.nome;
      }
    }
    document.querySelectorAll('#calcForm button[type=submit]').forEach(b => b.textContent = T('calc_btn'));
    const pdf = document.getElementById('calcPdf'); if (pdf) pdf.textContent = T('pdf_btn');
    document.querySelectorAll('.legal-note').forEach(n => n.textContent = T('legal_note'));
    document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('active', b.dataset.lang === L));
  }

  function mountSwitcher() {
    const bar = document.querySelector('.topbar');
    if (!bar || bar.querySelector('.lang-switch')) return;
    const sw = document.createElement('div');
    sw.className = 'lang-switch';
    [['pt', 'PT'], ['en', 'EN'], ['zh', '中文']].forEach(([l, label]) => {
      const b = document.createElement('button');
      b.dataset.lang = l; b.textContent = label;
      b.setAttribute('aria-label', DICT[l].lang_name);
      b.addEventListener('click', () => { localStorage.setItem('rtc-lang', l); apply(); });
      sw.append(b);
    });
    bar.append(sw);
  }

  window.RTC_I18N = { apply, mountSwitcher, DICT };
  document.addEventListener('DOMContentLoaded', () => { mountSwitcher(); apply(); });
})();
