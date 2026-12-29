### Range
Move a range-slider handle to select a value.

[Range documentation](https://daisyui.com/components/range/)

#### Class names
- component: `range`, `range-dual` (track shared by two range inputs)
- color: `range-neutral`, `range-primary`, `range-secondary`, `range-accent`, `range-success`, `range-warning`, `range-info`, `range-error`
- size: `range-xs`, `range-sm`, `range-md`, `range-lg`, `range-xl`
- direction: `range-vertical` (vertical slider)

#### Syntax
```html
<input type="range" min="0" max="100" value="40" class="range {MODIFIER}" />
```

Dual range:
```html
<fieldset class="contents">
  <div class="range-dual range-primary">
    <input type="range" min="0" max="100" value="40" class="range range-primary" />
    <input type="range" min="0" max="100" value="90" class="range range-primary" />
  </div>
</fieldset>
```

#### Rules
- `{MODIFIER}` is optional. It can include one color class name and one size class name.
- For a vertical slider, use `range-vertical`.
- You must specify the `min` and `max` attributes.
- `range-dual` wraps two `range` inputs that share one track. Give each `range-dual` its own parent element (for example `<fieldset class="contents">`); two dual ranges in one parent interfere with each other.
- Apply the same color and size classes to `range-dual` and to each `range` input inside it.
- In Firefox, set `--range-val-1` and `--range-val-2` on the `range-dual` element from JavaScript to each handle's position from 0 to 1.
