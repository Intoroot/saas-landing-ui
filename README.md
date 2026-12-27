# SaaS Landing UI

A simple, free, open-source landing page for a SaaS product, built with React, TypeScript and Tailwind CSS. It is frontend only: the sign-up form is simulated, so nothing is sent.

**[Try the live demo](https://saas-landing-ui.demo-intoroot.workers.dev)**

![The landing page in the dark theme](screenshots/hero-dark.png)

## Features

- One short page: headline, product board, three features, pricing, questions and sign-up
- A small board people can use by moving tasks between columns
- Pricing with a monthly and yearly switch
- Loading, error and success states for the form
- Dark and light themes, and five accent colors
- Layouts for phones, tablets and desktops
- Works with a keyboard and respects reduced motion

## Screenshots

**Light theme**

![The landing page in the light theme](screenshots/hero-light.png)

**Pricing**

![The pricing section](screenshots/pricing-dark.png)

**On a phone**

<p>
  <img src="screenshots/mobile-hero.png" width="260" alt="The top of the page on a phone" />
  <img src="screenshots/mobile-sign-up.png" width="260" alt="The sign-up section on a phone" />
</p>

## Run it

You need Node.js 20.19 or later, or 22.12 or later.

```bash
git clone https://github.com/Intoroot/saas-landing-ui.git
cd saas-landing-ui
npm install
npm run dev
```

`npm run build` creates a static site in `dist/` that you can host anywhere.

## Make it yours

| To change | Edit |
| --- | --- |
| Product name, headline, email, links, footer, form note | `src/config.ts` |
| Page title and description | `index.html` |
| Plans and prices | `src/data/plans.ts` |
| Questions | `src/data/questions.ts` |
| The three features | `src/components/sections/Features.tsx` |
| Tasks and people on the board | `src/data/project.ts` |
| Order of the sections | `src/App.tsx` |
| Accent color | `data-accent` in `index.html`: violet, blue, green, rose or amber |
| Theme colors | `src/index.css` |
| Logo | `src/components/ui/Logo.tsx` and `public/favicon.svg` |

## Before you launch

- Replace the plans, prices and answers with what your product really offers.
- Point the `#` links in the footer at your own pages.
- Replace `requestInvite` in `src/lib/mockApi.ts` with a real request. Throw an `Error` with a clear message and the form shows it. Then set `formNote` in `src/config.ts` to `''`. To see the error state now, enter `taken@example.com`.
- Check the email again on your server and limit how often the form can be sent.

"Sign in" opens the demo of [Auth & Onboarding UI](https://github.com/Intoroot/auth-onboarding-ui), a matching free template. Change it in `links`.

## Put it online

It is a static site. Use the build command `npm run build` and the output folder `dist`.

`public/_headers` sets security headers on Cloudflare, including a policy that allows only your own files. If your form sends to another domain, add that domain to `connect-src`. Other hosts may need the same headers in their own format.

## License

MIT. Free for personal and commercial projects. See [LICENSE](LICENSE).

Made by [Intoroot](https://intoroot.com).
