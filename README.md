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
