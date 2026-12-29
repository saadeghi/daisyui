### Sheet

Sheet is a fixed panel that slides in from an edge of the screen to show content on demand. It has `closed`, `half` and `full` states controlled by hidden radio inputs.

[Sheet documentation](https://daisyui.com/components/sheet/)

#### Class names

- component: `sheet`
- part: `sheet-backdrop`, `sheet-content`, `sheet-handle`, `sheet-radio-closed`, `sheet-radio-half`, `sheet-radio-full`, `sheet-spacer-closed`, `sheet-spacer-half`, `sheet-toggle`, `sheet-toggle-to-closed`, `sheet-toggle-to-half`, `sheet-toggle-to-full`
- placement: `sheet-bottom`, `sheet-top`, `sheet-start`, `sheet-end`

#### Syntax

```html
<div class="sheet sheet-bottom">
  <input type="radio" name="{NAME}" id="{ID}-closed" class="sheet-radio-closed" checked />
  <input type="radio" name="{NAME}" id="{ID}-full" class="sheet-radio-full" />

  <label class="sheet-backdrop" for="{ID}-closed"></label>

  <div class="sheet-spacer-closed"></div>

  <div class="sheet-content">
    <div class="sheet-handle">
      <label class="sheet-toggle-to-full sheet-toggle" for="{ID}-full"></label>
      <label class="sheet-toggle-to-closed sheet-toggle" for="{ID}-closed"></label>
    </div>
    {Content}
  </div>
</div>
```

#### Rules

- Add one placement class to `sheet`: `sheet-bottom`, `sheet-top`, `sheet-start`, or `sheet-end`. Start and end follow the writing direction.
- All radio inputs of one sheet must share the same `name` attribute. `sheet-radio-closed` must be checked by default so the sheet starts closed.
- The sheet has `closed` and `full` states by default. Add a `sheet-radio-half` input and a `sheet-spacer-half` element for an optional `half` state.
- `sheet-toggle-to-*` labels switch the sheet to that state. Use `sheet-toggle` on every toggle label and `sheet-backdrop` for the overlay that closes the sheet.
- On touch devices the sheet is dragged between states with scroll-snap; on desktop, clicking the handle animates between states.
- `sheet-spacer-closed` (and `sheet-spacer-half` when present) keeps the content positioned for the closed and half states. Keep them as direct children of `sheet`.
- Customize the sizes with CSS variables on `sheet`: `--sheet-handle` (default `3em`), `--sheet-half` (default 50% of the screen), and `--sheet-full` (default 100% of the screen).
- The `--sheet-trans-*` overrides shown in the docs examples only keep a demo inside its example box. A real sheet covers the full viewport and does not need them.
