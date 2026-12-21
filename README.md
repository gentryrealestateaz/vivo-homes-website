# Vivo Homes

Public site for Vivo Homes (`https://vivohomesgroup.com`), a Gilbert team brokered by Gentry Real Estate. Search engines may index it.

## Run locally

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm start
```

Open `/`, `/for-agents`, and `/sell-my-house-fast-arizona`.

## Forms

Deal submissions and Realtor Meetup RSVPs post to `/api/deals` and `/api/meetups`. Valid rows are appended to `data/deals.json` and `data/meetups.json`. Those files are created at runtime and are gitignored.

Text is the preferred contact: [sms:+16025574479](sms:+16025574479) · (602) 557-4479. Call and `joshstokes@gentryaz.com` are also on the page.

## Before a public launch

Josh approved publishing. Indexing is on: `robots.txt` allows crawling, and canonical, Open Graph, and JSON-LD URLs stay on `https://vivohomesgroup.com`. `COMPLIANCE_CHECKLIST.md` still lists broker items to confirm.
