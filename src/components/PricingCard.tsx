import React from 'react';

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  featured?: boolean;
  label?: string;
}

export const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  ({ featured, label, className, children, ...props }, ref) => {
    const classes = ['pricing-card', featured && 'is-featured', className]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        ref={ref}
        className={classes}
        {...(label ? { 'data-label': label } : {})}
        {...props}
      >
        {children}
      </div>
    );
  }
);

PricingCard.displayName = 'PricingCard';

export interface PricingPlanNameProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const PricingPlanName = React.forwardRef<HTMLHeadingElement, PricingPlanNameProps>(
  ({ className, ...props }, ref) => {
    const classes = ['pricing-plan-name', className].filter(Boolean).join(' ');
    return <h3 ref={ref} className={classes} {...props} />;
  }
);

PricingPlanName.displayName = 'PricingPlanName';

export interface PricingAmountProps extends React.HTMLAttributes<HTMLDivElement> {
  currency?: string;
  value: string;
  period?: string;
  originalPrice?: string;
}

export const PricingAmount = React.forwardRef<HTMLDivElement, PricingAmountProps>(
  ({ currency = '$', value, period, originalPrice, className, ...props }, ref) => {
    const classes = ['pricing-amount', className].filter(Boolean).join(' ');

    return (
      <>
        <div ref={ref} className={classes} {...props}>
          <span className="pricing-currency">{currency}</span>
          <span className="pricing-value">{value}</span>
        </div>
        {period && <span className="pricing-period">{period}</span>}
        {originalPrice && <div className="pricing-original">{originalPrice}</div>}
      </>
    );
  }
);

PricingAmount.displayName = 'PricingAmount';

export interface PricingFeaturesProps extends React.HTMLAttributes<HTMLUListElement> {}

export const PricingFeatures = React.forwardRef<HTMLUListElement, PricingFeaturesProps>(
  ({ className, ...props }, ref) => {
    const classes = ['pricing-features', className].filter(Boolean).join(' ');
    return <ul ref={ref} className={classes} {...props} />;
  }
);

PricingFeatures.displayName = 'PricingFeatures';

export interface PricingActionProps extends React.HTMLAttributes<HTMLDivElement> {}

export const PricingAction = React.forwardRef<HTMLDivElement, PricingActionProps>(
  ({ className, ...props }, ref) => {
    const classes = ['pricing-action', className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

PricingAction.displayName = 'PricingAction';
