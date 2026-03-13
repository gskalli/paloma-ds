import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, label, className, id, ...props }, ref) => {
    const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    const classes = ['input', error && 'is-error', className]
      .filter(Boolean)
      .join(' ');

    const inputElement = (
      <input ref={ref} id={inputId} className={classes} {...props} />
    );

    if (label) {
      return (
        <div>
          <label htmlFor={inputId}>{label}</label>
          {inputElement}
        </div>
      );
    }

    return inputElement;
  }
);

Input.displayName = 'Input';
