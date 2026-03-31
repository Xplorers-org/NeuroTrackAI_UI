import React, { Fragment } from 'react';
import { CheckIcon } from 'lucide-react';
interface Step {
  number: number;
  label: string;
  description: string;
}
interface ProgressStepperProps {
  steps: Step[];
  currentStep: number;
}
export function ProgressStepper({ steps, currentStep }: ProgressStepperProps) {
  return (
    <div className="w-full mb-12">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;
          const isLast = index === steps.length - 1;
          return (
            <Fragment key={step.number}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg transition-all ${isCompleted ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]' : isCurrent ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'bg-white/5 text-gray-500 border border-white/10'}`}>
                  
                  {isCompleted ?
                  <CheckIcon className="w-6 h-6" /> :

                  step.number
                  }
                </div>
                <div className="mt-3 text-center">
                  <p
                    className={`font-semibold ${isCurrent || isCompleted ? 'text-white' : 'text-gray-500'}`}>
                    
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {step.description}
                  </p>
                </div>
              </div>

              {!isLast &&
              <div className="flex-1 h-1 mx-4 mt-[-40px]">
                  <div
                  className={`h-full rounded-full transition-all ${isCompleted ? 'bg-blue-500' : 'bg-white/10'}`} />
                
                </div>
              }
            </Fragment>);

        })}
      </div>
    </div>);

}