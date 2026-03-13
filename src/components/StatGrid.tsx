import React from 'react';

export interface StatData {
  value: string;
  label: string;
}

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
}

export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ value, label, className, ...props }, ref) => {
    const classes = ['stat', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    );
  }
);

Stat.displayName = 'Stat';

export interface StatGridProps extends React.HTMLAttributes<HTMLDivElement> {
  stats: StatData[];
}

export const StatGrid = React.forwardRef<HTMLDivElement, StatGridProps>(
  ({ stats, className, ...props }, ref) => {
    const classes = ['stat-grid', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {stats.map((stat, index) => (
          <Stat key={index} value={stat.value} label={stat.label} />
        ))}
      </div>
    );
  }
);

StatGrid.displayName = 'StatGrid';
