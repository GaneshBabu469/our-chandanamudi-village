# Chandanamudi Village Website

A bilingual (Telugu + English) React + TypeScript + MUI starter website for the Chandanamudi community.

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Included in this starter

- Responsive homepage
- Telugu / English language toggle
- Village information sections
- Local business, community, gallery and contact sections
- Basic contribution form UI (demo only; it does not save submissions)

## Before public launch

- Verify the village's administrative details and exact location.
- Replace stock landscape images with real village photos shared with permission.
- Add verified village history, facilities, contacts and announcements.
- Connect the contribution form to a secure NestJS API and database.
- Add an admin login, moderation and spam protection.
- Obtain consent before publishing people's names, photos or phone numbers.
- Make clear that this is a community website, not an official government portal.

## Suggested next backend modules

- `auth`: admin authentication and roles
- `announcements`: create, review, publish and archive notices
- `businesses`: local business submissions and directory
- `events`: festival and community event calendar
- `gallery`: photo uploads and moderation
- `submissions`: contact and community contributions
