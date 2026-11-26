//! Bindings WASM — compile com: wasm-pack build --target web -- --features wasm

use wasm_bindgen::prelude::*;
use crate::*;

fn parse(s: &str) -> Result<Params, JsValue> {
    serde_json::from_str(s).map_err(|e| JsValue::from_str(&e.to_string()))
}
fn out(r: Resultado) -> String { serde_json::to_string(&r).unwrap() }

#[wasm_bindgen]
pub fn calcular_carga(params_json: &str) -> Result<String, JsValue> {
    Ok(out(carga_padrao(&parse(params_json)?)))
}

#[wasm_bindgen]
pub fn calcular_teste_2026(valor: f64, pis_cofins: f64, dispensa: bool) -> String {
    out(teste_2026(valor, pis_cofins, dispensa))
}

#[wasm_bindgen]
pub fn calcular_transicao(valor: f64, ano: u16, icms: f64, iss: f64, pc: f64, cbs: f64, ibs: f64, reducao: f64) -> String {
    out(carga_transicao(valor, ano, icms, iss, pc, cbs, ibs, reducao))
}

#[wasm_bindgen]
pub fn calcular_split(params_json: &str, prazo_dias: f64, taxa_mes: f64) -> Result<String, JsValue> {
    Ok(out(split_payment(&parse(params_json)?, prazo_dias, taxa_mes)))
}

#[wasm_bindgen]
pub fn calcular_creditos(vendas: f64, compras: f64, params_json: &str) -> Result<String, JsValue> {
    Ok(out(apuracao_creditos(vendas, compras, &parse(params_json)?)))
}

#[wasm_bindgen]
pub fn calcular_seletivo(params_json: &str, extracao: bool) -> Result<String, JsValue> {
    Ok(out(seletivo(&parse(params_json)?, extracao)))
}

#[wasm_bindgen]
pub fn calcular_imovel(venda: f64, redutor_ajuste: f64, redutor_social: f64, aliquota: f64) -> String {
    out(imovel(venda, redutor_ajuste, redutor_social, aliquota))
}

#[wasm_bindgen]
pub fn calcular_importacao(fob: f64, frete_seguro: f64, ii: f64, params_json: &str) -> Result<String, JsValue> {
    Ok(out(importacao(fob, frete_seguro, ii, &parse(params_json)?)))
}
