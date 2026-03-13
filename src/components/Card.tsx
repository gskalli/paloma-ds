import React from 'react';

export type CardSize = 'sm' | 'md' | 'lg';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: CardSize;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ size = 'md', className, ...props }, ref) => {
    const classes = ['card', `card-${size}`, className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

Card.displayName = 'Card';

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => {
    const classes = ['card-header', className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

CardHeader.displayName = 'CardHeader';

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => {
    const classes = ['card-title', className].filter(Boolean).join(' ');
    return <h3 ref={ref} className={classes} {...props} />;
  }
);

CardTitle.displayName = 'CardTitle';

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => {
    const classes = ['card-description', className].filter(Boolean).join(' ');
    return <p ref={ref} className={classes} {...props} />;
  }
);

CardDescription.displayName = 'CardDescription';

export type ContentBlockVariant = 'pink' | 'blue' | 'dark';

export interface ContentBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ContentBlockVariant;
}

export const ContentBlock = React.forwardRef<HTMLDivElement, ContentBlockProps>(
  ({ variant = 'pink', className, ...props }, ref) => {
    const classes = [`block-${variant}`, className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

ContentBlock.displayName = 'ContentBlock';
