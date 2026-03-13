import React from 'react';

export interface RatingRow {
  stars: number;
  percentage: number;
}

export interface RatingBreakdownProps extends React.HTMLAttributes<HTMLDivElement> {
  ratings: RatingRow[];
  average: number;
  totalReviews: number | string;
}

export const RatingBreakdown = React.forwardRef<HTMLDivElement, RatingBreakdownProps>(
  ({ ratings, average, totalReviews, className, ...props }, ref) => {
    const classes = [className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classes || undefined} {...props}>
        <div className="rating-display">
          <div className="rating-display-value">{average}</div>
          <div className="star-rating-stars">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={i < Math.round(average) ? 'star star-filled' : 'star star-empty'}
              >
                ★
              </span>
            ))}
          </div>
          <div className="rating-display-label">
            Based on {typeof totalReviews === 'number' ? totalReviews.toLocaleString() : totalReviews} reviews
          </div>
        </div>

        <div className="rating-breakdown">
          {ratings.map((row) => (
            <div key={row.stars} className="rating-row">
              <span className="rating-row-label">{row.stars} star</span>
              <div className="rating-row-bar">
                <div
                  className="rating-row-fill"
                  style={{ width: `${row.percentage}%` }}
                />
              </div>
              <span className="rating-row-count">{row.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

RatingBreakdown.displayName = 'RatingBreakdown';
