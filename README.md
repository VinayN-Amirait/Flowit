# FLOWIT website

Responsive corporate website for FLOWIT. It includes the nine main pages, the Omantel customer story, the Insights archive and a consultation form.

## Run locally

Use Node.js 22 or later.

~~~sh
npm run dev
~~~

Open http://127.0.0.1:4173. Run `npm run build` to generate the static pages in `dist/`. Vercel builds those pages and deploys `api/consultation.js` as a Node.js Function.

## Set up consultation email

Add these variables to the intended environment in Vercel, then redeploy.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | A sending key from FLOWIT’s Resend account. Store it as a secret. |
| `FLOWIT_FROM_EMAIL` | A verified sender such as `FLOWIT Website <website@flowit.om>`. |
| `FLOWIT_FORM_SECRET` | Optional secret used to sign form tokens independently of the email key. |

The form sends to `contactus@flowit.om` and sets the visitor’s email as Reply-To. It confirms submission after the provider accepts the message. WhatsApp and email links are available during setup.

## Update the website

- Edit business copy, contact details and partner information in `src/content.mjs`.
- Edit the migrated articles in `src/articles.mjs`. Each retains its publication date and source link.
- Replace the initials with approved portraits as FLOWIT provides team photos.
- The public links to the two legacy WordPress posts redirect to their migrated pages.
- The Al Batinah North Governorate emblem appears as a customer identifier. Its source is the Government of Oman via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Al_Batinah_North_Governorate_Logo.png).

