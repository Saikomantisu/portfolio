---
title: "Where Eris UI is right now"
description: "Eris UI is at 18 components and CLI 0.1.3, with a component directory, agent-readable docs and fixes from an accessibility review."
date: 2026-12-17
---

It's been two weeks since I wrote about [Eris UI](https://erisui.dev). There are 18 components now, up from 13, and most of the other work went into the CLI and the docs.

Five components went in since that post.

- I added Input and Textarea the day after.
- [Radio Group](https://erisui.dev/docs/components/radio-group/) is built on native radio inputs.
- [Toast](https://erisui.dev/docs/components/toast/) gives you a `Toaster` for your layout and a `toast()` function to call. Alt + T jumps to the newest one.
- [Combobox](https://erisui.dev/docs/components/combobox/) is a select you can type into to filter, and it still submits with a normal form.

You don't need a new CLI version to get them. `add` pulls components from the registry at `erisui.dev/r`, so this works with the CLI you already have.

```bash
npx eris-ui@latest add combobox
npx eris-ui@latest add toast
```

The CLI itself is on 0.1.3. `diff --registry` now checks the registry you passed in, and `init` remembers an explicit `--css` path.

Soichi Masuda, `@masuP9`, reviewed Dialog and Menu against the WAI-ARIA patterns. I changed four things after his review.

- Dialog now has `initialFocus` and `closeOnEscape`.
- Alert dialogs don't close when you click outside them anymore.
- Pressing Tab inside an open Menu closes it and moves focus to the next element.
- Highlighted Menu items get a visible focus ring instead of a background tint you could barely see.

I wrote more about the accessibility side in a [post on daily.dev](https://daily.dev/posts/focus-after-a-dialog-closes-and-other-accessibility-details-in-my-astro-component-library-agznkgeht).

`/docs/components/` used to 404. It's now [a component directory](https://erisui.dev/docs/components/) with all 18 components, and you can filter it from the keyboard. There are also three new guides, on [choosing an Astro UI library](https://erisui.dev/docs/guides/astro-ui-libraries/), [building an accessible modal](https://erisui.dev/docs/guides/astro-modal/) and [testing view transitions](https://erisui.dev/docs/guides/view-transitions/).

Every docs page also has a plain Markdown version at a `.md` URL, for coding agents. There's [/llms.txt](https://erisui.dev/llms.txt) and [/llms-full.txt](https://erisui.dev/llms-full.txt) too, and each page has buttons to copy the Markdown or open it in Claude or ChatGPT.

Eris UI launches on [Peerlist](https://peerlist.io/ravinathr/project/eris-ui) next week. It's still in beta and everything is open source. Eris Pro is still planned for later.

If you try it in an Astro project and hit something missing or broken, open an issue on [GitHub](https://github.com/erisui/eris-ui), post in [Discussions](https://github.com/erisui/eris-ui/discussions) or email me at [hello@erisui.dev](mailto:hello@erisui.dev).
