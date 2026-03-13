import React from 'react';

export interface TestimonialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string;
  authorName: string;
  authorRole?: string;
  authorImage?: string;
  rating?: number;
}

export const TestimonialCard = React.forwardRef<HTMLDivElement, TestimonialCardProps>(
  ({ quote, authorName, authorRole, authorImage, rating, className, ...props }, ref) => {
    const classes = ['testimonial', className].filter(Boolean).join(' ');
    const maxStars = 5;

    return (
      <div ref={ref} className={classes} {...props}>
        {rating !== undefined && (
          <div className="testimonial-stars">
            {Array.from({ length: maxStars }, (_, i) => (
              <span key={i}>{i < Math.round(rating) ? '★' : '☆'}</span>
            ))}
          </div>
        )}
        <p className="testimonial-quote">{quote}</p>
        <div className="testimonial-author">
          {authorImage && (
            <img className="testimonial-avatar" src={authorImage} alt={authorName} />
          )}
          <div>
            <div className="testimonial-name">{authorName}</div>
            {authorRole && <div className="testimonial-role">{authorRole}</div>}
          </div>
        </div>
      </div>
    );
  }
);

TestimonialCard.displayName = 'TestimonialCard';

export interface TestimonialGridProps extends React.HTMLAttributes<HTMLDivElement> {}

export const TestimonialGrid = React.forwardRef<HTMLDivElement, TestimonialGridProps>(
  ({ className, ...props }, ref) => {
    const classes = ['testimonial-grid', className].filter(Boolean).join(' ');
    return <div ref={ref} className={classes} {...props} />;
  }
);

TestimonialGrid.displayName = 'TestimonialGrid';
