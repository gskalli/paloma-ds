import React, { useState } from 'react';

export interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

export interface FAQProps extends React.HTMLAttributes<HTMLDivElement> {
  items: FAQItem[];
  defaultOpen?: number;
}

export const FAQ = React.forwardRef<HTMLDivElement, FAQProps>(
  ({ items, defaultOpen, className, ...props }, ref) => {
    const [openIndex, setOpenIndex] = useState<number | null>(
      defaultOpen !== undefined ? defaultOpen : null
    );

    const classes = ['faq', className].filter(Boolean).join(' ');

    const handleToggle = (index: number) => {
      setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
      <div ref={ref} className={classes} {...props}>
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={['faq-item', isOpen && 'is-open'].filter(Boolean).join(' ')}
            >
              <button
                className="faq-question"
                type="button"
                aria-expanded={isOpen}
                onClick={() => handleToggle(index)}
              >
                {item.question}
                <svg
                  className="faq-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div className="faq-answer" hidden={!isOpen}>
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);

FAQ.displayName = 'FAQ';
