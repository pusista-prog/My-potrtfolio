# Alisa Korsak — portfolio

Single-page portfolio built with React, TypeScript and Vite from Figma frame `6388:3` in file `HjKbcLN4Ith22OYZyu5G1R`.

## Development

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

Production files are generated in `dist/`. The application uses local fonts and local graphics exported from the supplied Figma file; it does not depend on temporary Figma asset URLs.

Responsive layouts follow the supplied Figma frames on page `6813:106`:

- Desktop, 1024px and wider: proportional scaling from the 1200px reference, a sticky profile sidebar, and a two-column project grid. At the top of the page, the first project row and the sidebar end 10 screen pixels above the viewport bottom.
- Portrait tablets, 601–1023px: the 744px iPad mini composition (`6813:320`), with navigation and profile in the top panel and projects in two columns.
- Phones, up to 600px: the 402px mobile composition (`6813:503`), with the illustrated profile panel, single-column projects and skills, and a stacked footer. The first profile panel fills the visible viewport minus the 16px outer margins, growing beyond that height only when its content needs more room. Intermediate widths reflow without horizontal scrolling.

Existing local graphics are reused at their design proportions. The cat blinks every four seconds and respects reduced-motion preferences. Project previews animate on hover and keyboard focus, with Learn More following the mouse cursor; project-page navigation is not enabled yet. Navigation scrolls to sections, CONTACT opens email, the footer email copies to the clipboard with a status message, and Telegram opens the supplied profile. Clipboard copying requires HTTPS or localhost. The footer clock follows Europe/Lisbon time, updates automatically, and accounts for daylight saving time. The Built with React credit describes the actual React + TypeScript stack, built with Vite.

PP Telegraf Ultrabold and Regular are supplied by the project owner. Section numbers use Regular; headings use Ultrabold. Roboto Mono uses Light for the former Regular text, with Regular for the labels that previously used Medium. Roboto Mono is bundled with its license in `public/fonts/`.

## Match Point case

The first project opens a native modal dialog that slides over the right content area. The desktop profile stays visible. The panel scrolls independently, keeps its close button accessible, closes on Escape, traps keyboard focus, and restores the homepage scroll position and trigger focus. It supports reduced motion and adapts to phone/tablet viewports.

`CaseDialog.tsx` contains the small modal shell. `cases/MatchPointCase.tsx` and its stylesheet are dynamically imported only when the case is opened. The first load is cached for subsequent openings. Media URLs are deliberately absent until the original files are supplied; 14 named proportional placeholders preserve the Figma composition.

To attach delivered files, fill the `mediaFiles` mapping in `src/cases/MatchPointCase.tsx`. Slots accept `{ kind: "image", src, alt }` or `{ kind: "video", src, poster }`. `CaseMedia.tsx` activates media within 500px of the panel’s own scroll viewport. Images use lazy loading and async decoding. Videos use controls and `preload="none"`, pause outside view, and release their source on unmount. The dialog pauses videos immediately when closing.

| Slot                                        | Figma size     |
| ------------------------------------------- | -------------- |
| hero                                        | 921 × 485      |
| booking-ctas                                | 294 × 442      |
| booking-flow                                | 295 × 442      |
| phone-closeup                               | 921 × 485      |
| visual-direction                            | 598 × 261      |
| coaches                                     | 455 × 496      |
| community                                   | 456 × 496      |
| group-lessons, duo-lessons, private-lessons | 144 × 313 each |
| website-motion                              | 921 × 639      |
| merchandise-bag, merchandise-shirt          | 455 × 473 each |
| merchandise-poster                          | 921 × 503      |
