const WORD_DELAY_MS = 60;
const SUBTITLE_DELAY_MS = 100;

type PassGreetingProps = {
  firstName: string;
  businessName: string;
};

export function PassGreeting({ firstName, businessName }: PassGreetingProps) {
  const words = ["Hola,", firstName];
  const subtitleDelayMs = (words.length - 1) * WORD_DELAY_MS + SUBTITLE_DELAY_MS;

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <h1 className="font-display text-metric font-semibold text-balance text-text">
        {words.map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span
              className="inline-block motion-safe:animate-greeting-in"
              style={{ animationDelay: `${index * WORD_DELAY_MS}ms` }}
            >
              {word}
            </span>
          </span>
        ))}
      </h1>
      <p
        className="text-base text-balance text-text-muted motion-safe:animate-greeting-in"
        style={{ animationDelay: `${subtitleDelayMs}ms` }}
      >
        Tu tarjeta de {businessName} está lista.
      </p>
    </div>
  );
}
