# Report checklist: `D25DCE163_SetA_Report.pdf`
Save screenshots in `screenshots/` and combine them into the PDF (Word or Google Docs → Export PDF).
- [ ] My Parcels page with parcel cards, status badges and the filter
- [ ] Thunder Client/Postman: `POST /api/v1/parcels` → 201
- [ ] Thunder Client/Postman: a 400 or 409 error response (e.g. duplicate email)
- [ ] `npm run build` output showing the `AgentPanel-*.js` chunk
- [ ] DevTools Network tab on Slow 3G showing the chunk loads only on `/agent`
- [ ] Response headers `X-Cache: MISS` then `HIT`
- [ ] Backend console: `[POST] ... [201]` line printed before `[NOTIFY] done`
- [ ] MongoDB Compass showing a saved Parcel document
