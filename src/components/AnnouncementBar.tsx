import React from 'react';

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const AnnouncementBar = React.forwardRef<HTMLDivElement, AnnouncementBarProps>(
  ({ className, children, ...props }, ref) => {
    const classes = ['announcement-bar', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

AnnouncementBar.displayName = 'AnnouncementBar';
