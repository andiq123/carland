# CarLand Chișinău

Local Next.js proposal. Use Node 24 or 26 and run `npm ci`, then `npm run dev`. For a production preview run `npm run build` and `npm run start`. Run `npm run check` for TypeScript.

## Public homepage audit

Reviewed the [Romanian homepage](https://carland.md/) and its HTML on 27 December 2026. This is a content and interaction review. No access to analytics, booking systems or business records was assumed.

| Finding | Proposal | Verify before launch |
| --- | --- | --- |
| The appointment links lead to the contact section. Visitors have to explain their service and timing from scratch. | Carry the selected service through date and time preferences, contact details and a pending request. Keep click-to-call available. | Agree who receives and approves requests, how replies reach customers and how conflicts are handled. |
| The homepage mixes promotional percentages, long introductory text and repeated service links. | Lead with location, hours and warranty. Show four common categories first, with more services and searchable descriptions in the booking flow. | Confirm services, warranty exclusions and active promotions. Preserve existing service and blog URLs in a migration. |
| The embedded map names Autoshina.md. | Use directions to the published Calea Basarabiei 44 address. | Verify the correct listing and entrance with CarLand. |
| A video prompt is plain text in the homepage markup. Some navigation items use unaccented Romanian and the document lacks a language attribute. | Use actionable controls, Romanian diacritics, language switching, keyboard access and reduced motion. | Review both translations and test on real devices. |
| Testimonials and workshop photos appear separately on the current homepage. | Pair each original avatar with its review and car. Show the real workshop alongside the introduction. | Obtain approval for reuse of photos, names and quotes. |

## Boundaries

The demo is marked noindex. Reservation input lives only in React state until dismissal. Sending is a short local timer. No request, database entry, message or real reservation is created. The next six working days use Chișinău time and published weekly hours. Holiday exceptions and capacity are unknown. Phone and directions links are real.

Before launch, add a secure submission endpoint with server validation, abuse controls, consent and retention rules, workshop approval and availability checks. Test end-to-end before enabling indexing. Plan localized routes, canonical links and redirects for the existing bilingual site.

## Media

The hero, four service images and mechanical drawings are AI-generated concepts. The drawings illustrate three cases from the [workshop archive](https://carland.md/ro/blog/) and are not technical references. The brand icons, workshop photos and three 75px review avatars come from the [CarLand homepage](https://carland.md/). Reviews are excerpts with punctuation and spelling normalized and Russian translations provided for the proposal. The wordmark is a design concept.
