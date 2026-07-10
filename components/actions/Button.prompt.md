**sifr CTA button** — use for any call to action; the lime `primary` block button is the page's single most important action.

```jsx
<Button variant="primary" size="lg" iconRight={<ArrowRight />}>
  Get my free growth plan
</Button>
```

Variants: `primary` (lime block, default) · `ink` (black block) · `outline` (hairline) · `ghost` (text only).
Sizes: `sm` · `md` · `lg`. Props: `full`, `disabled`, `iconLeft`, `iconRight`.
Rule: one `primary` per view. Use `ink` or `outline` for secondary actions. Hover lifts into the offset block; press sits into it.
