import React from 'react';

export interface ProductDisplayProps extends React.HTMLAttributes<HTMLElement> {
  image: React.ReactNode;
  badge?: string;
  name: string;
  rating?: React.ReactNode;
  description: string;
  currentPrice: string;
  originalPrice?: string;
  saveText?: string;
}

export const ProductDisplay = React.forwardRef<HTMLElement, ProductDisplayProps>(
  (
    {
      image,
      badge,
      name,
      rating,
      description,
      currentPrice,
      originalPrice,
      saveText,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const classes = ['product-hero', className].filter(Boolean).join(' ');

    return (
      <section ref={ref} className={classes} {...props}>
        <div className="product-image-wrapper">
          <div className="product-image">{image}</div>
          {badge && <span className="product-badge">{badge}</span>}
        </div>
        <div className="product-info">
          <h1 className="product-name">{name}</h1>
          {rating}
          <p className="product-description">{description}</p>
          <div className="product-price">
            <span className="product-price-current">{currentPrice}</span>
            {originalPrice && (
              <span className="product-price-original">{originalPrice}</span>
            )}
            {saveText && <span className="product-price-save">{saveText}</span>}
          </div>
          {children}
        </div>
      </section>
    );
  }
);

ProductDisplay.displayName = 'ProductDisplay';
