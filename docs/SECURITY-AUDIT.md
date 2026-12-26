# Security audit: Nagarjuna Digitals website

Date: 23 December 2026. Scope: every file in this repository, its Git history, and the public
response headers of the live site. No attack traffic was sent to the live site.

**Summary.** This is a static website: HTML, CSS, JavaScript and images, hosted by Netlify. It has
no server code, database, login, cookies of its own, file uploads or installed packages, so most common
website attacks have nothing to act on. The gaps were missing browser protections, and those
are now fixed in the code. They take effect once this version is published.
Passing these checks does not mean the site is completely secure.

## Problems found

| # | Problem | Severity | Status |
|---|---|---|---|
| 1 | No Content-Security-Policy. An injected script would have run freely. | Medium | Fixed: `_headers` |
| 2 | Other sites could show this site inside a frame and trick visitors into clicking (clickjacking). | Medium | Fixed: `frame-ancestors 'none'` and `X-Frame-Options` |
| 3 | No `X-Content-Type-Options`, `Referrer-Policy` or `Permissions-Policy`. | Low | Fixed: `_headers` |
| 4 | An inline event handler, inline styles and an injected `<style>` would have forced a weak policy. | Low | Fixed: moved to files or set through the DOM, so no `unsafe-inline` is needed |
| 5 | No `.gitignore`, so a future `.env` file could have been committed by accident. | Low | Fixed: `.gitignore` |
| 6 | Project notes and tests would have been publicly downloadable. | Low | Fixed: `_redirects` answers 404 |

No secrets were found in the current files or in the Git history. No cross-site scripting hole was found.

## What each area of the brief looks like here

| Area | Result |
|---|---|
| XSS | Visitor text (order form, requested address on the 404 page) is only used as plain text or URL-encoded into a WhatsApp link. `innerHTML` is used only with text from our own files. |
| Clickjacking, headers, HSTS | Set in `_headers`. HTTPS is enforced by Netlify. |
| Open redirects | None. No address is read from the page URL. |
| New-tab links | All have `rel="noopener"`. |
| WhatsApp | Plain `wa.me` links. There is no WhatsApp API key or webhook to protect. |
| Error pages | The 404 page shows no technical detail. |
| Dependencies | None installed, so there is nothing to update or scan. |
| API security, rate limiting (429, `Retry-After`), CORS | Not applicable: there is no API. Netlify serves the files. |
| Login, sessions, CSRF | Not applicable: none exist. |
| Cookies | Only Google Analytics (`_ga`, `google-tag.js`) and Microsoft Clarity (`_clck`, `_clsk`, `clarity.js`), since December 2026. The policy allows only their own addresses. WhatsApp message text is hidden from both; `data-clarity-mask` hides the forms and the feedback sheet from Clarity recordings. Clarity's extra image request (`c.clarity.ms/c.gif`, shared with Bing) is blocked on purpose. |
| Database, SQL injection, SSRF, file uploads | Not applicable: none exist. |

The order form's checks only help the visitor fill it in. They are not a security control, and
none is needed today because the form sends nothing to a server; it opens WhatsApp.

## Tests

Run with `node --test tests/*.test.js` (needs only Node, no packages). They use
`tests/serve.js`, a local server that applies our `_headers` and `_redirects` rules.

- Headers present on pages, files and error pages, with no `unsafe-` sources or wildcards.
- Unknown, malformed, `/admin` and `/api/...` addresses return status 404 and our page.
- `/docs`, `/tests`, `.git`, `.env` and path-escape attempts return 404.
- No inline scripts, handlers or styles; no `eval`, `new Function` or `document.write`.
- No secret-like text in site files; `.env` files are ignored by Git.
- In a browser: the site works with the policy on, and a script placed in a 404 address is
  shown as text and does not run.

These ran locally, not against Netlify itself.

## Remaining risks

- **Accounts are the main target.** Whoever controls the GitHub, Netlify or domain account controls the site.
- **`master` publishes automatically.** A wrong or malicious push goes live at once.
- **Google Fonts and Google Maps** are outside services. Google sees visitors' IP addresses, and the map loads Google's own code inside its frame.
- **Your phone numbers are public**, as they must be, so spam calls and messages are possible.
- **Traffic floods** are handled only by Netlify. Check your plan's bandwidth limit.

## Recommended production setup

1. Turn on two-step login for GitHub, Netlify, the domain registrar and the shop's Google account.
2. In GitHub, protect `master` against force pushes and turn on secret scanning.
3. After publishing, open `https://nagarjunadigitals.netlify.app/no-such-page` and confirm the custom page appears with status 404. Check the headers at securityheaders.com.
4. Connect `ndflex.in` in Netlify with HTTPS. The page's search tags already use that address, but it did not respond when checked.
5. Add `includeSubDomains` to the HSTS line only when every subdomain of `ndflex.in` works on HTTPS.
6. Backups: GitHub holds the site and Netlify keeps earlier deploys to roll back to. Keep the original design files somewhere else as well.

## If a backend is added later

A login, online payment, saved orders or the WhatsApp Business API needs real server work first:

- server functions or a server, with secrets kept in Netlify environment variables, never in these files;
- validation of every value on the server, and parameterised database queries;
- rate limits per IP address and account, counted in a shared store such as Redis, answering 429 with `Retry-After`;
- CORS limited to our own domain; CSRF protection; `Secure`, `HttpOnly`, `SameSite` cookies;
- signature checks on webhooks; type and size limits on uploads, stored outside the website folder;
- logs without passwords, tokens or customers' personal details; tested database backups.
