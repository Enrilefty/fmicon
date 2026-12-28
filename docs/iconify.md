# fmicon with Iconify

fmicon is on [Iconify](https://iconify.design), so any tool that takes Iconify icon names can show it. There is nothing to register. The icons are in two sets:

- [`fmicon`](https://icon-sets.iconify.design/fmicon/) has the one-colour styles.
- [`fmicon-color`](https://icon-sets.iconify.design/fmicon-color/) has the styles with their own colours.

## Icon names

An Iconify name is the set, a colon, the icon's name, and an ending for the style:

| fmicon style | Iconify name | Example |
|---|---|---|
| `linear` | `fmicon:<name>` | `fmicon:home` |
| `outline` | `fmicon:<name>-outline` | `fmicon:home-outline` |
| `bold` | `fmicon:<name>-bold` | `fmicon:home-bold` |
| `bulk` | `fmicon:<name>-bulk` | `fmicon:home-bulk` |
| `twotone` | `fmicon:<name>-twotone` | `fmicon:home-twotone` |
| `broken` | `fmicon:<name>-broken` | `fmicon:home-broken` |
| `duotone` | `fmicon:<name>-duotone` | `fmicon:home-duotone` |
| `color` | `fmicon-color:<name>` | `fmicon-color:home` |
| `glass` | `fmicon-color:<name>-glass` | `fmicon-color:home-glass` |
| `glass-light` | `fmicon-color:<name>-glass-light` | `fmicon-color:home-glass-light` |

`<name>` is the last part of the icon's address on fmicon.dev: `fmicon.dev/icons/bold/arrow-circle-right` is `fmicon:arrow-circle-right-bold`.

## HTML

Save this as an `.html` file and open it. It needs no build step:

```html
<script src="https://cdn.jsdelivr.net/npm/iconify-icon@3.0.5/dist/iconify-icon.min.js"></script>

<iconify-icon icon="fmicon:home" width="24"></iconify-icon>
<iconify-icon icon="fmicon:home-bold" width="32" style="color: #1265ec"></iconify-icon>
<iconify-icon icon="fmicon-color:home" width="32"></iconify-icon>
```

## React

```bash
npm install @iconify/react
```

```jsx
import { Icon } from "@iconify/react";

export default function App() {
  return (
    <>
      <Icon icon="fmicon:home" width={24} />
      <Icon icon="fmicon:home-bold" width={32} color="#1265ec" />
      <Icon icon="fmicon-color:home" width={32} />
    </>
  );
}
```

## Vue

```bash
npm install @iconify/vue
```

```vue
<script setup>
import { Icon } from "@iconify/vue";
</script>

<template>
  <Icon icon="fmicon:home" width="24" />
  <Icon icon="fmicon:home-bold" width="32" color="#1265ec" />
  <Icon icon="fmicon-color:home" width="32" />
</template>
```

## Tailwind CSS

The components above fetch each icon from Iconify's servers when the page runs. With Tailwind CSS 4 you can put the icons you use in your CSS instead, so the page makes no icon requests:

```bash
npm install --save-dev @iconify/tailwind4 @iconify-json/fmicon @iconify-json/fmicon-color
```

```css
@import "tailwindcss";
@plugin "@iconify/tailwind4";
```

Write the name with two dashes in place of the colon:

```html
<span class="icon-[fmicon--home] text-2xl"></span>
<span class="icon-[fmicon--home-bold] text-3xl text-blue-600"></span>
<span class="icon-[fmicon-color--home] text-3xl"></span>
```

Don't import `icons.json` from the `@iconify-json` packages into a website. Each file has every icon and is about 7 MB.

## Size and colour

- **Size:** without a size, an icon is `1em`, the same as the text around it. The fmicon packages use 24 pixels, so set `width` to 24 to match them.
- **Colour:** icons in `fmicon` use `currentColor`. They take the text colour, and you can change it with CSS.
- **Own colours:** icons in `fmicon-color` ignore the text colour.

## Limits

- **Line thickness is fixed at 1.5.** The `strokeWidth` option only works in the fmicon packages.
- **The bold style of `text` is missing.** `fmicon:text-bold` is the linear style of a different icon, called `text-bold`.
- **Payment logos aren't included.** See [Payment logos](payment-logos.md).
- **New icons can arrive later.** Iconify updates its copy after a release here. Until then, use the [fmicon packages](../README.md#packages).
- **A wrong name shows nothing.** There is no error, so check the name first if an icon is missing.
