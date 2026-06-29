import { CheckCircle2 } from "lucide-react";

interface ProgressStepperProps {
  steps: string[];
  currentStep: number;
}

export default function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <nav aria-label="Rescue flow progress" className="overflow-x-auto border-b border-black/10 bg-white">
      <ol className="mx-auto flex max-w-6xl gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {steps.map((step, index) => {
          const isDone = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <li key={step} className="flex min-w-[7rem] items-center gap-2">
              <span
                className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black ${
                  isDone
                    ? "bg-andys-green text-white"
                    : isCurrent
                      ? "bg-andys-emergency text-white"
                      : "bg-neutral-200 text-neutral-600"
                }`}
              >
                {isDone ? <CheckCircle2 aria-hidden="true" className="h-4 w-4" /> : index + 1}
              </span>
              <span
                className={`text-xs font-black uppercase tracking-normal ${
                  isCurrent ? "text-andys-black" : "text-neutral-500"
                }`}
              >
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
