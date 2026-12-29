# API contract

What the frontend expects from the backend. The types are in `lib/services/types.ts` and the calls are in `lib/services/api/index.ts`.

## General rules

- Paths are relative to `NEXT_PUBLIC_API_URL`.
- Requests and responses use JSON. Success codes are `200`, or `204` where there is no response body.
- Money is a whole number of kobo. ₦25,000 is `2500000`.
- Dates use ISO 8601.
- `state` is one of the 37 names in `lib/content.ts`, such as `Lagos` or `FCT`.
- `phone` is sent as `+234` and ten digits.

### Session

- Login and register set a session cookie with `HttpOnly`, `Secure` and `SameSite=Lax`. The frontend never sees the token.
- Every request is sent with `credentials: "include"`. If the API is on another origin, allow the exact site origin and credentials in CORS. A wildcard origin will not work.
- Host the site and API under the same parent domain, such as `newclearidea.ng` and `api.newclearidea.ng`. Otherwise `SameSite=Lax` blocks the cookie.
- Check the `Origin` header on every request that changes data.

### Access

Page guards in the frontend are for convenience only. The site is a static export, so anyone can load its files. The backend must check the session and ownership on every private call.

### Errors

```json
{ "error": { "code": "VALIDATION", "fields": { "email": "Enter a valid email address." } } }
```

`fields` is optional. Its keys match the request fields and its text is shown beside the input. The frontend uses its own text for each code.

| Code | HTTP | Meaning |
| --- | --- | --- |
| `VALIDATION` | 422 | A field is missing or wrong |
| `UNAUTHENTICATED` | 401 | No valid session |
| `INVALID_CREDENTIALS` | 401 | Wrong email or password |
| `INVALID_TOKEN` | 400 | Reset token is wrong, used or expired |
| `NOT_PURCHASED` | 403 | The user has not paid for this pack |
| `NOT_FOUND` | 404 | No such record, or it belongs to someone else |
| `EMAIL_TAKEN` | 409 | An account uses this email |
| `ALREADY_OWNED` | 409 | The user already owns this idea |
| `SOLD_OUT` | 409 | No slots left in that state |
| `RATE_LIMITED` | 429 | Too many attempts |
| `SERVER` | 500 | Anything else |

Always send `code`. Without it the frontend guesses from the HTTP status, and a `409` becomes `SERVER`. Any call can return `SERVER` or `RATE_LIMITED`, so the tables below leave them out.

## Types

```ts
User        { id, fullName, email, phone, state }
IdeaPreview { id, slug, title, summary, category, problem, suitedTo: string[],
              budgetMinKobo, budgetMaxKobo, priceKobo, states: string[],
              lastCheckedAt, sectionTitles: string[], slotsPerState: number | null }
IdeaPack    IdeaPreview & { sections: PackSections }
PackSections {
  overview:     string[]
  startupCosts: { item, lowKobo, highKobo, note }[]
  suppliers:    { type, whereToLook, whatToAsk }[]
  pricing:      { offer, priceKobo, note }[]
  first90Days:  { period, tasks: string[] }[]
  risks:        { risk, response }[]
}
Order       { id, reference, ideaId, state: string | null, amountKobo,
              status: "pending" | "paid" | "failed" | "refunded", createdAt }
```

`category` is one of: Agro, Logistics, Food, Retail, Services, Education, Health, Energy, Property, Fashion.

## Auth

| Method and path | Request | Response | Errors |
| --- | --- | --- | --- |
| `GET /auth/session` | None | `200 User` | `UNAUTHENTICATED` when logged out |
| `POST /auth/login` | `{ email, password }` | `200 User`, sets cookie | `INVALID_CREDENTIALS`, `VALIDATION` |
| `POST /auth/register` | `{ fullName, email, phone, state, password, acceptedTerms }` | `200 User`, sets cookie | `EMAIL_TAKEN`, `VALIDATION` |
| `POST /auth/logout` | None | `204`, clears cookie | None |
| `POST /auth/password-reset/request` | `{ email }` | `204` | `VALIDATION` |
| `POST /auth/password-reset/confirm` | `{ token, password }` | `204` | `INVALID_TOKEN`, `VALIDATION` |
| `PATCH /me` | `{ fullName, phone, state }` | `200 User` | `UNAUTHENTICATED`, `VALIDATION` |
| `POST /me/password` | `{ currentPassword, newPassword }` | `204` | `INVALID_CREDENTIALS`, `UNAUTHENTICATED`, `VALIDATION` |

