# mihailodev.com

Portfolio Mihaila Dragićevića. Next.js sajt koji se gradi kao čist HTML i radi na Cloudflare Pages. Sajt je samo na engleskom, na `/`; stare adrese `/sr` i `/en` vode na početnu (`public/_redirects`).

## Rad na sajtu

```bash
npm install
npm run dev        # razvoj, http://localhost:3000
npm test           # provere kontakt forme i izbora jezika
npm run preview    # gradnja i prikaz sa pravim Cloudflare funkcijama
```

## Gde se šta menja

| Šta | Gde |
| --- | --- |
| Tekstovi, oba jezika | `content/dictionary.ts` |
| Projekti | `content/projects.ts` |
| Kontakt podaci i mreže | `content/site.ts` |
| Izgled | `app/globals.css` |
| Pokret pri skrolovanju | `components/Motion.tsx` |
| Slanje poruke | `functions/api/contact.ts` |
| Zaštitna zaglavlja | `public/_headers` i `scripts/postbuild.mjs` |

## Novi projekat

1. Slike stavi u `public/img` kao `ime-širina.avif` i `ime-širina.webp`.
2. Dodaj stavku u `content/projects.ts`: ime, boje, opis na oba jezika, link i `layout` (`split` ili `wide`).
3. `home: true` ga stavlja na početnu. Drži najviše tri do četiri.

Traka u boji, odeljak, strukturirani podaci i `llms.txt` se prave sami.

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `out`
- `RESEND_API_KEY` je tajna. Unosi se u podešavanjima projekta, nikad u kod.
- Po želji: `CONTACT_TO_EMAIL` (podrazumevano `contact@mihailodev.com`) i `CONTACT_FROM_EMAIL` (adresa sa domena potvrđenog u Resend-u).

Za lokalnu probu slanja napravi `.dev.vars` sa istim promenljivama. Taj fajl ne ide u git.

Font Mona Sans je pod licencom SIL OFL 1.1 (`public/fonts/OFL.txt`).
