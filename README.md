# SwiftParcel

A parcel booking and tracking platform: customers book and track parcels, delivery agents move parcels through delivery stages, and frequently read data is served fast without blocking the API.

Developer ID: D25DCE163 · Repository: `itue301-exam-d25dce163-A` · Course: ITUE301 Advanced Web Development Frameworks

## Technologies
React 18 + Vite, React Router, Context API, Three.js (React Three Fiber) · Node.js, Express.js · MongoDB + Mongoose · JWT, bcrypt · node-cache · Node.js EventEmitter

## Folder structure
```
frontend/   final integrated React app        backend/   final integrated Express API
task1/ task2/ task3/ task4/ task5/             task-wise source snapshots (what each commit added)
screenshots/  reports/  docs/                  evidence, report checklist, API + viva notes
```

## Features
- Landing page with a lazy-loaded 3D parcel scene, services, live statistics and registration/login
- Book a parcel with a live price estimate; list, filter and cancel your parcels
- Public tracking page with a route bar and status timeline
- Agent panel (lazy loaded, role protected) to advance parcel status and switch hubs on or off

## Run (details in PROJECT_SETUP.md)
```powershell
cd backend; copy .env.example .env; npm install; npm run seed; npm start     # API on :5000
cd frontend; copy .env.example .env; npm install; npm run dev                 # site on :5173
```
Seeded agent: `agent@swiftparcel.in` / `Agent@123` (created directly in the database; registration always creates customers).

## Parcel charge
`charge = 50 + 20 × weightKg`, multiplied by 1.5 for express, rounded to the nearest rupee. Example: 2 kg express = (50 + 40) × 1.5 = ₹135. The server always recomputes it and ignores any client value.

## Authentication
Passwords are hashed with bcrypt. Login returns a JWT (payload `id`, `role`, expiry 1 hour). The frontend sends `Authorization: Bearer <token>`; `authGuard` verifies it and sets `req.user`, `authorize(...roles)` checks the role.

## API endpoints (base `/api/v1`)
| Method | Endpoint | Access |
|---|---|---|
| POST | /auth/register | Public |
| POST | /auth/login | Public |
| GET | /hubs | Public |
| PATCH | /hubs/:id | Agent |
| POST | /parcels | Customer |
| GET | /parcels/my | Customer |
| PATCH | /parcels/:id/cancel | Owner only |
| PATCH | /parcels/:id/status | Agent |
| GET | /parcels | Agent (all parcels, used by the agent panel) |
| GET | /parcels/track/:trackingId | Public (tracking page) |

## Commit history
One repository, five commits, one per task (`git log --oneline` shows them). See PROJECT_SETUP.md.

## Lazy loading and bundle size
`AgentPanel` uses `React.lazy` + `Suspense` (fallback "Loading agent tools…"). The 3D hero scene is also lazy, so Three.js (about 841 kB) never blocks the first paint of other pages.

`npm run build`, same code, before and after making AgentPanel lazy (measured):

| Build | Main JS bundle | Gzip | Separate chunk |
|---|---|---|---|
| Before (static import) | 189.94 kB | 61.23 kB | none |
| After (`React.lazy`) | 187.65 kB | 60.75 kB | `AgentPanel-*.js` 2.49 kB |

The saving is small because the panel is small; the point is that agent-only code is not sent to customers.

**Verify in Chrome DevTools:** open DevTools → Network → throttling "Slow 3G" → hard reload on `/my-parcels` (no `AgentPanel-*.js`) → log in as the agent and open `/agent` → the `AgentPanel-*.js` request appears only then. Screenshot both for the report.

## Richardson Maturity Model
**Level 2.** Resources have their own URLs (`/hubs`, `/parcels/my`) and the API uses the right HTTP verbs (GET/POST/PATCH) with meaningful status codes (201, 400, 401, 403, 404, 409).
It does not reach Level 3 because responses carry no hypermedia (HATEOAS) links to next actions.

## Business rules and error mapping
- Booking: hub must exist and be operational (400), server-side charge, unique `SP<timestamp><3 digits>` tracking ID.
- Cancel: only when `booked` (400) and only by the owner (403).
- Status: forward only `booked → in-transit → out-for-delivery → delivered`; the new index must be current + 1 (else 400).
- Errors: `ValidationError` → 400 with a list, duplicate key 11000 → 409, `CastError` → 400.

## Caching, events and scaling
### Cache timings: `GET /api/v1/hubs` (Postman)
> Fill in YOUR measured values before submitting. Nothing here is invented.

| Run | MISS (ms) | HIT (ms) |
|---|---|---|
| 1 | ___ | ___ |
| 2 | ___ | ___ |
| 3 | ___ | ___ |
| **Average** | ___ | ___ |

Interpretation: _write one sentence, for example that a HIT skips MongoDB and so answers faster than a MISS._

### Event-driven notification
`POST /parcels` saves the parcel, sends the 201 response, then emits `parcel-booked`. `listeners/notificationListener.js` simulates a 2-second SMS and logs `[NOTIFY] start` and `[NOTIFY] done` with timestamps, so the `[POST]` log line appears before `[NOTIFY] done`.

### Scaling analysis (3 instances behind a load balancer)
`node-cache` lives inside each process, so every instance has its own copy: a hub update that clears the cache on instance A leaves B and C serving stale data for up to 60 seconds. Replace it with a shared Redis cache. The in-process `EventEmitter` only reaches listeners in the same process and loses pending events if that instance crashes, so replace it with a message broker (RabbitMQ, BullMQ on Redis, or SQS) that any worker can consume. In stateless service design an instance keeps nothing another instance needs: JWT already makes authentication stateless, and cache plus events must move to shared services too.
