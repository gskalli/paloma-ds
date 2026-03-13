import React from 'react';

export interface StarRatingProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  count?: number;
  showValue?: boolean;
}

export const StarRating = React.forwardRef<HTMLDivElement, StarRatingProps>(
  ({ value, count, showValue = true, className, ...props }, ref) => {
    const classes = ['star-rating', className].filter(Boolean).join(' ');
    const maxStars = 5;

    const stars = Array.from({ length: maxStars }, (_, i) => {
      const filled = i < Math.round(value);
      return (
        <span key={i} className={filled ? 'star star-filled' : 'star star-empty'}>
          ★
        </span>
      );
    });

    return (
      <div ref={ref} className={classes} {...props}>
        <div className="star-rating-stars">{stars}</div>
        {showValue && <span className="star-rating-value">{value}</span>}
        {count !== undefined && (
          <span className="star-rating-count">({count.toLocaleString()} reviews)</span>
        )}
      </div>
    );
  }
);

StarRating.displayName = 'StarRating';
