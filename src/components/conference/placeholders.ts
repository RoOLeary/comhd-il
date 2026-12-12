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

const TRACK_FILL: Record<string, string> = {
  Keynotes: '#fef2f2',
  Engineering: '#e0f2fe',
  Leadership: '#ecfdf5',
  Workshops: '#f3e8ff',
  'Press briefings': '#fef3c7',
};

function hashKey(key: string): number {
  let h = 0;
  for (let i = 0; i < key.length; i += 1) h = (h * 31 + key.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function talkPlaceholderColor(sessionId: string, track?: string): string {
  if (track && TRACK_FILL[track]) return TRACK_FILL[track];
  return PASTELS[hashKey(sessionId) % PASTELS.length] ?? PASTELS[0];
}

export function speakerPlaceholderColor(name: string): string {
  return PASTELS[hashKey(name.toLowerCase()) % PASTELS.length] ?? PASTELS[0];
}