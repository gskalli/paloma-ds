import React from 'react';

export interface HeroSplitProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  image: React.ReactNode;
}

export const HeroSplit = React.forwardRef<HTMLElement, HeroSplitProps>(
  ({ children, image, className, ...props }, ref) => {
    const classes = ['hero-split', className].filter(Boolean).join(' ');

    return (
      <section ref={ref} className={classes} {...props}>
        <div className="hero-split-content">{children}</div>
        <div className="hero-split-image">{image}</div>
      </section>
    );
  }
);

HeroSplit.displayName = 'HeroSplit';
