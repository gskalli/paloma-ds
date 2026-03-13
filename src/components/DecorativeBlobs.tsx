import React from 'react';

export type BlobVariant = 'coral' | 'blue';
export type BlobSize = 'sm' | 'md' | 'lg';

export interface DecorativeBlobsProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BlobVariant;
  size?: BlobSize;
}

export const DecorativeBlobs = React.forwardRef<HTMLDivElement, DecorativeBlobsProps>(
  ({ variant = 'coral', size = 'md', className, style, ...props }, ref) => {
    const classes = [
      'decor-blob',
      `decor-blob-${variant}`,
      `decor-blob-${size}`,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return <div ref={ref} className={classes} style={style} {...props} />;
  }
);

DecorativeBlobs.displayName = 'DecorativeBlobs';

export interface DecorativeDotsProps extends React.HTMLAttributes<HTMLDivElement> {}

export const DecorativeDots = React.forwardRef<HTMLDivElement, DecorativeDotsProps>(
  ({ className, style, ...props }, ref) => {
    const classes = ['decor-dots', className].filter(Boolean).join(' ');

    return <div ref={ref} className={classes} style={style} {...props} />;
  }
);

DecorativeDots.displayName = 'DecorativeDots';

export interface DecorWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const DecorWrapper = React.forwardRef<HTMLDivElement, DecorWrapperProps>(
  ({ className, children, ...props }, ref) => {
    const classes = ['decor-wrapper', className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  }
);

DecorWrapper.displayName = 'DecorWrapper';
