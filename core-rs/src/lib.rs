//! tributo-core — motor único de cálculo da Reforma Tributária do Consumo.
//! Mesma fonte de verdade para o site (WASM) e o app Tauri 2 (nativo).
//! Resultados orientativos; alíquotas de referência são estimativas.

use serde::{Deserialize, Serialize};

/// Parâmetros de uma operação/setor. Percentuais em pontos (27.0 = 27%).
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Params {
    pub valor: f64,
    #[serde(default = "d_aliq")]
    pub aliquota: f64, // alíquota de referência estimada (26.5–28)
    #[serde(default)]
    pub reducao: f64, // 0, 30, 40, 60, 100
    #[serde(default)]
    pub seletivo: f64, // IS %
}
fn d_aliq() -> f64 { 27.0 }

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Linha { pub item: String, pub valor: String }

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Resultado {
    pub principal: f64,
    pub rotulo: String,
    pub linhas: Vec<Linha>,
}

fn brl(v: f64) -> String { format!("R$ {:.2}", v).replace('.', ",") }
fn pct(v: f64) -> String { format!("{:.2}%", v).replace('.', ",") }
fn linha(item: &str, valor: String) -> Linha { Linha { item: item.into(), valor } }

/// Alíquota efetiva após redução setorial.
pub fn aliquota_efetiva(p: &Params) -> f64 {
    (p.aliquota * (1.0 - p.reducao / 100.0)).max(0.0)
}

/// Carga padrão IBS/CBS sobre o valor da operação.
pub fn carga_padrao(p: &Params) -> Resultado {
    let a = aliquota_efetiva(p);
    let t = p.valor * a / 100.0;
    Resultado {
        principal: t,
        rotulo: "IBS + CBS estimados".into(),
        linhas: vec![
            linha("Base de cálculo", brl(p.valor)),
            linha("Alíquota efetiva", pct(a)),
            linha("Total com tributo", brl(p.valor + t)),
        ],
    }
}

/// Fase de teste 2026: CBS 0,9% + IBS 0,1%, compensáveis com PIS/COFINS.
pub fn teste_2026(valor: f64, pis_cofins: f64, dispensa: bool) -> Resultado {
    let cbs = valor * 0.009;
    let ibs = valor * 0.001;
    let total = cbs + ibs;
    let comp = total.min(pis_cofins);
    let recolher = if dispensa { 0.0 } else { (total - comp).max(0.0) };
    Resultado {
        principal: recolher,
        rotulo: "A recolher em 2026 (após compensação)".into(),
        linhas: vec![
            linha("CBS 0,9%", brl(cbs)),
            linha("IBS 0,1%", brl(ibs)),
            linha("Compensação com PIS/COFINS", brl(comp)),
        ],
    }
}

/// Fator de redução de ICMS/ISS por ano (EC 132, ADCT).
pub fn fator_transicao(ano: u16) -> f64 {
    match ano {
        2029 => 0.9, 2030 => 0.8, 2031 => 0.7, 2032 => 0.6,
        a if a >= 2033 => 0.0,
        _ => 1.0,
    }
}

/// Carga total por ano da transição.
pub fn carga_transicao(valor: f64, ano: u16, icms: f64, iss: f64, pc: f64, cbs_ref: f64, ibs_ref: f64, reducao: f64) -> Resultado {
    let f = fator_transicao(ano);
    let antigos = (icms + iss) * f;
    let pc_ano = if ano <= 2026 { pc } else { 0.0 };
    let cbs = if ano <= 2026 { 0.9 } else { cbs_ref };
    let ibs = if ano <= 2028 { 0.1 } else { ibs_ref * (1.0 - f) };
    let red = 1.0 - reducao / 100.0;
    let total = antigos + pc_ano + (cbs + ibs) * red;
    Resultado {
        principal: total,
        rotulo: format!("Carga total estimada em {}", ano),
        linhas: vec![
            linha("ICMS/ISS reduzidos", pct(antigos)),
            linha("PIS/COFINS", pct(pc_ano)),
            linha("CBS", pct(cbs * red)),
            linha("IBS", pct(ibs * red)),
            linha("Valor dos tributos", brl(valor * total / 100.0)),
        ],
    }
}

/// Split payment: líquido recebido e custo de capital do tributo no prazo.
pub fn split_payment(p: &Params, prazo_dias: f64, taxa_mes: f64) -> Resultado {
    let t = p.valor * aliquota_efetiva(p) / 100.0;
    let liquido = p.valor - t;
    let custo = t * taxa_mes / 100.0 * prazo_dias / 30.0;
    Resultado {
        principal: liquido,
        rotulo: "Líquido recebido (tributo segregado)".into(),
        linhas: vec![
            linha("Tributo segregado", brl(t)),
            linha("Custo de capital no prazo", brl(custo)),
        ],
    }
}

/// Apuração com créditos financeiros amplos.
pub fn apuracao_creditos(vendas: f64, compras: f64, p: &Params) -> Resultado {
    let a = aliquota_efetiva(p);
    let deb = vendas * a / 100.0;
    let cred = compras * a / 100.0;
    let saldo = deb - cred;
    Resultado {
        principal: saldo.max(0.0),
        rotulo: if saldo >= 0.0 { "A recolher (estimativa)".into() } else { "Saldo credor a transportar/ressarcir".into() },
        linhas: vec![
            linha("Débitos", brl(deb)),
            linha("Créditos", brl(cred)),
            linha("Saldo", brl(saldo)),
        ],
    }
}

