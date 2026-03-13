import React from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  label?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ error, label, className, id, children, ...props }, ref) => {
    const selectId = id || (label ? `select-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    const classes = ['select', error && 'is-error', className]
      .filter(Boolean)
      .join(' ');

    const selectElement = (
      <select ref={ref} id={selectId} className={classes} {...props}>
        {children}
      </select>
    );

    if (label) {
      return (
        <div>
          <label htmlFor={selectId}>{label}</label>
          {selectElement}
        </div>
      );
    }

    return selectElement;
  }
);

Select.displayName = 'Select';
