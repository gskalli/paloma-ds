import React from 'react';

export interface NavPillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
}

export const NavPill = React.forwardRef<HTMLButtonElement, NavPillProps>(
  ({ isActive, className, children, ...props }, ref) => {
    const classes = ['nav-pill', isActive && 'is-active', className]
      .filter(Boolean)
      .join(' ');

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

NavPill.displayName = 'NavPill';

export interface NavPillsProps extends React.HTMLAttributes<HTMLDivElement> {}

export const NavPills = React.forwardRef<HTMLDivElement, NavPillsProps>(
  ({ className, children, ...props }, ref) => {
    const classes = ['nav-pills', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

NavPills.displayName = 'NavPills';

export interface NavigationProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  cta?: React.ReactNode;
}

export const Navigation = React.forwardRef<HTMLElement, NavigationProps>(
  ({ logo, cta, className, children, ...props }, ref) => {
    const classes = ['header', className].filter(Boolean).join(' ');

    return (
      <header ref={ref} className={classes} {...props}>
        {logo}
        {children}
        {cta}
      </header>
    );
  }
);

Navigation.displayName = 'Navigation';
