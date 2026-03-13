import React from 'react';

export type SectionVariant = 'white' | 'light-blue' | 'light-pink' | 'blue' | 'muted';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ variant = 'white', className, children, ...props }, ref) => {
    const classes = ['section', `section-${variant}`, className]
      .filter(Boolean)
      .join(' ');

    return (
      <section ref={ref} className={classes} {...props}>
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';
