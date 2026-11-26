/* tributo.tech — gerador de relatório PDF das calculadoras (jsPDF + autotable) */
(function () {
  function generate(o) {
    if (!window.jspdf) { alert('Biblioteca de PDF não carregou. Verifique a conexão e tente novamente.'); return; }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = 210, M = 16;
    doc.setFillColor(12, 20, 16); doc.rect(0, 0, W, 34, 'F');
    doc.setTextColor(224, 176, 76); doc.setFont('helvetica', 'bold'); doc.setFontSize(16);
    doc.text('tributo.tech', M, 15);
    doc.setTextColor(233, 241, 234); doc.setFontSize(10); doc.setFont('helvetica', 'normal');
    doc.text('Hub RTC — Reforma Tributária do Consumo · suíte beans.tax', M, 22);
    doc.setFontSize(8); doc.setTextColor(154, 179, 164);
    doc.text('Relatório gerado em ' + new Date().toLocaleString('pt-BR'), M, 28);
    doc.setTextColor(34, 48, 42); doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
    doc.text(doc.splitTextToSize(o.title, W - 2 * M), M, 46);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(92, 107, 96);
    doc.text('Preset de setor: ' + o.setor, M, 56);
    doc.setFillColor(247, 243, 232); doc.roundedRect(M, 62, W - 2 * M, 24, 3, 3, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.setTextColor(184, 134, 11);
    doc.text(String(o.result.big), M + 6, 73);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(92, 107, 96);
    doc.text(String(o.result.bigLabel), M + 6, 80);
    let y = 96;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(34, 48, 42);
    doc.text('Parâmetros informados', M, y); y += 3;
    doc.autoTable({
      startY: y, margin: { left: M, right: M },
      head: [['Parâmetro', 'Valor']],
      body: o.inputs.map(([k, v]) => [k, String(v)]),
      styles: { font: 'helvetica', fontSize: 9, textColor: [51, 65, 58] },
      headStyles: { fillColor: [14, 107, 69], textColor: [255, 255, 255] },
      alternateRowStyles: { fillColor: [247, 243, 232] }
    });
    y = doc.lastAutoTable.finalY + 10;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11);
    doc.text('Resultado detalhado', M, y); y += 3;
    doc.autoTable({
      startY: y, margin: { left: M, right: M },
      head: [['Item', 'Valor']],
      body: o.result.rows.map(([k, v]) => [k, String(v)]),
      styles: { font: 'helvetica', fontSize: 9, textColor: [51, 65, 58] },
      headStyles: { fillColor: [14, 107, 69], textColor: [255, 255, 255] },
      alternateRowStyles: { fillColor: [247, 243, 232] }
    });
    y = doc.lastAutoTable.finalY + 10;
    doc.setFont('helvetica', 'italic'); doc.setFontSize(8); doc.setTextColor(122, 138, 128);
    const aviso = 'Resultado orientativo, gerado por calculadora educacional do Hub RTC (tributo.tech). Alíquotas de referência são estimativas; a alíquota final será fixada por resolução do Senado. Confira as tabelas oficiais e as APIs da Receita Federal antes de decidir. Não constitui aconselhamento jurídico ou contábil. Revisão do conteúdo: Matheus Feijão e Milton (Advogado e Contador).';
    doc.text(doc.splitTextToSize(aviso, W - 2 * M), M, y);
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setFontSize(8); doc.setTextColor(154, 179, 164);
      doc.text('tributo.tech · beans.tax — página ' + i + '/' + pages, M, 290);
    }
    doc.save((o.filename || 'relatorio-rtc') + '.pdf');
  }
  window.RTC_PDF = { generate };
})();
