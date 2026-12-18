# Security Summary

**Reviewed Files**: 14
**Issues Resolved**: 5

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Exposed Admin Secret | `src/i18n/translations.ts`, `server.ts`, `backend/main.py` | 819, 19, 32 | A default administrative key (`magalt-luanda-2026`) was printed in the public client UI text and used as a hardcoded server fallback, allowing anyone reading the browser bundle to query customer leads. | High | Fixed | Removed the hardcoded secret from all client/server files and `.env.example`; added a server-side salted `scrypt` first-run passcode setup (`POST /api/admin/setup`), login (`POST /api/admin/login`), and HMAC-signed in-memory `Bearer` tokens (`ADMIN_API_KEY` env var always overrides). |
| Missing Brute-Force & Flood Protection | `server.ts` | 290 | Public form endpoints (`POST /api/contact`, `POST /api/careers/apply`) and protected admin endpoints (`GET /api/leads`, `GET /api/careers`) accepted unlimited rapid requests from a single IP. | Medium | Fixed | Added per-IP sliding-window rate limiters (HTTP 429) for form submissions and admin authentication endpoints, disabled `x-powered-by`, and capped JSON payloads at `256kb`. |
| Unvalidated External CV/Portfolio URLs | `server.ts`, `backend/schemas.py`, `src/components/CareersSection.tsx`, `src/components/ContactSection.tsx` | 175, 118, 104, 41 | Optional candidate CV/portfolio links were stored without protocol validation, which could allow unsafe `javascript:` or `data:` links if clicked in an admin view. | Medium | Fixed | Enforced `http:`/`https:` URL validation on both client and server (`validarUrlHttpSegura` and Pydantic validator) and verified safe external URLs before rendering clickable links in the admin table. |
| Missing Browser Security Headers & Cache Controls | `server.ts` | 331 | Server responses lacked defensive headers (`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and `Cache-Control: no-store` on sensitive endpoints. | Medium | Fixed | Added global HTTP security headers (iframe-compatible) and forced `Cache-Control: no-store` on `/api/leads`, `/api/careers`, and `/api/admin/*`. |
| Overly Broad CORS & Email Header Sanitization | `backend/main.py` | 63, 86 | FastAPI allowed `allow_headers=["*"]` and placed user-supplied values into SMTP notification subjects without newline stripping. | Low | Fixed | Restricted `allow_headers` to `["Content-Type", "X-API-Key", "Authorization"]`, stripped `\r`/`\n` from SMTP headers, and enforced fail-closed env verification on FastAPI admin endpoints. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Dependency Security | `package.json`, `bun.lock` | `bun audit` checked 261 packages and reported 0 known vulnerabilities. |
| Database Queries | `server.ts`, `backend/main.py` | All SQLite and SQLAlchemy queries use bound prepared statements and ORM parameterization to prevent query injection. |
| Client Rendering | `src/components/*` | React JSX text interpolation is used across all views with zero `dangerouslySetInnerHTML`, `innerHTML`, or `eval` usage. |
| Credential Storage | `src/components/ContactSection.tsx` | Admin session tokens remain strictly in React state memory and are never written to `localStorage` or `sessionStorage`. |

---

## PoC Verification

### 1. Eliminating Hardcoded Default Admin Credentials
#### Summary
| Field | Value |
|---|---|
| Issue Type | Exposed Default Credential & Unauthenticated Data Access Risk |
| Impact | High |
| Affected File | `server.ts:170-260`, `src/i18n/translations.ts:815` |
| Test Scenario | `GET /api/leads` sent with `X-API-Key: magalt-luanda-2026` (and inspecting built client strings for hardcoded credentials) |

#### How It Was Fixed
Removed the literal fallback secret from the frontend translations, `.env.example`, `server.ts`, and `backend/main.py`. Added a first-run `scrypt` passcode claim flow stored server-side in SQLite (`admin_credentials`) alongside HMAC-SHA256 `Bearer` session tokens, while respecting `process.env.ADMIN_API_KEY` whenever configured.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Request `GET /api/leads` arrives with legacy key `magalt-luanda-2026` | Enters `adminRateLimiter` and route handler (`server.ts:472`) |
| 2 | `validarAcessoAdmin(req)` inspects `Authorization: Bearer` and `X-API-Key` against `ENV_ADMIN_API_KEY` or the `scrypt` hash in `admin_credentials` (`server.ts:242-286`) | Constant-time `crypto.timingSafeEqual` comparison fails |
| 3 | Handler returns HTTP `401` without leaking records | **Blocked Safely** |

#### Conclusion
**Fix Verified** - Neither the client bundle nor default server fallbacks accept or expose a predictable admin key.

---

### 2. Blocking Unsafe `javascript:` URLs in Career Application Links
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsafe Dynamic URL Scheme Handling |
| Impact | Medium |
| Affected File | `server.ts:116-127`, `src/components/ContactSection.tsx:41-52` |
| Test Scenario | Submitting `POST /api/careers/apply` with `portfolio_cv_url: "javascript:alert(1)"` |

#### How It Was Fixed
Added strict `new URL(...)` parsing on both frontend and backend validators allowing only `http:` or `https:` URLs up to 260 characters, plus a render-time scheme guard (`isSafeExternalUrl`) in the internal admin viewer.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Payload arrives at `POST /api/careers/apply` (`server.ts:421`) | Enters `validarCandidatura(body)` |
| 2 | `validarUrlHttpSegura(portfolioUrl)` parses `"javascript:alert(1)"` (`server.ts:116`) | `parsed.protocol` is `'javascript:'` (not `'https:'` or `'http:'`), returns `false` |
| 3 | Route immediately returns HTTP `422` and rejects database insertion | **Blocked Safely** |

#### Conclusion
**Fix Verified** - Non-HTTP URLs cannot be stored or rendered as clickable links.

---

### 3. Rate-Limiting Brute-Force & Form-Spam Traffic
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unbounded Request / Brute-Force Exposure |
| Impact | Medium |
| Affected File | `server.ts:288-329` |
| Test Scenario | Sending 25 consecutive `POST /api/admin/login` requests from a single client IP within 1 minute |

#### How It Was Fixed
Added sliding-window IP rate limiters (`formRateLimiter` at 15 req / 10 min; `adminRateLimiter` at 20 req / 15 min) with `trust proxy` configured for reverse-proxy deployments.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Requests 1–20 arrive at `POST /api/admin/login` (`server.ts:386`) | `adminRateLimiter` increments per-IP bucket (`server.ts:294`) |
| 2 | Request 21 arrives within the active 15-minute window | `existente.count >= maxRequests` evaluates `true` (`server.ts:309`) |
| 3 | Middleware short-circuits with HTTP `429` before reaching credential verification | **Throttled Safely** |

#### Conclusion
**Fix Verified** - Automated credential guessing and form flooding are throttled at the Express middleware layer.
