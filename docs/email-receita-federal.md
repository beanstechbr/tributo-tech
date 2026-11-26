# E-mail à Receita Federal — parabenização pelos repositórios abertos da RTC

> **Minuta pronta para envio.** Substitua os campos entre colchetes.
> Canais oficiais sugeridos: formulário "Fale Conosco" da Receita Federal
> (gov.br/receitafederal), ou issues/discussions nos próprios repositórios
> github.com/ReceitaFederal. Não há endereço de e-mail público inventado aqui.

---

**Assunto:** Parabenização pela abertura das calculadoras da Reforma Tributária — e uma contribuição da comunidade

Prezados servidores da Receita Federal do Brasil,

Escrevo para parabenizar a equipe pela publicação, em código aberto (licença MIT), dos três repositórios da Reforma Tributária do Consumo:

- **calculadora-rtc-regime-regular** — cálculo oficial de CBS, IBS e Imposto Seletivo, com base de cálculo unificada, geração e validação de XML e dados abertos (CST, cClassTrib, NCM/NBS, alíquotas de referência);
- **calculadora-rtc-simples-nacional** — o mesmo rigor para o regime do Simples Nacional;
- **calculadora-rtc-gerador-danfse** — a geração do DANFSe em PDF a partir do XML da NFS-e.

Em mais de duas décadas de transformações fiscais, raras vezes o Brasil viu o fisco abrir, com essa completude, a lógica de cálculo e os documentos fiscais de uma reforma dessa escala. A decisão de publicar APIs com tabelas oficiais, documentação Swagger, testes com cobertura e perfil offline tem três efeitos práticos imensos:

1. **Segurança jurídica na transição 2026–2033** — desenvolvedores e contadores podem conferir o cálculo contra a fonte oficial, reduzindo erro de emissão e litígio desnecessário;
2. **Conformidade por desenho** — a classificação tributária (cClassTrib) e a base unificada deixam de ser caixa-preta e passam a ser contrato público verificável;
3. **Ecossistema** — milhares de empresas de software, ERPs e escritórios contábeis conseguem se adequar no prazo, sem depender de interpretação isolada da norma.

É um exemplo de administração pública que merece registro e reconhecimento — e que esperamos ver continuado na regulamentação do Comitê Gestor e nos leiautes futuros.

Como contribuição da comunidade, apresento o **tributo.tech** (https://pwrxc7n2.qwenwork.page/ · código em https://github.com/beanstechbr/tributo-tech), hub educacional gratuito que construímos sobre esse ecossistema:

- 399 calculadoras de simulação **que explicam** (fórmula, exemplo resolvido, interpretação e FAQ), com relatório em PDF para o contador levar ao cliente;
- 10 páginas por setor com o que muda, pontos de atenção e modelos de comunicação;
- jurimetria de fontes públicas com nota metodológica honesta;
- uma página dedicada a **documentar e difundir todos os endpoints dos três repositórios**, com exemplos de integração — deixando claro que o cálculo oficial é o das APIs da Receita, e que nossas ferramentas são orientativas, para decisão e educação.

O posicionamento é deliberado: **simulação e educação na comunidade; cálculo oficial e conformidade na Receita**. Queremos que o contribuinte chegue ao documento fiscal emitido pelas regras oficiais tendo entendido o porquê de cada número.

Coloco-me à disposição para:
- reportar inconsistências ou sugestões de documentação que encontrarmos no uso das APIs (via issues, com respeito ao processo de vocês);
- compartilhar materiais educacionais de transição que possam ser úteis à orientação ao contribuinte;
- colaborar com testes de integração da comunidade, se houver interesse.

Parabéns, novamente, pelo trabalho e pela coragem institucional de abrir. O Brasil agradece.

Respeitosamente,

**[Matheus Feijão]**
tributo.tech · suíte beans.tax
[e-mail de contato] · [telefone]
Revisão técnico-jurídica e contábil: Milton (Advogado e Contador)

---

*Nota interna: minuta de cortesia institucional. Não enviar automaticamente; revisar remetente e canal antes do protocolo. Conteúdo educacional, sem aconselhamento jurídico.*
