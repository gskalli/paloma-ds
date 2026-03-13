import React from 'react';

export interface HeroCenteredProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export const HeroCentered = React.forwardRef<HTMLElement, HeroCenteredProps>(
  ({ children, actions, className, ...props }, ref) => {
    const classes = ['hero-centered', className].filter(Boolean).join(' ');

    return (
      <section ref={ref} className={classes} {...props}>
        {children}
        {actions && <div className="hero-actions">{actions}</div>}
      </section>
    );
  }
);

HeroCentered.displayName = 'HeroCentered';
