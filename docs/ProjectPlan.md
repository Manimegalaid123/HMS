# Hostel Management System — 6-Hour Delivery Plan

## Goals
- Replace manual note-based processes with a simple web app.
- Student mobile-first flows; Admin approvals and dashboards.
- Start with a working frontend; optional lightweight backend.

## Features → Screens
- Complaints: Student submits, Admin reviews/resolves.
- Notifications: Admin posts updates; students see feed.
- Home Leave: Parent verification + approval flow.
- College Leave: Auto-generate letter PDF; admin sign/approve.
- Outing Register: Check-out/in with reason + destination.
- Mess Selection: Daily Veg/Non-Veg choice; live counts.

## Existing Components (frontend)
- Student: `Home`, `StudentDashboard`, `ComplaintSystem`, `ParentLeave`, `CollegeLeave`, `OutingRegister`, `MessSelection`, `Notifications`.
- Admin: `AdminDashboard`, `AdminPanel`, `Complaints`.

## Suggested Folder Structure
```
src/
  App.tsx
  main.tsx
  index.css
  types/
    index.ts        # shared types (Complaint, Leave, Outing, MenuChoice, Announcement)
  api/
    client.ts       # fetch wrapper
    complaints.ts   # /complaints
    leaves.ts       # /leaves (home, college)
    outings.ts      # /outings
    mess.ts         # /mess-choice, /menu
    notifications.ts# /announcements
  state/
    store.ts        # lightweight global state (Zustand or Context)
  components/
    ...             # existing UI components
```

## Minimal Backend (fast options)
- Option A: No backend initially; persist to `localStorage` and simulate approvals.
- Option B: `json-server` for quick REST:
  - Install: `npm i -D json-server`
  - Create `server/db.json` with collections: `complaints`, `leavesHome`, `leavesCollege`, `outings`, `messChoices`, `announcements`.
  - Run: `npx json-server --watch server/db.json --port 4000`
- Option C: Express + SQLite (better control, still simple).

## REST API (if using B/C)
- POST/GET/PATCH `/complaints`
- POST/GET/PATCH `/leaves/home`
- POST/GET/PATCH `/leaves/college` (generate letter, store status)
- POST `/outings` (check-out), PATCH `/outings/:id` (check-in)
- POST `/mess-choice` (student daily choice), GET `/mess-choice/summary?date=...`
- POST/GET `/announcements`

## Roles & Flow
- Student: Dashboard → submit complaints/leaves/outings/mess choice → view status/notifications.
- Admin: Dashboard → see counts → review complaints/leaves → approve/reject → post notifications → view mess summary.
- Parent: Verification step (Home Leave) via phone OTP or call log recorded in system.

## 6-Hour Breakdown
1) Wire current components with local state and `localStorage`.
2) Add simple API client that points to `json-server` (optional) and swap later.
3) Implement forms and status lists for each feature.
4) Admin review lists + approve actions.
5) Mess summary counts view.
6) Announcements posting + feed.

## Commands
```bash
# Dev
npm run dev

# Optional mock API
npx json-server --watch server/db.json --port 4000

# Build
npm run build
```

## Next Steps (post-MVP)
- Authentication (student/admin), parent phone verification.
- PDF generation for college leave (server-side or client-side).
- Push notifications (Web Push) and role-based access.
- Deployment (Vercel/Netlify).
