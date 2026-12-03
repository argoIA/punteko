import font from "./hershey-script.json";

type Point = [number, number];
type Line = [Point, ...Point[]];
type Glyph = { advance: number; strokes: Line[] };

const glyphs = font.glyphs as unknown as Partial<Record<string, Glyph>>;
const JOIN_DISTANCE = 1.5;
const MARGIN = 1.5;

export function write(text: string) {
  const letters = [...text.normalize("NFC")].map((letter) => glyphs[letter]);

  if (!letters.every((letter) => letter !== undefined)) {
    return null;
  }

  const lines = joinLetters(letters);
  const totalLength = lines.reduce((sum, line) => sum + lengthOf(line), 0);
  let start = 0;

  const strokes = lines.map((line) => {
    const stroke = { path: smoothPath(line), start, duration: lengthOf(line) / totalLength };
    start += stroke.duration;
    return stroke;
  });

  return { strokes, box: boundingBox(lines.flat()) };
}

function joinLetters(letters: Glyph[]): Line[] {
  const lines: Line[] = [];
  let offset = 0;

  for (const { advance, strokes } of letters) {
    for (const stroke of strokes) {
      const [first, ...rest] = stroke.map(([x, y]) => [x + offset, -y]) as Line;
      const connected = lines.find((line) => distance(line.at(-1)!, first) < JOIN_DISTANCE);

      if (connected) {
        connected.push(...rest);
      } else {
        lines.push([first, ...rest]);
      }
    }
    offset += advance;
  }

  return lines;
}

function smoothPath([first, ...rest]: Line): string {
  let previous = first;

  const curves = rest.map((point) => {
    const middle: Point = [(previous[0] + point[0]) / 2, (previous[1] + point[1]) / 2];
    const curve = `Q${format(previous)} ${format(middle)}`;
    previous = point;
    return curve;
  });

  return `M${format(first)}${curves.join("")}L${format(previous)}`;
}

function boundingBox(points: Point[]) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const x = Math.min(...xs) - MARGIN;
  const y = Math.min(...ys) - MARGIN;

  return {
    x,
    y,
    width: Math.max(...xs) + MARGIN - x,
    height: Math.max(...ys) + MARGIN - y,
  };
}

function lengthOf([first, ...rest]: Line): number {
  let previous = first;

  return rest.reduce((sum, point) => {
    const length = distance(previous, point);
    previous = point;
    return sum + length;
  }, 0);
}

function distance([x1, y1]: Point, [x2, y2]: Point): number {
  return Math.hypot(x2 - x1, y2 - y1);
}

function format(point: Point): string {
  return point.map((value) => Number(value.toFixed(2))).join(" ");
}
