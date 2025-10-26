const express = require('express');
const { PDFDocument } = require('pdf-lib');

const app = express();
const port = 3000;

app.use(express.json({ limit: '50mb' })); // Aumenta o limite para suportar arquivos grandes

app.post('/merge-pdfs', async (req, res) => {
  try {
    const { base64pdfs } = req.body;

    if (!base64pdfs || !Array.isArray(base64pdfs) || base64pdfs.length < 2) {
      return res.status(400).send('É necessário fornecer um array de PDFs em base64 com pelo menos dois elementos.');
    }

    const mergedPdf = await PDFDocument.create();

    for (const base64String of base64pdfs) {
      const pdfBytes = Buffer.from(base64String, 'base64');
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=merged.pdf');
    res.send(Buffer.from(mergedPdfBytes));

  } catch (error) {
    console.error('Erro ao juntar PDFs:', error);
    res.status(500).send('Erro interno do servidor');
  }
});

app.listen(port, () => {
  console.log(`API de fusão de PDFs rodando na porta ${port}`);
});
