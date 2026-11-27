# Glint Icons

A Next.js showcase for animated SVG icons based on Lucide.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 to try the previews. Use `npm run build` to check the production build.

Icon geometry lives in `components/icons.tsx`. CSS handles the animation, including reduced-motion behavior, and `components/icon-preview.tsx` handles click and keyboard replay.

The icon paths are based on [Lucide revision 4bf6210](https://github.com/lucide-icons/lucide/tree/4bf621064bed45d114ba31435b85760513830d1c/icons). The upstream notices are in `public/lucide-license.txt`.
