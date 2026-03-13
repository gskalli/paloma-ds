import React from 'react';

export type CTABannerVariant = 'coral' | 'blue';

export interface CTABannerProps extends React.HTMLAttributes<HTMLElement> {
  variant?: CTABannerVariant;
}

export const CTABanner = React.forwardRef<HTMLElement, CTABannerProps>(
  ({ variant = 'coral', className, children, ...props }, ref) => {
    const classes = ['cta-banner', `cta-banner-${variant}`, className]
      .filter(Boolean)
      .join(' ');

    return (
      <section ref={ref} className={classes} {...props}>
        {children}
      </section>
    );
  }
);

CTABanner.displayName = 'CTABanner';
