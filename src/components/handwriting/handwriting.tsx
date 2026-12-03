import { write } from "./write";

const PIXELS_PER_UNIT = 1.95;
const DELAY_SECONDS = 0.3;
const WRITING_SECONDS = 2.4;

export function Handwriting({ text }: { text: string }) {
  const drawing = write(text);

  if (!drawing) {
    return text;
  }

  const { strokes, box } = drawing;

  return (
    <svg
      role="img"
      aria-label={text}
      viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
      width={box.width * PIXELS_PER_UNIT}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto h-auto max-w-full"
    >
      {strokes.map(({ path, start, duration }) => (
        <path
          key={start}
          d={path}
          pathLength={1}
          className="animate-write motion-reduce:animate-none"
          style={{
            animationDelay: `${DELAY_SECONDS + start * WRITING_SECONDS}s`,
            animationDuration: `${duration * WRITING_SECONDS}s`,
          }}
        />
      ))}
    </svg>
  );
}