/// Imposto Seletivo + IBS/CBS (IS integra a base).
pub fn seletivo(p: &Params, extracao: bool) -> Resultado {
    let mut is_a = p.seletivo;
    if extracao { is_a = if is_a > 0.0 { is_a.min(1.0) } else { 1.0 }; }
    let is = p.valor * is_a / 100.0;
    let base = p.valor + is;
    let ic = base * aliquota_efetiva(p) / 100.0;
    Resultado {
        principal: is + ic,
        rotulo: "IS + IBS/CBS estimados".into(),
        linhas: vec![
            linha("Imposto Seletivo", brl(is)),
            linha("Base IBS/CBS (com IS)", brl(base)),
            linha("IBS/CBS", brl(ic)),
        ],
    }
}

/// Operação imobiliária com redutor de ajuste e redutor social.
pub fn imovel(venda: f64, redutor_ajuste: f64, redutor_social: f64, aliquota: f64) -> Resultado {
    let base = (venda - redutor_ajuste - redutor_social).max(0.0);
    let t = base * aliquota / 100.0;
    Resultado {
        principal: t,
        rotulo: "IBS/CBS estimados na venda".into(),
        linhas: vec![
            linha("Base após redutores", brl(base)),
            linha("Carga sobre o preço", pct(if venda > 0.0 { t / venda * 100.0 } else { 0.0 })),
        ],
    }
}

/// Importação: II + IS + IBS/CBS sobre valor aduaneiro.
pub fn importacao(fob: f64, frete_seguro: f64, ii: f64, p: &Params) -> Resultado {
    let va = fob + frete_seguro;
    let ii_v = va * ii / 100.0;
    let is = (va + ii_v) * p.seletivo / 100.0;
    let base = va + ii_v + is;
    let ic = base * aliquota_efetiva(p) / 100.0;
    Resultado {
        principal: ii_v + is + ic,
        rotulo: "Tributos estimados na importação".into(),
        linhas: vec![
            linha("Valor aduaneiro", brl(va)),
            linha("II", brl(ii_v)),
            linha("IS", brl(is)),
            linha("IBS/CBS (crédito imediato)", brl(ic)),
        ],
    }
}

#[cfg(feature = "wasm")]
mod wasm;

#[cfg(test)]
mod tests {
    use super::*;

    fn p(valor: f64) -> Params { Params { valor, aliquota: 27.0, reducao: 0.0, seletivo: 0.0 } }

    #[test]
    fn carga_27_porcento() {
        let r = carga_padrao(&p(10000.0));
        assert!((r.principal - 2700.0).abs() < 1e-9);
    }

    #[test]
    fn reducao_60_saude() {
        let mut q = p(10000.0); q.reducao = 60.0;
        let r = carga_padrao(&q);
        assert!((r.principal - 1080.0).abs() < 1e-9);
    }

    #[test]
    fn teste_2026_compensa() {
        let r = teste_2026(100000.0, 925.0, false);
        assert!((r.principal - 75.0).abs() < 1e-9);
        let d = teste_2026(100000.0, 925.0, true);
        assert_eq!(d.principal, 0.0);
    }

    #[test]
    fn fatores_transicao() {
        assert_eq!(fator_transicao(2026), 1.0);
        assert_eq!(fator_transicao(2029), 0.9);
        assert_eq!(fator_transicao(2032), 0.6);
        assert_eq!(fator_transicao(2033), 0.0);
    }

    #[test]
    fn transicao_2033_so_novos() {
        let r = carga_transicao(10000.0, 2033, 18.0, 5.0, 9.25, 9.3, 17.7, 0.0);
        assert!((r.principal - 27.0).abs() < 1e-9);
    }

    #[test]
    fn split_segrega() {
        let r = split_payment(&p(10000.0), 30.0, 1.2);
        assert!((r.principal - 7300.0).abs() < 1e-9);
    }

    #[test]
    fn creditos_saldo_credor() {
        let r = apuracao_creditos(50000.0, 80000.0, &p(0.0));
        assert!(r.principal == 0.0);
        assert!(r.rotulo.contains("credor"));
    }

    #[test]
    fn is_integra_base() {
        let mut q = p(1000.0); q.seletivo = 10.0;
        let r = seletivo(&q, false);
        assert!((r.principal - 397.0).abs() < 1e-9);
    }

    #[test]
    fn extracao_teto_1() {
        let mut q = p(1000.0); q.seletivo = 5.0;
        let r = seletivo(&q, true);
        assert!((r.principal - 282.7).abs() < 1e-9);
    }

    #[test]
    fn imovel_redutores() {
        let r = imovel(500000.0, 300000.0, 100000.0, 27.0);
        assert!((r.principal - 27000.0).abs() < 1e-9);
    }

    #[test]
    fn importacao_encadeada() {
        let r = importacao(50000.0, 5000.0, 14.0, &p(0.0));
        assert!((r.principal - 24629.0).abs() < 1e-9);
    }

    #[test]
    fn paridade_com_js() {
        let r = carga_padrao(&p(50000.0));
        assert!((r.principal - 13500.0).abs() < 1e-9);
    }
}
