import { mkdir, writeFile } from 'node:fs/promises';

const output = new URL('../public/images/360/', import.meta.url);
await mkdir(output, { recursive: true });

const car = `
  <ellipse cx="800" cy="690" rx="470" ry="42" fill="#8d8982" opacity=".32"/>
  <g transform="translate(0 35)">
    <path d="M295 555C310 498 374 436 470 405L660 345C714 328 770 326 821 332L1010 352C1090 361 1150 394 1198 446L1274 528C1299 556 1305 590 1290 620L1252 681H270L240 626Z" fill="#17191a"/>
    <path d="M475 407L659 353C713 337 766 334 819 340L993 359C1042 365 1080 384 1115 410L1175 460L456 469Z" fill="#526169"/>
    <path d="M820 340L818 464" stroke="#111" stroke-width="16"/>
    <path d="M296 568L1254 552" stroke="#717374" stroke-width="4"/>
    <path d="M1182 448L1258 513L1286 556L1201 551Z" fill="#edf4f2"/>
    <path d="M322 536L407 500L446 530L337 566Z" fill="#d2e1e3"/>
    <circle cx="478" cy="673" r="118" fill="#090a0b"/>
    <circle cx="478" cy="673" r="82" fill="#343637"/>
    <circle cx="478" cy="673" r="49" fill="#737677"/>
    <circle cx="478" cy="673" r="15" fill="#111"/>
    <circle cx="1090" cy="673" r="118" fill="#090a0b"/>
    <circle cx="1090" cy="673" r="82" fill="#343637"/>
    <circle cx="1090" cy="673" r="49" fill="#737677"/>
    <circle cx="1090" cy="673" r="15" fill="#111"/>
  </g>`;

for (let index = 0; index < 12; index += 1) {
  const angle = index * 30;
  const shift = Math.round(Math.sin((angle * Math.PI) / 180) * 42);
  const scale = 0.94 + Math.abs(Math.cos((angle * Math.PI) / 180)) * 0.06;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
  <rect width="1600" height="900" fill="#d5d1ca"/>
  <path d="M0 660L1600 590V900H0Z" fill="#c1bdB6"/>
  <g transform="translate(${shift} 0) scale(${scale})" transform-origin="800 450">
    ${car}
  </g>
  <text x="80" y="830" fill="#6d6963" font-family="Arial" font-size="24" letter-spacing="4">PLACEHOLDER FRAME ${String(index + 1).padStart(2, '0')} / 12 · ${angle}°</text>
</svg>`;
  await writeFile(new URL(`frame-${String(index + 1).padStart(2, '0')}.svg`, output), svg);
}
