import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og.js";

const WIDTH = 1125;
const HEIGHT = 432;
const GAP = 30;
const MAX_STAMPS_IN_ONE_ROW = 5;

const [emptyPath, stampedPath, stampsRequiredText, outputFolder] = process.argv.slice(2);
const stampsRequired = Number(stampsRequiredText);

if (
  !emptyPath ||
  !stampedPath ||
  !outputFolder ||
  !Number.isInteger(stampsRequired) ||
  stampsRequired < 1
) {
  console.error(
    "Usage: pnpm admin:create-stamp-images path/to/empty.svg path/to/stamped.svg 6 output/folder",
  );
  process.exit(1);
}

const emptyStamp = toDataUri(emptyPath);
const stampedStamp = toDataUri(stampedPath);
const rows = stampsRequired > MAX_STAMPS_IN_ONE_ROW ? 2 : 1;
const columns = Math.ceil(stampsRequired / rows);
const cellWidth = Math.min((WIDTH - GAP) / columns, 306);
const size = Math.floor(Math.min(cellWidth - GAP, (HEIGHT - GAP) / 2 - GAP / 2));

function toDataUri(path: string): string {
  return `data:image/svg+xml;base64,${readFileSync(path).toString("base64")}`;
}

function stampRow(row: number, stampCount: number) {
  const first = row * columns;
  const stampsInRow = Math.min(columns, stampsRequired - first);
  const children = Array.from({ length: stampsInRow }, (_, column) => ({
    type: "img",
    key: String(column),
    props: {
      src: first + column < stampCount ? stampedStamp : emptyStamp,
      width: size,
      height: size,
      style: { margin: `0 ${(cellWidth - size) / 2}px` },
    },
  }));
  return { type: "div", key: String(row), props: { style: { display: "flex" }, children } };
}

async function renderStamps(stampCount: number): Promise<Buffer> {
  const card = {
    type: "div",
    key: null,
    props: {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: GAP,
      },
      children: Array.from({ length: rows }, (_, row) => stampRow(row, stampCount)),
    },
  };
  const image = new ImageResponse(card, { width: WIDTH, height: HEIGHT });
  return Buffer.from(await image.arrayBuffer());
}

mkdirSync(outputFolder, { recursive: true });
for (let stampCount = 0; stampCount <= stampsRequired; stampCount++) {
  const path = join(outputFolder, `stamps-${stampCount}.png`);
  writeFileSync(path, await renderStamps(stampCount));
  console.log(path);
}
