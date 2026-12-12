/** Light pastel fills until real product media is wired. */
const PASTELS = [
  '#e0f2fe',
  '#fef2f2',
  '#fce7f3',
  '#ecfdf5',
  '#fef3c7',
  '#f3e8ff',
  '#ffe4e6',
  '#e2e8f0',
] as const;

const CATEGORY_PASTEL: Record<string, string> = {
  new: '#e0f2fe',
  essentials: '#ecfdf5',
  gifts: '#fce7f3',
  sale: '#ffe4e6',
};

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function productPlaceholderColor(productId: string, categoryId?: string): string {
  if (categoryId) {
    const byCategory = CATEGORY_PASTEL[categoryId];
    if (byCategory) return byCategory;
  }
  return PASTELS[hashId(productId) % PASTELS.length] ?? PASTELS[0];
}