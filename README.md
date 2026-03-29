# react-profile-archive

**Contact-style directory UI with client-side substring filtering over the DOM (Create React App + React 19).**

## GitHub metadata (copy-paste)

| Field | Suggested value |
|--------|------------------|
| **Repository name** | `react-profile-archive` |
| **Description** | CRA + React 19 SPA: static contact rows, search input filters visible cards via DOM `querySelector` + `keyup` (case-insensitive name match), asset-backed avatars. |

## Overview

Single-page layout that renders a searchable list of profile rows (avatar, display name, message preview, timestamp). Data is defined in-memory in `ProfileCards.jsx`; filtering is implemented imperatively in `ProfileArchive.jsx` using the native DOM API rather than derived React state.

## Tech stack

- **Runtime**: React 19.2.x, React DOM 19.2.x  
- **Tooling**: Create React App (`react-scripts` 5.x)  
- **Styling**: Component-scoped layout in `App.css` (flexbox, fixed card chrome)  
- **Assets**: Local images via webpack imports (`*.avif`, `*.jpg`, `*.png`)

## Project structure

```
src/
├── App.js                 # Root shell; mounts ProfileArchive
├── App.css                # Layout for archive, search bar, cards
├── components/
│   ├── ProfileArchive.jsx # useEffect: binds search input, toggles .profileCard display
│   ├── ProfileCards.jsx   # Static profileList → mapped <article.profileCard>
│   └── SearchInput.jsx    # Controlled markup; id="userSearch" for DOM lookup
└── assets/images/         # Profile avatars
```

## Behavior (filtering)

1. On mount, `ProfileArchive` attaches a `keyup` listener to `#userSearch`.  
2. On each event, the handler lowercases the input and iterates `.profileCard` nodes.  
3. Each card’s visible name is read from the nested `h3` text; substring match (`includes`) sets `display` to `flex` or `none`.  
4. Cleanup removes the listener on unmount.

This is **imperative DOM filtering**; re-renders are not driven by React state for the filter string.

## Prerequisites

- Node.js LTS (compatible with `react-scripts` 5)  
- npm (lockfile present)

## Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Dev server (default port 3000) |
| `npm run build` | Production bundle to `build/` |
| `npm test` | Jest + React Testing Library (CRA default) |

## Local development

```bash
npm install
npm start
```

## License

Private / educational use unless you add an explicit license file.
