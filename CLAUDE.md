## Design & UI notes (Joseph)
- Stack: static HTML + Tailwind (CDN) + vanilla JS. Hosting: GitHub -> Vercel auto-deploy on push to main, Cloudflare DNS, Namecheap domain, Supabase for auth/data.
- Users are mostly in Ghana on mobile data: mobile-first, light pages, compressed images (JPG/WebP ~80), lazy-load below the fold. Test at 360px and 375px.
- TRUSCREN brand: Blaze Orange #FF6900 (CTA), Brand Green #005843 / #007A5E, Ebony Clay #262E3D, Manhattan Peach #F7BFAA. No black backgrounds. Display font: Manrope (stand-in until PPNeueMontreal is licensed). Logo wordmark: TRUS white; CREN green on light backgrounds, orange on dark backgrounds.
- UI rules: no emoji icons (one SVG set, Lucide or Heroicons); cursor-pointer and hover feedback on everything clickable; visible focus states; 150-300ms transitions; text contrast at least 4.5:1; no content hidden behind the fixed navbar; no horizontal scroll; respect prefers-reduced-motion.
- For new pages: canonical tag, add to the hand-maintained sitemap.xml, hreflang pair if an /fr/ version exists. French pages use the WhatsApp country chooser.
- For design work, use the ui-ux-pro-max plugin's design library for styles, palettes and fonts, within these brand rules.
- Workflow: I work step by step and confirm each change; show a mobile screenshot before committing; never commit my other uncommitted work unless I ask.
