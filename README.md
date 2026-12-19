# Xach Media — Official Main Website

This repository contains Xach Media’s main official agency website. Future work should preserve its role as the primary brand website and keep the client experience clear, welcoming, and easy to use.

## Brand facts

- Agency: Xach Media
- Slogan: Built for Growth. Structured for Scale.
- Founder & CEO: Abdul Hadi Khan (student)
- Email: xachmedia@gmail.com
- Phone / WhatsApp: +92 3453186700
- Services: business digitalization, seven-day research and content planning, Reel production and editing, SEO, paid ads, and social media management
- Visual identity: supplied purple metallic logo and black/purple brand artwork

## Website experience

Responsive Next.js site with a dimensional brand scene, coordinated section transitions, a motion pause control, and reduced-motion support. Decorative animation pauses outside the viewport and when the page is hidden.

On mobile, the site uses compact service choices, accessible animated navigation, and quick contact actions. The menu locks background scrolling while open. The FAQ uses animated, keyboard-accessible disclosures. A rounded purple X favicon is supplied as SVG and PNG, with an Apple touch icon.

The services, working process, payment terms, account access policy, cancellation rules, and mutual NDA are explained across the Services, Policies, and FAQ pages. Client examples or numerical results should only be added when supplied or verified.

The home page explains the research and execution cycle and links to dedicated pages for each of the six services and an Insights section. Two founder-authored guides address platform selection for Pakistani businesses and the seven-day research process. The founder page at `/about/abdul-hadi-khan` connects Abdul Hadi Khan’s public profile with Xach Media. Service, insight, and founder pages use unique metadata, canonical URLs, internal links, and relevant structured data. The site keeps its existing dark purple visual identity and supports reduced-motion preferences.

## Search-engine files

Next.js metadata routes generate `/sitemap.xml` from `app/sitemap.js` and `/robots.txt` from `app/robots.js`. The home page has anchored sections for services, the process, insights, policies, the FAQ, about, and contact, supported by crawlable service detail pages, founder profile, and editorial guides. Robots allows public pages and rendering assets, excludes `/api/`, and declares the sitemap. The layout sets the canonical URL and social sharing metadata. Robots directives guide crawlers; they do not restrict API access.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The project form prepares a reviewable brief. Visitors can send it directly through Resend, open a WhatsApp or email draft, or copy it. Nothing is sent until the visitor chooses a send action.

## Resend email setup

The server route `POST /api/contact` sends project enquiries using the Resend HTTP API. No browser SDK or extra package is needed.

1. For mailbox-free testing, use Resend’s `onboarding@resend.dev` sender. It can only send to the email address on your Resend account, so set `CONTACT_TO_EMAIL` to that same address. No sender mailbox is required.
2. For sending to other recipients, verify a domain you own in [Resend Domains](https://resend.com/domains), then use a sender address on that domain. The sender address itself does not need an inbox. Do not replace existing root MX records just to enable sending.
3. Create a Resend API key with **Sending access**. If using the test sender, do not restrict the key to `xachmedia.com`.
4. Copy `.env.example` to `.env.local`, then add the real API key. Keep `.env.local` out of Git.

```dotenv
RESEND_API_KEY=re_your_actual_resend_key
RESEND_FROM_EMAIL=onboarding@resend.dev
CONTACT_TO_EMAIL=xachmedia@gmail.com
```

| Variable | What it does |
| --- | --- |
| `RESEND_API_KEY` | Secret Resend API key, used only on the server. |
| `RESEND_FROM_EMAIL` | `onboarding@resend.dev` for testing to the Resend account email, or an address on a verified domain for regular sending. Gmail addresses are automatically replaced with the Resend testing sender. |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries. |

For hosting, add these same three values to the project’s environment settings and redeploy. Locally, restart the Next.js server after changing them. Never prefix the key with `NEXT_PUBLIC_`.

Make sure the inbox named in `CONTACT_TO_EMAIL` can receive mail. When using `onboarding@resend.dev`, that recipient must be the email on the Resend account. Visitor replies use the visitor’s email as `Reply-To`; the visitor’s address is never used as the sender.

The form retains the brief on failures and offers retry, WhatsApp, and email-draft options. Retries of the same prepared brief reuse the Resend idempotency key, and concurrent retries share one provider operation. Successful responses include a Resend email reference for delivery troubleshooting.

Rejected sends include a fixed diagnostic `code` in the API response and server log without exposing the provider response or API key. `EMAIL_API_KEY_INVALID` requires replacing the hosting API key; `EMAIL_DOMAIN_NOT_VERIFIED` requires verifying the exact sender domain in Resend; `EMAIL_API_KEY_RESTRICTED` requires checking the key's status and sending-domain access. `EMAIL_TEST_RECIPIENT_RESTRICTED` means the testing sender cannot send to the configured inbox. Quota and provider availability failures have separate codes. A successful API response confirms provider acceptance; use Resend's email delivery event to confirm inbox delivery.

The API validates field lengths, escapes HTML, fixes the recipient in server configuration, and includes a honeypot and a per-process request guard. The normal allowance is five distinct accepted enquiries per visitor email and IP in ten minutes. Retrying a prepared brief does not use another submission slot, and failed provider sends release their slot. A separate thirty-attempt IP ceiling still limits repeated failures. Cooldown responses include the remaining wait in `Retry-After`. These limits are not shared across multiple server instances.

Run the contact checks without an API key or sending real emails:

```bash
npm run test:contact
```

Official references: [Next.js integration](https://resend.com/docs/send-with-nextjs), [email API](https://resend.com/docs/api-reference/emails/send-email), and [domain verification](https://resend.com/docs/dashboard/domains/introduction).

## Production

```bash
npm run build
npm start
```

Stop the dev server before a production build so both commands do not write to the same generated cache. The `.next` directory and local preview screenshots are excluded from Git.

Search Console report regex patterns and setup steps are in `seo/README.md`. The shared FAQ data in `lib/faqs.mjs` powers the homepage FAQ, including a founder profile for Abdul Hadi Khan.
