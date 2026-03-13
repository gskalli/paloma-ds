import React from 'react';

export type ProgressBarColor = 'teal' | 'blue' | 'coral' | 'amber' | 'red';
export type ProgressBarSize = 'sm' | 'md' | 'lg';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  label?: string;
  showValue?: boolean;
  color?: ProgressBarColor;
  size?: ProgressBarSize;
}

export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    { value, label, showValue, color = 'teal', size = 'md', className, ...props },
    ref
  ) => {
    const clamped = Math.max(0, Math.min(100, value));

    const trackClasses = ['progress', `progress-${size}`, className]
      .filter(Boolean)
      .join(' ');

    return (
      <div ref={ref} {...props}>
        {(label || showValue) && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 'var(--space-1)',
              fontSize: 'var(--text-sm)',
            }}
          >
            {label && <span>{label}</span>}
            {showValue && <span>{clamped}%</span>}
          </div>
        )}
        <div
          className={trackClasses}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        >
          <div
            className={`progress-fill progress-fill-${color}`}
            style={{ width: `${clamped}%` }}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';
