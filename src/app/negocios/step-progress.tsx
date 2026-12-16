const TOTAL_STEPS = 4;

type StepProgressProps = {
  step: number;
};

export function StepProgress({ step }: StepProgressProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm leading-5 text-text-muted">
        Paso {step} de {TOTAL_STEPS}
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: TOTAL_STEPS }, (_, index) => (
          <span key={index} className="h-1 flex-1 overflow-hidden rounded-full bg-stamp-empty">
            {index < step && (
              <span className={`block h-full rounded-full bg-primary ${index === step - 1 ? "step-fill" : ""}`} />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
