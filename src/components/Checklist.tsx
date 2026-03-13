import React from 'react';

export type ChecklistVariant = 'default' | 'coral' | 'blue';

export interface ChecklistProps extends React.HTMLAttributes<HTMLUListElement> {
  items: string[];
  variant?: ChecklistVariant;
}

export const Checklist = React.forwardRef<HTMLUListElement, ChecklistProps>(
  ({ items, variant = 'default', className, ...props }, ref) => {
    const classes = [
      'checklist',
      variant !== 'default' && `checklist-${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <ul ref={ref} className={classes} {...props}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  }
);

Checklist.displayName = 'Checklist';
