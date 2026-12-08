# Task notes and viva questions

## Task 1
**Implemented:** React pages and components, React Router with protected routes, AuthContext (customer, token, role, login, logout), controlled booking form with a live charge estimate derived during render, ParcelCard with colour-map status pill, EXPRESS tag and Cancel button. A demo sign-in and sample data are used until the API exists.

**Important files:** frontend/src/components/ParcelCard.jsx, ProtectedRoute.jsx, NavBar.jsx, Hero3D.jsx · pages/BookParcelPage.jsx, MyParcelsPage.jsx · context/AuthContext.jsx · routes/AppRoutes.jsx

**Run:** `cd frontend; npm install; npm run dev`

**Test:** Sign in as Customer: open Book Parcel, type 2 kg + Express and see ₹135. Open My Parcels: Cancel only shows on the booked card. Open /book while logged out: you are sent to /.

**Viva:**
- **Why is the estimate not stored in state?** It is derived from other state values, so storing it would duplicate data and could go out of sync. A plain const computed in render is always correct.
- **How does ProtectedRoute work?** It reads the token from AuthContext and returns <Navigate to='/'> when it is missing, otherwise it renders its children.
- **Why is ParcelCard presentational?** It only receives props and calls onCancel(trackingId). The parent owns the API call, which keeps the card reusable and easy to test.

**Git:**
```powershell
git init -b main
git add -A
git commit -m "Task 1: Implement React component architecture, routing and authentication state"
git push -u origin main
```

## Task 2
**Implemented:** fetch wrapper with Bearer token and VITE_API_URL, MyParcels with parcels/loading/error states, client-side filter, cancel updating state from the response, booking form posting to the API, public Track page, lazy-loaded AgentPanel with Suspense, 401 handling (logout + redirect).

**Important files:** frontend/src/services/api.js · pages/MyParcelsPage.jsx, BookParcelPage.jsx, TrackParcelPage.jsx, AgentPanel.jsx · components/AuthCard.jsx · routes/AppRoutes.jsx · README bundle table

**Run:** `cd frontend; copy .env.example .env; npm run build`

**Test:** Build output lists AgentPanel-*.js as a separate file. In DevTools Network (Slow 3G) it downloads only when /agent opens. Pages need the backend from Task 3 to show data.

**Viva:**
- **Why set loading=false in finally?** finally runs on success and failure, so the spinner can never get stuck.
- **What does React.lazy do?** It turns a dynamic import() into a separate chunk that is downloaded the first time the component renders; Suspense shows the fallback meanwhile.
- **Why filter at render time?** The full array stays in state and .filter() derives the visible list, so changing the filter needs no new request.

**Git:**
```powershell
Remove-Item frontend\src\utils\sampleParcels.js
git add -A
git commit -m "Task 2: Integrate APIs, lazy loading and frontend performance"
git push
```

## Task 3
**Implemented:** Express server with 8 required endpoints (plus agent list and public tracking), requestLogger, authGuard, authorize, validateParcel, 404 and global error handler, bcrypt hashing, JWT with 1h expiry, role always customer on register. Models are basic here; full validation is Task 4.

**Important files:** backend/server.js · routes/*.js · controllers/authController.js, parcelController.js, hubController.js · middleware/requestLogger.js, authGuard.js, authorize.js, validateParcel.js, errorHandler.js

**Run:** `cd backend; copy .env.example .env; npm install; npm start`

**Test:** Thunder Client: register (201), login (token), GET /parcels/my without token (401), with a customer token on PATCH /hubs/:id (403), POST /parcels with weightKg:'x' (400). Create the agent in Compass by setting role to agent.

**Viva:**
- **Why must requestLogger come first?** So it wraps every request, including ones rejected later; res.on('finish') reports the final status code.
- **401 vs 403?** 401: you are not authenticated (no or bad token). 403: you are authenticated but your role is not allowed.
- **Why ignore role on register?** Otherwise anyone could register as an agent. Agents are created directly in the database.

**Git:**
```powershell
git add -A
git commit -m "Task 3: Implement Express REST API and JWT authentication"
git push
```

## Task 4
**Implemented:** Full Mongoose schemas (required, unique, lowercase, select:false, enum, match, min/max, timestamps), compound index, seed script, server-side charge, unique trackingId, hub must be operational, owner-only cancel, forward-only status, populate and newest-first sort, ValidationError/11000/CastError mapping.

**Important files:** backend/models/Customer.js, Hub.js, Parcel.js · controllers/parcelController.js · middleware/errorHandler.js · seed.js

**Run:** `cd backend; npm run seed; npm start`

**Test:** Register the same email twice (409). POST a parcel with weightKg 50 (400 list). GET /parcels/abc/cancel style bad id (400). Move a parcel booked→delivered directly (400). Book from the offline hub Rajkot (400).

**Viva:**
- **Why select:false on password?** Queries never return the hash by default; login opts in with .select('+password').
- **How does forward-only status work?** FLOW is an ordered array; a move is valid only when indexOf(new) equals indexOf(current)+1.
- **What does the compound index give?** It makes 'my parcels, newest first' use one index for the filter and the sort.

**Git:**
```powershell
git add -A
git commit -m "Task 4: Implement MongoDB schemas, validation and parcel business logic"
git push
```

## Task 5
**Implemented:** node-cache with 60s TTL on GET /hubs with X-Cache MISS/HIT, invalidation on hub PATCH, custom EventEmitter shared instance, parcel-booked event emitted after saving, separate listener simulating a 2s SMS with [NOTIFY] logs and try/catch, 201 sent without waiting, scaling analysis.

**Important files:** backend/cache/hubCache.js · events/parcelEvents.js · listeners/notificationListener.js · controllers/hubController.js, parcelController.js · server.js

**Run:** `cd backend; npm start`

**Test:** GET /hubs twice: X-Cache MISS then HIT. PATCH a hub as agent, GET again: MISS with the new value. POST a parcel and watch the console: the [POST] 201 line prints before [NOTIFY] done.

**Viva:**
- **Why is the 201 sent before the notification finishes?** The listener runs asynchronously after emit(); the controller does not await it, so the client is not delayed by the 2-second SMS.
- **Why a single cache key?** One cache.del('hubs:all') invalidates everything the list endpoint serves.
- **What breaks with 3 instances?** Each has its own cache and its own EventEmitter, so caches go stale and events stay local. Use Redis and a message broker.

**Git:**
```powershell
git add -A
git commit -m "Task 5: Implement caching and event-driven background processing"
git push
```
