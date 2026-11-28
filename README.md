# tributo.tech ◈

Hub gratuito da **Reforma Tributária do Consumo** brasileira (EC 132/2023 · LC 214/2025), parte da suíte do contador [beans.tax](https://beans.tax).

**Trilíngue:** Português · English · 中文 (seletor no topo de todas as páginas).

**No ar:** https://pwrxc7n2.qwenwork.page/ · **GitHub Pages:** https://beanstechbr.github.io/tributo-tech/ (via CI)

## O que tem

| Módulo | Conteúdo |
|---|---|
| Home + hub | Hero 3D da transição (Three.js), calendário 2026–2033 |
| 10 páginas de setor | 5 mudanças-chave, 20 entendimentos com base legal, pontos de atenção, e-mails, FAQ |
| 399 calculadoras | 19 motores × 21 setores — cada uma com fórmula, exemplo, interpretação, FAQ e **relatório PDF** |
| Jurimetria | Dados reais RAGJur/STJ (11 temas, ~157 mil documentos) com cobertura e nota metodológica |
| 100 divergências | Os debates em curso, com status |
| Legislação | EC 132 dispositivo por dispositivo + blocos da LC 214 |
| 49 planejamentos | Estratégias lícitas com base legal e risco |
| Modelos | Minutas educacionais de ADI, MS, impugnação e consulta |
| APIs Receita | Todos os endpoints dos 3 repos oficiais (MIT) + exemplos curl |
| Conectores IA | Servidor MCP local + configs Claude/Copilot/GPT/Qwen/Mistral |
| Academia | 30 cursos de 10h (currículos) + pipeline ModelScope |
| E-book | Guia completo (~100 páginas) em HTML e PDF |
| core-rs | Motor Rust único: WASM (site) + Tauri 2 (desktop/iOS/Android), com testes |

## i18n

Interface, calculadoras (19 motores + 21 presets), botões e FAQs traduzidos PT/EN/ZH via
`site/js/i18n.js` (dicionários + seletor com persistência em localStorage).
Conteúdo jurídico profundo permanece em português (fonte oficial), com nota traduzida.

## Estrutura

```
├── site/                  ← fontes versionadas (css, js, hub, downloads)
├── core-rs/               ← crate Rust tributo-core + scaffold Tauri 2
├── docs/                  ← minuta de e-mail institucional à Receita Federal
├── .github/workflows/     ← CI: espelha o site publicado → GitHub Pages
└── (zip de release)       ← build completo: 414 páginas + e-book PDF
```

O build completo (414 páginas estáticas geradas, data.js, e-book) é distribuído
no zip de release e servido pelo CI a partir do site publicado — as páginas
geradas não são versionadas (saída de build).

## Rodar local

```bash
# site completo (zip de release):
unzip tributo-tech-completo.zip
cd reforma-tributaria-hub && python3 -m http.server 8000

# motor Rust:
cd core-rs && cargo test
wasm-pack build --target web -- --features wasm   # WASM p/ o site
```

## APIs oficiais da Receita (MIT)

- [calculadora-rtc-regime-regular](https://github.com/ReceitaFederal/calculadora-rtc-regime-regular) — cálculo oficial CBS/IBS/IS, XML, dados abertos
- [calculadora-rtc-simples-nacional](https://github.com/ReceitaFederal/calculadora-rtc-simples-nacional) — Simples Nacional
- [calculadora-rtc-gerador-danfse](https://github.com/ReceitaFederal/calculadora-rtc-gerador-danfse) — DANFSe em PDF (Go)

## Avisos

Conteúdo educacional de própria autoria — **não é aconselhamento jurídico ou contábil**.
Calculadoras orientativas; alíquotas de referência (26,5–28%) são estimativas.
Jurimetria: taxa de provimento no corpus do STJ (dominado por recursos da Fazenda)
**não** é probabilidade de vitória do contribuinte — leia a nota metodológica.

Licença MIT © 2026 beans.tech.br
