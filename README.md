# Actual Algos — public signal-service website

Static marketing site for the **public, alert-only Telegram signal service**
(plain HTML/CSS/JS, no build step). Designed to live inside the CFTC Rule
4.14(a)(9) exemption: impersonal, standardized signals, flat subscription, **no
account direction**. Walled off from the private friends-and-family service —
this site never mentions auto-copy, prop firms, or "we help you open an account."

> Not legal advice. Have a CFTC/NFA attorney review the rendered disclaimers in
> context before pointing the domain at it.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole single-page site (nav, hero, how, signals, pricing, proof, education, join, FAQ, footer). |
| `styles.css` | All styling + the design tokens (green-on-charcoal). |
| `script.js` | Minimal JS: mobile nav, monthly/annual price toggle, copy-referral, placeholder guards. No storage. |
| `proof.html` | Proof subpage (demo/forward-test framing + CFTC 4.41 disclaimer). |
| `education.html` | Education subpage stub. |

## Deploy to GitHub Pages
This repo is named `Actual-Algos.github.io`, so GitHub serves it as a user/org
site automatically:
1. Push these files to the default branch.
2. Repo **Settings → Pages → Source** = *Deploy from a branch* → `main` → `/ (root)`.
3. It goes live at `https://actual-algos.github.io`.

### Custom domain (actual-algos.com)
When you have the domain:
1. Add a file named `CNAME` (no extension) at the repo root containing one line: `actual-algos.com`
2. At your registrar, add GitHub's DNS records: four `A` records to
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   (and a `www` `CNAME` to `actual-algos.github.io`).
3. **Settings → Pages → Custom domain** = `actual-algos.com`, then enable
   **Enforce HTTPS**.

## Placeholders to fill in
Search the files for these — each is marked with a `PLACEHOLDER` comment:

- **Prices** — `index.html`, pricing section. Each tier's `<p class="plan__price"
  data-monthly="29" data-annual="290">` holds both numbers (annual = 2 months
  free). Update the `data-monthly`/`data-annual` **and** the visible `$29` in
  `.plan__amt`. Premium Discord price is `$25` in the `.addon` block.
- **`CHECKOUT_URL`** — the "Subscribe now" button in the **Join** section
  (`href="#" data-checkout`) and the tier "Subscribe" buttons. Point these at your
  subscription tool that grants/revokes Telegram channel access on payment.
- **`MYFXBOOK_URL`** — Proof section (`index.html` and `proof.html`). Currently
  your profile `https://www.myfxbook.com/members/AnActualBanana`. Keep the
  **DEMO / SIMULATED** label and the 4.41 disclaimer until a real-money live
  account exists.
- **`REFERRAL_LINK`** — the readonly input in the **Join → Refer a friend** block
  (`https://actual-algos.com/?ref=YOURCODE`). Flat reward only.
- **Email capture** — the "Notify me" form is a non-functional placeholder (no
  backend). Wire it to a mailing-list provider if you want it live.
- **Education links** — the three `edu-card` links point at `education.html`;
  replace with real explainers when written.
- **Telegram / Discord invite links** — not on the page yet (access is gated by
  checkout). Add invite links where appropriate once your gating tool is set up.

## Compliance guardrails baked in (don't remove)
- No "we direct / auto-execute into your account" language anywhere; "you trade
  your own account" repeated in hero, how-it-works, and FAQ.
- Flat subscription pricing only — no profit-share / performance-fee UI.
- Flat refer-a-friend only — **no** commission-affiliate / MLM, and no reward
  tied to a referred user's results, profits, or deposits.
- Every simulated/hypothetical figure carries the full CFTC 4.41 disclaimer at
  equal prominence (Proof section + footer).
- Demo/forward-test results labeled as such — never presented as real-money live.
- "Educational signals, not advice" persists in the footer and near CTAs.
