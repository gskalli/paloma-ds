import React from 'react';

export interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description: string;
  dark?: boolean;
}

export const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ icon, title, description, dark, className, ...props }, ref) => {
    const classes = [dark ? 'feature-card-dark' : 'feature-card', className]
      .filter(Boolean)
      .join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {icon && <div className="feature-icon">{icon}</div>}
        <h4 className="feature-title">{title}</h4>
        <p className="feature-description">{description}</p>
      </div>
    );
  }
);

FeatureCard.displayName = 'FeatureCard';

export interface FeatureGridProps extends React.HTMLAttributes<HTMLDivElement> {}

export const FeatureGrid = React.forwardRef<HTMLDivElement, FeatureGridProps>(
  ({ className, ...props }, ref) => {
    const classes = ['feature-grid', className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

FeatureGrid.displayName = 'FeatureGrid';
