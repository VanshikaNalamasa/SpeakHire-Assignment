# SpeakHire Hub — Attendance Status Feature Branch

## What this is

This branch adds the **Attendance Status Indicator with Downstream Gating** feature to the SpeakHire Hub student dashboard.

---

## Folder Structure

```
src/
  components/
    attendance/
      AttendanceStatusBadge.jsx   ← reusable badge, accepts { attendancePercent, threshold }
      AttendanceStatusBadge.css
      ConnectedChampions.jsx      ← gated section; shows lock state when restricted
      ConnectedChampions.css
    student/
      StudentProfileCard.jsx      ← parent component; wires badge + champions together
      StudentProfileCard.css

server/
  routes/
    attendance.routes.js          ← Express endpoints (stretch goal)
```

---

## Where this plugs into the Hub

- `StudentProfileCard` replaces (or wraps) the existing student profile section in the student dashboard view.
- `AttendanceStatusBadge` replaces the static `"Attendance 100%"` text badge in the profile card.
- `ConnectedChampions` replaces the existing Connected Champions section — it receives the computed `status` from the parent and renders either the normal state or the locked state.
- The Express routes mount under `/api` in the Hub's existing Express app:

```js
// In app.js / server.js
const attendanceRoutes = require('./routes/attendance.routes');
app.use('/api', attendanceRoutes);
```

---

## How to run locally

```bash
# Frontend (assumes you're inside the Hub's existing React project)
npm install
npm start
# StudentProfileCard will render on the student dashboard route

# Backend (stretch goal)
cd server
node index.js   # or however the Hub starts its Express server
# Test: GET http://localhost:5000/api/participant/akshay-nair-001/attendance-status
```

To preview all three badge states, open `StudentProfileCard.jsx` and change `attendancePercent` in `MOCK_ATTENDANCE`:
- `100` → On Track (green)
- `74` → At Risk (amber) 
- `60` → Access Restricted (red + lock)

---

## Assumptions about the existing data model

1. **Participant → Partner relationship**: Each participant belongs to one partner (multi-tenant). The attendance threshold is stored at the partner level, not per-participant. I assumed a `partnerId` field on the Participant model.

2. **Course-level attendance records**: I assumed attendance is stored per-course (sessionsAttended / sessionsTotal), not as a single flat `attendancePercent` field. This is consistent with Screen 3 showing per-course breakdowns (IL_Course_01, DL_Course_01, etc.).

3. **Threshold default**: 80% based on the prompt spec. In the real Hub this should be configurable per partner via the Partner config object.

4. **Champion gating logic lives on the frontend for now**: The `status` field returned by the backend endpoint could also be used server-side to gate API responses (e.g. not returning champion data at all if restricted). That would be the more secure approach in production.

---

## Tradeoffs

| Decision | Why | Tradeoff |
|---|---|---|
| Status computed client-side from percent + threshold | Simpler, no extra round-trip | If threshold changes, client needs a refetch |
| Mock data inline in StudentProfileCard | Matches the spec; keeps component self-contained for review | In real Hub, swap `useState(MOCK)` for `useEffect` + fetch |
| CSS files (no CSS-in-JS / Tailwind) | Matches likely Hub conventions for a MEAN stack project | Would adopt whatever system the Hub already uses |
| Backend aggregates at query time | Fixes the 0% vs 90% mismatch on the Partner dashboard | Slightly more compute per request; acceptable at this scale |

---

## The 0% vs 90% mismatch (Partner Dashboard, Screen 3)

Screen 3 shows `Overall Attendance: 0.00%` while individual programs show up to 90% progress. This happens because the top-level attendance figure is reading from a **stale or uninitialized flat field** on the Partner document, rather than aggregating live from course-level attendance records.

The `GET /api/partner/:id/attendance-rollup` endpoint fixes this by summing `sessionsAttended / sessionsTotal` across all participants and courses at query time.
