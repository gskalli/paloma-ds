import React from 'react';

export interface Step {
  title: string;
  description: string;
}

export interface StepIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: Step[];
}

export const StepIndicator = React.forwardRef<HTMLDivElement, StepIndicatorProps>(
  ({ steps, className, ...props }, ref) => {
    const classes = ['steps', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {steps.map((step, index) => (
          <div key={index} className="step">
            <div className="step-number" />
            <h4 className="step-title">{step.title}</h4>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    );
  }
);

StepIndicator.displayName = 'StepIndicator';
