# FAQ

## Purpose

`FAQ` renders an accordion list of questions and answers. Only one item can be open at a time. Use it for frequently asked questions sections on landing pages, help centers, or product pages.

## Import

```tsx
import { FAQ } from 'paloma-ds';
```

## Props

Extends `React.HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `FAQItem[]` | *required* | Array of question/answer pairs |
| `defaultOpen` | `number` | `undefined` | Index of the item to open by default |

### FAQItem object

| Property | Type | Description |
|----------|------|-------------|
| `question` | `string` | The question text (displayed as the toggle button) |
| `answer` | `React.ReactNode` | The answer content (can include rich markup) |

## Examples

### Basic FAQ

```tsx
<FAQ
  items={[
    { question: 'Is there a free trial?', answer: 'Yes, we offer a 14-day free trial with no credit card required.' },
    { question: 'Can I cancel anytime?', answer: 'Absolutely. Cancel with one click from your dashboard.' },
    { question: 'Do you offer refunds?', answer: 'We provide a 30-day money-back guarantee.' },
  ]}
/>
```

### With default open item

```tsx
<FAQ
  defaultOpen={0}
  items={[
    { question: 'What is included?', answer: 'All features, unlimited users, and priority support.' },
    { question: 'How do I upgrade?', answer: 'Go to Settings > Billing and choose a new plan.' },
  ]}
/>
```

### Rich answer content

```tsx
<FAQ
  items={[
    {
      question: 'What payment methods do you accept?',
      answer: (
        <div>
          <p>We accept the following:</p>
          <ul>
            <li>Visa / Mastercard</li>
            <li>PayPal</li>
            <li>Bank transfer</li>
          </ul>
        </div>
      ),
    },
  ]}
/>
```

## Do's and Don'ts

**Do:**
- Keep questions short and scannable.
- Use `defaultOpen` to highlight the most common question.
- Wrap the FAQ in a `Section` with a clear heading.

**Don't:**
- Don't add more than 10 items -- group into categories or use tabs instead.
- Don't put entire pages of content in an answer -- keep answers concise.
- Don't use FAQ as a replacement for proper documentation.
