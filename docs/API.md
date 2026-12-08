# SwiftParcel API (base `/api/v1`)
All responses are JSON. Errors are `{ "success": false, "message": "...", "errors": [...]? }` with no stack trace.

| Method | Path | Auth | Body | Success | Errors |
|---|---|---|---|---|---|
| POST | /auth/register | none | name, email, password(≥6), phone | 201 user (no password) | 400, 409 duplicate email |
| POST | /auth/login | none | email, password | 200 `{token, customer}` | 401 |
| GET | /hubs | none | | 200 list, header `X-Cache` MISS/HIT | |
| PATCH | /hubs/:id | agent/admin | | 200 toggled hub, clears cache | 401, 403, 404, 400 bad id |
| POST | /parcels | customer | originHubId, destinationCity, weightKg, serviceType | 201 parcel with server charge | 400 (validation, hub closed), 401, 403 |
| GET | /parcels/my | customer | | 200 own parcels, newest first, hub populated | 401 |
| PATCH | /parcels/:id/cancel | owner | | 200 cancelled parcel | 400 not booked, 403 not owner, 404 |
| PATCH | /parcels/:id/status | agent/admin | optional `status` | 200 parcel moved one step | 400 backward/skipped, 403, 404 |
| GET | /parcels | agent/admin | | 200 all parcels | 401, 403 |
| GET | /parcels/track/:trackingId | none | | 200 limited parcel fields | 404 |
