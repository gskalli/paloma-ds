import React from 'react';

export interface TrustBarLogo {
  src: string;
  alt: string;
}

export interface TrustBarProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  logos: TrustBarLogo[];
}

export const TrustBar = React.forwardRef<HTMLDivElement, TrustBarProps>(
  ({ title, logos, className, ...props }, ref) => {
    const classes = ['trust-bar', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {title && <span className="trust-bar-title">{title}</span>}
        {logos.map((logo, index) => (
          <img key={index} src={logo.src} alt={logo.alt} />
        ))}
      </div>
    );
  }
);

TrustBar.displayName = 'TrustBar';
