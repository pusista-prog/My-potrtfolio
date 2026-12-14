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
