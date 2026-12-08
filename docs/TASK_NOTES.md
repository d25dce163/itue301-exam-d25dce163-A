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
