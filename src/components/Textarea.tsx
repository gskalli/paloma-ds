import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  label?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, label, className, id, ...props }, ref) => {
    const textareaId = id || (label ? `textarea-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

    const classes = ['input', error && 'is-error', className]
      .filter(Boolean)
      .join(' ');

    const textareaElement = (
      <textarea ref={ref} id={textareaId} className={classes} {...props} />
    );

    if (label) {
      return (
        <div>
          <label htmlFor={textareaId}>{label}</label>
          {textareaElement}
        </div>
      );
    }

    return textareaElement;
  }
);

Textarea.displayName = 'Textarea';
