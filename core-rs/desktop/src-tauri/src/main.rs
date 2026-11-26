// Tauri 2 — comandos nativos que chamam o MESMO tributo-core do site.

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tributo_core::{self as core, Params};

#[tauri::command]
fn calcular_carga(params: Params) -> core::Resultado {
    core::carga_padrao(&params)
}

#[tauri::command]
fn calcular_teste_2026(valor: f64, pis_cofins: f64, dispensa: bool) -> core::Resultado {
    core::teste_2026(valor, pis_cofins, dispensa)
}

#[tauri::command]
fn calcular_transicao(valor: f64, ano: u16, icms: f64, iss: f64, pc: f64, cbs: f64, ibs: f64, reducao: f64) -> core::Resultado {
    core::carga_transicao(valor, ano, icms, iss, pc, cbs, ibs, reducao)
}

#[tauri::command]
fn calcular_split(params: Params, prazo_dias: f64, taxa_mes: f64) -> core::Resultado {
    core::split_payment(&params, prazo_dias, taxa_mes)
}

#[tauri::command]
fn calcular_creditos(vendas: f64, compras: f64, params: Params) -> core::Resultado {
    core::apuracao_creditos(vendas, compras, &params)
}

#[tauri::command]
fn calcular_seletivo(params: Params, extracao: bool) -> core::Resultado {
    core::seletivo(&params, extracao)
}

#[tauri::command]
fn calcular_imovel(venda: f64, redutor_ajuste: f64, redutor_social: f64, aliquota: f64) -> core::Resultado {
    core::imovel(venda, redutor_ajuste, redutor_social, aliquota)
}

#[tauri::command]
fn calcular_importacao(fob: f64, frete_seguro: f64, ii: f64, params: Params) -> core::Resultado {
    core::importacao(fob, frete_seguro, ii, &params)
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_sql::Builder::default().build())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            calcular_carga, calcular_teste_2026, calcular_transicao,
            calcular_split, calcular_creditos, calcular_seletivo,
            calcular_imovel, calcular_importacao
        ])
        .run(tauri::generate_context!())
        .expect("erro ao iniciar tributo.tech desktop");
}

fn main() { run() }
