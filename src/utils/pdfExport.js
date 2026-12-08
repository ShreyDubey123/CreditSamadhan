import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency } from './emiCalculator';

export function exportHistoryToPdf(history) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  // Title
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text('Loan EMI Calculation History', 40, 50);

  // Subtitle / timestamp
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Generated on ${new Date().toLocaleString('en-IN')} • ${history.length} record(s)`,
    40,
    68
  );

  // Table data
  const body = history.map((item, i) => [
    i + 1,
    formatCurrency(item.principal),
    `${item.rate}%`,
    `${item.tenure} yr`,
    formatCurrency(item.emi),
    formatCurrency(item.totalInterest),
    formatCurrency(item.emi * item.tenure * 12),
    new Date(item.createdAt).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  ]);

  autoTable(doc, {
    startY: 84,
    head: [[
      '#',
      'Loan Amount',
      'Rate',
      'Tenure',
      'Monthly EMI',
      'Total Interest',
      'Total Payable',
      'Date',
    ]],
    body,
    theme: 'grid',
    styles: {
      fontSize: 9,
      cellPadding: 6,
      lineColor: [226, 232, 240],
      lineWidth: 0.5,
    },
    headStyles: {
      fillColor: [14, 165, 233],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
    },
    bodyStyles: { textColor: [30, 41, 59] },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { halign: 'center', cellWidth: 26 },
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'right' },
      4: { halign: 'right', textColor: [2, 132, 199], fontStyle: 'bold' },
      5: { halign: 'right', textColor: [217, 119, 6] },
      6: { halign: 'right' },
      7: { halign: 'center' },
    },
    didDrawPage: (data) => {
      // Footer on each page
      const pageCount = doc.internal.getNumberOfPages();
      const pageSize = doc.internal.pageSize;
      const h = pageSize.getHeight();
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(
        `Page ${doc.internal.getCurrentPageInfo().pageNumber} of ${pageCount}`,
        pageSize.getWidth() / 2,
        h - 20,
        { align: 'center' }
      );
    },
  });

  doc.save(`emi-history-${Date.now()}.pdf`);
}