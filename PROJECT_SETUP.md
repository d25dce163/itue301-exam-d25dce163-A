# SwiftParcel: Setup Guide (Windows PowerShell)

## 1. Install the software
1. **Node.js 20 LTS**: https://nodejs.org (check with `node -v` and `npm -v`).
2. **MongoDB Community Server** + **MongoDB Compass**: https://www.mongodb.com/try/download/community (choose "Install as a Service"). Or use a free MongoDB Atlas cluster and paste its connection string as `MONGO_URI`.
3. **Git**: https://git-scm.com, and **VS Code** (with the Thunder Client extension).

## 2. Open the project
Extract the ZIP, then `cd itue301-exam-d25dce163-A` and `code .`

## 3. Backend (terminal 1)
```powershell
cd backend
copy .env.example .env      # open .env and set MONGO_URI and JWT_SECRET
npm install
npm run seed                # hubs + agent account (Task 4 onwards)
npm start                   # http://localhost:5000
```

## 4. Frontend (terminal 2)
```powershell
cd frontend
copy .env.example .env
npm install
npm run dev                 # http://localhost:5173
npm run build               # production build, shows the AgentPanel chunk
```

## 5. Test the API with Thunder Client
1. `POST http://localhost:5000/api/v1/auth/register` body `{"name":"Asha","email":"asha@test.com","password":"secret123"}` → 201.
2. `POST .../auth/login` same email/password → copy `token`.
3. `GET .../hubs` → note a hub `_id` and the `X-Cache` header (MISS first, HIT on repeat).
4. `POST .../parcels`, header `Authorization: Bearer <token>`, body `{"originHubId":"<id>","destinationCity":"Mumbai","weightKg":2,"serviceType":"express"}` → 201, charge 135.
5. Log in as `agent@swiftparcel.in` / `Agent@123` and `PATCH .../parcels/<id>/status`.

## 6. Troubleshooting
| Problem | Fix |
|---|---|
| `MongoNetworkError` / connection refused | Start the MongoDB service (`net start MongoDB` in an admin PowerShell) or check `MONGO_URI`. |
| `EADDRINUSE :5000` | Change `PORT` in `.env`, or stop the other process: `netstat -ano \| findstr :5000`. |
| Frontend shows "Unable to load" | Backend not running, or `VITE_API_URL` wrong. Restart `npm run dev` after editing `.env`. |
| CORS error | Backend must be running with `cors()` enabled (already set in `server.js`). |
| `bcrypt` install error | Use Node 20 LTS and run `npm install` again. |
| 401 everywhere | Token expired (1 hour). Log out and in again. |

## 7. GitHub
1. On github.com create a **public** repository named exactly `itue301-exam-d25dce163-A` (no README, no .gitignore).
2. One-time link and first push:
```powershell
git remote add origin https://github.com/<your-username>/itue301-exam-d25dce163-A.git
git push -u origin main
```
3. Final commit SHA for the form: `git log -1 --format=%H`
4. Never commit `.env` or `node_modules` (the `.gitignore` already blocks them).

## 8. Five commits (one per task)
Each task ZIP extracts over the same folder. For every task: extract with `-Force`, then stage and commit.
```powershell
Expand-Archive -Path ..\SwiftParcel_TaskN.zip -DestinationPath .. -Force
git add -A
git commit -m "<message for that task>"
git push
```
The first time (Task 1) run `git init -b main` before `git add -A`. Task 2 also needs `Remove-Item frontend\src\utils\sampleParcels.js` first.
