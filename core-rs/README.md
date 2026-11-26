# tributo-core — motor único Rust (WASM + Tauri 2)

Fonte de verdade dos cálculos da Reforma Tributária (IBS/CBS/IS) para o site
tributo.tech (WASM) e o app desktop/mobile (Tauri 2 nativo). Zero divergência
entre web e app: os mesmos testes rodam nos dois alvos.

## Build e testes

```bash
cargo test
cargo install wasm-pack
wasm-pack build --target web -- --features wasm
# import init, { calcular_carga } from './pkg/tributo_core.js';
```

## App Tauri 2 (desktop + iOS + Android)

```bash
npm create tauri-app@latest tributo-app
# substitua src-tauri/ por desktop/src-tauri/ e ajuste o path do tributo-core
cargo tauri dev
cargo tauri android init && cargo tauri android build
cargo tauri ios init && cargo tauri ios build
```

## Aprovação rápida nas lojas (checklist)

iOS (App Store 4.2 — funcionalidade mínima) e Play rejeitam casca de site.
O app precisa de valor nativo real:

1. **Offline primeiro**: SQLite com legislação, divergências e histórico.
2. **PDF nativo** com compartilhamento.
3. **Arquivos**: abrir/validar XML de NF-e/NFS-e (share extension no iOS).
4. **Biometria**: Face ID/fingerprint para a carteira de clientes.
5. **Notificações**: marcos da transição e regulamentações.
6. **Widgets/atalhos** de cálculo rápido.
7. Screenshots reais do app offline; categoria Finanças; política de privacidade.

Com 1–4 implementados, a revisão tende a ser rápida (dias).

## Paridade web ↔ nativo

- `src/lib.rs` é a única implementação das fórmulas.
- O motor JS do site deve migrar para chamar o WASM deste crate.
- CI: `cargo test` + `wasm-pack build` + teste de integração no browser.

## Aviso

Resultados orientativos. Alíquotas de referência são estimativas; a final será
fixada por resolução do Senado. Cálculo oficial: APIs abertas da Receita Federal.
Conteúdo educacional — não é aconselhamento jurídico ou contábil.
