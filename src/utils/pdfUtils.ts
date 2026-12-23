import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export const MAX_PDF_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validatePdfFile(file: File): string | null {
  if (!file) return 'No file selected.';
  const isPdfMime = file.type === 'application/pdf';
  const isPdfName = file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfMime && !isPdfName) {
    return 'Please select a valid PDF document (.pdf).';
  }
  if (file.size > MAX_PDF_SIZE_BYTES) {
    return 'PDF exceeds the 5 MB file size limit.';
  }
  if (file.size === 0) {
    return 'Selected PDF file is empty.';
  }
  return null;
}

export async function extractTextFromPdfBuffer(buffer: ArrayBuffer): Promise<{ text: string; numPages: number }> {
  const loadingTask = pdfjsLib.getDocument({ data: buffer });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const strings = textContent.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    pageTexts.push(strings.join(' '));
  }

  return {
    text: pageTexts.join('\n\n').trim(),
    numPages: pdf.numPages,
  };
}

export async function renderPdfPageToCanvas(
  source: string | ArrayBuffer,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  scale = 1.35
): Promise<{ numPages: number }> {
  const loadingTask =
    typeof source === 'string'
      ? pdfjsLib.getDocument({ url: source })
      : pdfjsLib.getDocument({ data: source.slice(0) });

  const pdf = await loadingTask.promise;
  const safePage = Math.max(1, Math.min(pageNumber, pdf.numPages));
  const page = await pdf.getPage(safePage);
  const viewport = page.getViewport({ scale });

  const context = canvas.getContext('2d');
  if (!context) {
    return { numPages: pdf.numPages };
  }

  const outputScale = window.devicePixelRatio || 1;
  canvas.width = Math.floor(viewport.width * outputScale);
  canvas.height = Math.floor(viewport.height * outputScale);
  canvas.style.width = `${Math.floor(viewport.width)}px`;
  canvas.style.height = `${Math.floor(viewport.height)}px`;

  context.setTransform(outputScale, 0, 0, outputScale, 0, 0);

  await page.render({
    canvas,
    canvasContext: context,
    viewport,
  }).promise;

  return { numPages: pdf.numPages };
}
