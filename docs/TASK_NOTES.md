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
