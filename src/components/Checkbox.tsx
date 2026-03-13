import React from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, ...props }, ref) => {
    const checkboxId = id || (label ? `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    const classes = ['checkbox', className].filter(Boolean).join(' ');

    const inputElement = (
      <input ref={ref} type="checkbox" id={checkboxId} className={classes} {...props} />
    );

    if (label) {
      return (
        <label htmlFor={checkboxId} className="checkbox-label">
          {inputElement}
          {label}
        </label>
      );
    }

    return inputElement;
  }
);

Checkbox.displayName = 'Checkbox';