- The reset request must return the same response, in about the same time, whether or not the email exists.
- The reset email links to `/reset-password?token=...`. Tokens work once and expire.
- Passwords have at least 8 characters. End other sessions after a password change or reset.
- Record when the user accepted the terms and which version.

## Ideas

| Method and path | Request | Response | Errors |
| --- | --- | --- | --- |
| `GET /ideas` | Query below | `200 IdeaPreview[]` | `VALIDATION` |
| `GET /ideas/{slug}` | None | `200 IdeaPreview` | `NOT_FOUND` |
| `GET /ideas/{slug}/slots?state={state}` | None | `200 { slotsLeft }` | `NOT_FOUND`, `VALIDATION` |
| `GET /me/ideas` | None | `200 IdeaPreview[]`, paid ideas only | `UNAUTHENTICATED` |
| `GET /me/ideas/{slug}/pack` | None | `200 IdeaPack` | `UNAUTHENTICATED`, `NOT_PURCHASED`, `NOT_FOUND` |

Query for `GET /ideas`. All are optional and combine with AND.

| Name | Meaning |
| --- | --- |
| `ids` | Ids separated by commas. Include ideas that are no longer on sale, so old orders keep their titles |
| `search` | Text to find in the title, summary and category |
| `category`, `state` | Exact match |
| `budgetMinKobo`, `budgetMaxKobo` | Return ideas whose budget range overlaps this one |
| `sort` | `newest` (default), `price-asc` or `price-desc` |

- Preview calls must never include `sections`, even for a buyer.
- Send `Cache-Control: private, no-store` with packs.
- There is no paging yet. Add it before the catalogue grows large.
- The slug `callback` is reserved, because `/checkout/callback` is a page.
- The build calls `GET /ideas` and `GET /ideas/{slug}` without a session. Rebuild the site when an idea is added. Keep owned ideas in the build list, or buyers lose their pack page.

## Orders

| Method and path | Request | Response | Errors |
| --- | --- | --- | --- |
| `POST /orders` | `{ ideaId, state }` | `200 Order` | `UNAUTHENTICATED`, `NOT_FOUND`, `ALREADY_OWNED`, `SOLD_OUT`, `VALIDATION` |
| `GET /orders` | None | `200 Order[]`, newest first | `UNAUTHENTICATED` |
| `GET /orders/{reference}` | None | `200 Order` | `UNAUTHENTICATED`, `NOT_FOUND` |

- The backend sets the price. The frontend never sends an amount.
- `state` is required when `slotsPerState` is a number, and `null` otherwise.
- If the user has a pending order for the same idea and state, return it instead of making another.
- Reserve the slot while an order is pending, and release it if payment fails or expires. Do this in one transaction so slots cannot be oversold.

## Payments

| Method and path | Request | Response | Errors |
| --- | --- | --- | --- |
| `POST /payments` | `{ reference }` | `200 { redirectUrl }` | `UNAUTHENTICATED`, `NOT_FOUND`, `ALREADY_OWNED` |

1. The frontend creates an order, starts a payment, then sends the buyer to `redirectUrl`.
2. The provider returns the buyer to `/checkout/callback?reference={order reference}`.
3. The callback page calls `GET /orders/{reference}` and shows that status. While it is pending, it checks up to five more times, three seconds apart.

- Mark an order as paid only after checking with the provider from the server, by signed webhook or a status call. Check the amount and currency too.
- Handle repeated webhooks safely.
- Do not start a second charge for an order that may already be paid.
