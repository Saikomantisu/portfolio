---
title: "A free set of accessible components for Astro"
description: "Eris UI copies plain .astro files into your project. Zag handles the keyboard and focus, and there are no framework islands."
date: 2026-12-03
---

I've been building [Eris UI](https://erisui.dev). It's a free set of accessible components for Astro. Yes, it's yet another component library.

The components are plain `.astro` files. A CLI copies them into your project, and from then on they're your code. Behaviour comes from [Zag](https://zagjs.com), a library of state machines for arrow keys, Escape, focus traps and ARIA attributes. Styling is Tailwind v4. Each component ships one small script that wires the Zag machine to the server-rendered HTML. The page never loads React, Vue or Svelte just to get a dialog that works with a keyboard.

#### Components

There are 13 components so far.

- Accordion
- Button
- Checkbox
- Dialog
- Heatmap
- Kbd
- Menu
- Popover
- Select
- Snippet
- Switch
- Tabs
- Tooltip

#### Setup

You need an Astro 5.2+ project. Run this in the root.

```bash
npx eris-ui@latest init
npx eris-ui@latest add dialog
```

`init` does this.

- It runs `astro add tailwind` if Tailwind v4 isn't set up yet.
- It imports the theme into `src/styles/global.css`.
- It adds the `@/*` alias to `tsconfig.json`.
- It writes an `eris.json` and copies `eris-core` into `src/lib/eris`.

`add dialog` copies the dialog into `src/components/ui`, along with the button it uses. It also installs any npm packages the dialog needs, with whatever package manager your lockfile points to.

Since the code is copied, it doesn't update itself. This shows what changed upstream since you added a component.

```bash
npx eris-ui@latest diff dialog
```

Running `add` again keeps any file you've edited. Pass `--overwrite` if you want the new version anyway.

#### Accessibility

Every component follows its WAI-ARIA pattern. With `prefers-reduced-motion`, things fade in without moving. Components work with Astro view transitions.

#### Theming

Theming is all CSS variables in one file, `src/styles/eris-theme.css`. It's dark by default. Add `data-theme="light"` to `<html>` for a light page, or to any element to make just that part light.

#### Try it

It's in beta, so markup and props may change before 1.0. The CLI is on npm at 0.1.1 and everything is open source.

Eris Pro is coming later, with pricing sections, settings pages and dashboards you add with the same CLI. They'll still be plain `.astro` files with no framework islands.

If you try it in an Astro project, I'd like to hear how it went and what you'd need to use it. You can reach me at [hello@erisui.dev](mailto:hello@erisui.dev). The [repo](https://github.com/erisui/eris-ui) has a [contributing guide](https://github.com/erisui/eris-ui/blob/main/CONTRIBUTING.md), and you can suggest blocks in [Discussions](https://github.com/erisui/eris-ui/discussions).
