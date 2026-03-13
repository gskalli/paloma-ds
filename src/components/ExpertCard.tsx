import React from 'react';

export interface ExpertCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  credentials: string;
  quote: string;
  image?: string;
}

export const ExpertCard = React.forwardRef<HTMLDivElement, ExpertCardProps>(
  ({ name, credentials, quote, image, className, ...props }, ref) => {
    const classes = ['expert-card', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {image && <img className="expert-photo" src={image} alt={name} />}
        <div>
          <div className="expert-name">{name}</div>
          <div className="expert-credentials">{credentials}</div>
          <p className="expert-quote">{quote}</p>
        </div>
      </div>
    );
  }
);

ExpertCard.displayName = 'ExpertCard';
