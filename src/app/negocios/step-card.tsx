import Image from "next/image";
import { StepProgress } from "./step-progress";

export type Step = {
  number: number;
  text: string;
  background: string;
  image: { src: string; alt: string; width: number; height: number; className: string };
};

type StepCardProps = {
  step: Step;
  isLast: boolean;
};

export function StepCard({ step, isLast }: StepCardProps) {
  return (
    <li
      className={`step-stack flex flex-col motion-reduce:static ${isLast ? "" : "step-shrink"}`}
      style={{
        top: 24 + (step.number - 1) * 12,
        viewTimelineName: `--step-${step.number}`,
        animationTimeline: isLast ? undefined : `--step-${step.number + 1}`,
      }}
    >
      <div
        className={`relative h-[260px] overflow-hidden rounded-[48px_8px_8px_8px] px-6 py-7 lg:p-9 ${step.background}`}
      >
        <p className="w-[170px] font-display text-2xl leading-[30px] font-semibold tracking-[-0.03em] text-text lg:w-[320px] lg:text-[28px] lg:leading-[34px]">
          {step.text}
        </p>
        <Image
          src={step.image.src}
          alt={step.image.alt}
          width={step.image.width}
          height={step.image.height}
          className={`absolute ${step.image.className}`}
        />
      </div>
      <div className="bg-bg py-4">
        <StepProgress step={step.number} />
      </div>
    </li>
  );
}
