import React from 'react';

export type BadgeVariant = 'blue' | 'coral' | 'success' | 'warning' | 'error';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'blue', size = 'md', className, ...props }, ref) => {
    const classes = [
      'badge',
      `badge-${variant}`,
      `badge-${size}`,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return <span ref={ref} className={classes} {...props} />;
  }
);

Badge.displayName = 'Badge';
