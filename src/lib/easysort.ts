const FILES: [name: string, folder: string][] = [
  ['photo.jpg', 'Images'],
  ['report.pdf', 'Documents'],
  ['setup.exe', 'Installers'],
  ['trip.mp4', 'Videos'],
  ['screenshot (14).png', 'Images'],
  ['notes', 'Other'],
  ['invoice-final-FINAL.pdf', 'Documents'],
];
const FOLDERS = [...new Set(FILES.map(([, f]) => f))].sort();

export type Step = 'idle' | 'dry' | 'run' | 'undo';

export function terminalText(step: Step) {
  const messy = FILES.map(([f]) => f).join('\n');
  switch (step) {
    case 'idle':
      return `$ ls ~/Downloads\n${messy}`;
    case 'dry':
      return `$ easysort sort ~/Downloads\n${FILES.map(([f, d]) => `${f.padEnd(25)}→ ${d}/`).join('\n')}\n\nDry run: nothing has moved.`;
    case 'run':
      return `$ easysort sort ~/Downloads --run\n${FOLDERS.map((d) => `${d}/\n${FILES.filter(([, x]) => x === d).map(([f]) => `  ${f}`).join('\n')}`).join('\n')}\n\n${FILES.length} files moved into ${FOLDERS.length} folders.`;
    case 'undo':
      return `$ easysort undo\n${messy}\n\n${FILES.length} files put back.`;
  }
}
