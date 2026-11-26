#!/usr/bin/env node
/* Hub RTC — servidor MCP local (stdio, JSON-RPC 2.0). Node 18+.
 * Coloque este arquivo na mesma pasta de data.json (baixado do Hub).
 * Ferramentas: calcular_rtc, listar_divergencias, jurimetria_setor, consultar_legislacao, planejamentos_setor.
 * Conteúdo educacional; resultados orientativos. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

const HERE = dirname(fileURLToPath(import.meta.url));
const D = JSON.parse(readFileSync(join(HERE, 'data.json'), 'utf8'));

const TOOLS = [
  { name: 'calcular_rtc', description: 'Calcula IBS/CBS estimados: valor da operação, alíquota de referência (%), redução (%) e Imposto Seletivo (%). Orientativo.',
    inputSchema: { type: 'object', properties: { valor: { type: 'number' }, aliquota: { type: 'number', description: 'alíquota de referência %, ex. 27' }, reducao: { type: 'number', description: 'redução %, ex. 60' }, seletivo: { type: 'number', description: 'IS %' } }, required: ['valor'] } },
  { name: 'listar_divergencias', description: 'Busca nas 100 divergências da reforma por termo e/ou status (consolidada, majoritaria, em-discussao, regulamentacao, risco).',
    inputSchema: { type: 'object', properties: { termo: { type: 'string' }, status: { type: 'string' } } } },
  { name: 'jurimetria_setor', description: 'Jurimetria RAGJur (STJ) de um setor: comercio, industria, servicos, tecnologia, saude, agro, energia, transporte, construcao, financeiro. Inclui cobertura e limitações.',
    inputSchema: { type: 'object', properties: { setor: { type: 'string' } }, required: ['setor'] } },
  { name: 'consultar_legislacao', description: 'Busca dispositivos/blocos da EC 132/2023 e LC 214/2025 por termo. Resumos orientativos; confira o inteiro teor no Planalto.',
    inputSchema: { type: 'object', properties: { termo: { type: 'string' } }, required: ['termo'] } },
  { name: 'planejamentos_setor', description: 'Lista estratégias de planejamento tributário (49 no total), opcionalmente filtradas por setor ou termo.',
    inputSchema: { type: 'object', properties: { setor: { type: 'string' }, termo: { type: 'string' } } } }
];

function call(name, args = {}) {
  switch (name) {
    case 'calcular_rtc': {
      const v = +args.valor || 0, a = args.aliquota ?? 27, r = args.reducao ?? 0, is = args.seletivo ?? 0;
      const ef = a * (1 - r / 100);
      const isV = v * is / 100, base = v + isV, trib = base * ef / 100;
      return { valor: v, aliquota_efetiva_pct: +ef.toFixed(2), imposto_seletivo: +isV.toFixed(2), base_ibs_cbs: +base.toFixed(2), ibs_cbs_estimado: +trib.toFixed(2), total_com_tributos: +(v + isV + trib).toFixed(2), aviso: 'Estimativa orientativa. Alíquota de referência é estimativa; confira tabelas oficiais da Receita Federal.' };
    }
    case 'listar_divergencias': {
      const t = (args.termo || '').toLowerCase();
      let list = D.divergencias;
      if (args.status) list = list.filter(d => d.status === args.status);
      if (t) list = list.filter(d => (d.titulo + d.resumo + d.area).toLowerCase().includes(t));
      return { total: list.length, divergencias: list.slice(0, 25) };
    }
    case 'jurimetria_setor': {
      const temas = D.jurimetria.temas.filter(x => x.setor === String(args.setor).toLowerCase());
      return { fonte: D.jurimetria.tribunal, nota_metodologica: D.jurimetria.notaLeitura, metodo: D.jurimetria.metodo, temas };
    }
    case 'consultar_legislacao': {
      const t = String(args.termo || '').toLowerCase();
      const list = D.legislacao.artigos.filter(a => (a.ref + a.tema + a.resumo + a.lei).toLowerCase().includes(t));
      return { nota: D.legislacao.nota, total: list.length, dispositivos: list.slice(0, 20), fontes: D.legislacao.normas };
    }
    case 'planejamentos_setor': {
      const t = (args.termo || '').toLowerCase(), s = (args.setor || '').toLowerCase();
      let list = D.planejamentos;
      if (s) list = list.filter(p => p.setor.toLowerCase().includes(s));
      if (t) list = list.filter(p => (p.titulo + p.estrategia + p.base).toLowerCase().includes(t));
      return { total: list.length, planejamentos: list.slice(0, 20), aviso: 'Planejamento exige substância e propósito negocial; revise com profissional habilitado.' };
    }
    default: throw new Error('Ferramenta desconhecida: ' + name);
  }
}

function send(msg) { process.stdout.write(JSON.stringify(msg) + '\n'); }
function result(id, r) { send({ jsonrpc: '2.0', id, result: r }); }
function error(id, code, message) { send({ jsonrpc: '2.0', id, error: { code, message } }); }

const rl = createInterface({ input: process.stdin });
rl.on('line', line => {
  line = line.trim(); if (!line) return;
  let msg; try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') {
      result(id, { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'hub-rtc', version: '1.0.0' } });
    } else if (method === 'notifications/initialized') {
      /* notificação: sem resposta */
    } else if (method === 'ping') {
      result(id, {});
    } else if (method === 'tools/list') {
      result(id, { tools: TOOLS });
    } else if (method === 'tools/call') {
      const out = call(params.name, params.arguments || {});
      result(id, { content: [{ type: 'text', text: JSON.stringify(out, null, 1) }] });
    } else if (id != null) {
      error(id, -32601, 'Método não suportado: ' + method);
    }
  } catch (e) {
    if (id != null) error(id, -32603, String(e.message || e));
  }
});
