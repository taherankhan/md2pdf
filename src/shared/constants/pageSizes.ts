export type PdfPageSize = 'A4' | 'A3' | 'A5' | 'Letter' | 'Legal';

export interface PageSizeDefinition {
  id: PdfPageSize;
  label: string;
  widthMm: number;
  heightMm: number;
  desc: string;
}

export const PDF_PAGE_SIZES: Record<PdfPageSize, PageSizeDefinition> = {
  A4: { id: 'A4', label: 'A4', widthMm: 210, heightMm: 297, desc: '210 × 297 mm' },
  A3: { id: 'A3', label: 'A3', widthMm: 297, heightMm: 420, desc: '297 × 420 mm' },
  A5: { id: 'A5', label: 'A5', widthMm: 148, heightMm: 210, desc: '148 × 210 mm' },
  Letter: { id: 'Letter', label: 'Letter', widthMm: 216, heightMm: 279, desc: '8.5 × 11 in' },
  Legal: { id: 'Legal', label: 'Legal', widthMm: 216, heightMm: 356, desc: '8.5 × 14 in' },
};

export const DEFAULT_PDF_PAGE_SIZE: PdfPageSize = 'A4';
