# Christ Prevailing Faith Church: website

Next.js 16 (App Router) multi-page site for Christ Prevailing Faith Church (A.K.A Rulers International Chapel), Warri.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| Church name, address, phone, service times, vision/mission/mandate text | `src/lib/church.ts` |
| Pages | `src/app/page.tsx` (Home), `about/`, `services/`, `apostle/`, `prayer/`, `give/`, `contact/` |
| Shared sections (header, footer, page banner, service cards, visit/map, partner banner) | `src/components/` |
| All styling (colours, fonts, spacing) | `src/app/globals.css` (tokens at the top) |
| SEO title, description, Google structured data | `src/app/layout.tsx` |
| Interactive pieces | `src/components/` (header, next-service countdown, statements tabs, prayer form) |
| "Add to calendar" files | `public/calendar/*.ics` |
| Images / videos | `public/img`, `public/video` |

## Notes

- The prayer request form sends the message to the Apostle's WhatsApp (0806 766 0111). Nothing is stored on a server.
- The countdown always runs on Warri time (WAT, UTC+1), whatever the visitor's timezone.
- Stock photos and videos are from Pexels (free licence). The logo, Apostle portrait and logo animation came from the church.
- **To-do with the church:** get a high-resolution photo of the Apostle (the current one is cropped from a flyer), giving/bank details for the partner section, social media links, and the domain name.
