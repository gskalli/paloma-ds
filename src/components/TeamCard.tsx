import React from 'react';

export interface TeamCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  role: string;
  bio?: string;
  image?: string;
}

export const TeamCard = React.forwardRef<HTMLDivElement, TeamCardProps>(
  ({ name, role, bio, image, className, ...props }, ref) => {
    const classes = ['team-member', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {image && <img className="team-avatar" src={image} alt={name} />}
        <h4 className="team-name">{name}</h4>
        <p className="team-role">{role}</p>
        {bio && <p className="team-bio">{bio}</p>}
      </div>
    );
  }
);

TeamCard.displayName = 'TeamCard';

export interface TeamGridProps extends React.HTMLAttributes<HTMLDivElement> {}

export const TeamGrid = React.forwardRef<HTMLDivElement, TeamGridProps>(
  ({ className, ...props }, ref) => {
    const classes = ['team-grid', className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

TeamGrid.displayName = 'TeamGrid';
