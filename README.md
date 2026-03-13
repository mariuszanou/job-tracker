# Job Application Tracker

A state-driven job application tracker built with vanilla JavaScript, centralized state management, routing, and reusable UI components.

This project demonstrates how a real frontend application can be structured without relying on frameworks. It focuses on predictable state updates, clear data flow, and reusable UI architecture.

The application allows a user to track job applications, manage statuses, and review details through a clean single-page interface powered by a custom state store and reducer system.

---

## Why This Project Exists

Modern frontend frameworks hide many important application fundamentals. This project intentionally removes those abstractions and implements them directly to demonstrate core engineering principles such as:

- centralized application state
- reducer-based state updates
- selector-driven rendering
- route-driven UI views
- local persistence
- reusable UI integration

The goal is not to replace frameworks, but to understand the architecture they are built upon.

---

## Core Features

- Add, edit, and delete job applications
- Filter applications by status
- Search applications by company or role
- Sort by company, status, or last updated
- Dedicated application detail view
- Local persistence with `localStorage`
- Accessible forms with validation feedback
- Modal dialogs and toast notifications powered by **PureUI**

---

## Related Project

This application integrates components from **PureUI**, a small vanilla JavaScript component library built in a separate project.

PureUI provides:

- Modal
- Toast notifications
- Dropdown
- Tabs
- Tooltip
- Accordion

PureUI demonstrates reusable component architecture, while the Job Application Tracker demonstrates **application-level architecture**.

Together, these projects show how reusable UI components can power a complete frontend application.

## Overview

The Job Application Tracker is a personal productivity application for tracking job applications through different stages of the hiring process.

It is intentionally **applicant-facing**, not admin-facing:

- No job board
- No recruiter dashboard
- No authentication
- No backend
- No multi-user roles

Instead, it focuses on a single user managing their own application pipeline.

This project was designed to demonstrate how a real frontend application can be built in vanilla JavaScript using a state-driven architecture.

---

## Why This Project Exists

This project extends beyond UI components and focuses on **application-level engineering**.

The goal was to demonstrate:

- A centralized store as a single source of truth
- Explicit actions and predictable reducer logic
- Derived state through selectors
- Route-driven UI rendering
- Local persistence with `localStorage`
- Reuse of a custom component library (PureUI)

Where Project 1 focused on component architecture, this project focuses on **application architecture**.

---

## Core Features

### MVP Features

- Add a job application
- Edit an existing application
- Delete an application
- View all applications in a searchable, filterable list
- View application details on a dedicated route
- Sort by company, status, or last updated
- Persist state to `localStorage`
- Use reusable Modal and Toast components from PureUI

---

## State-Driven Architecture

This application is built around the principle:

> State drives the UI.

Instead of directly manipulating the DOM in response to user actions, the app follows this flow:

1. User interaction occurs
2. An action is dispatched
3. A reducer computes the next state
4. The UI re-renders from state

This keeps data flow explicit and predictable.

---

### Store Responsibilities

The store is responsible for:

- Holding the current application state
- Dispatching actions
- Running reducers
- Notifying subscribers when state changes

Core API:

- `getState()`
- `dispatch(action)`
- `subscribe(listener)`

---

### Reducer Structure

State updates are split into focused reducers:

- `uiReducer` → route, filters, sorting, modal state, selection
- `applicationsReducer` → normalized application entities
- `metaReducer` → versioning and persistence metadata

These reducers are combined by `rootReducer`.

---

### Selector Strategy

Selectors compute derived data for the UI, such as:

- Visible applications
- Filtered application lists
- Sorted application lists
- Application counts by status
- Active application for detail view

This keeps rendering logic simple and prevents duplication across views.

---

## State Shape

```js
{
  meta: {
    version: 1,
    lastSavedAt: 0
  },

  ui: {
    route: {
      name: "applications",
      params: {}
    },
    modals: {
      appFormOpen: false,
      confirmDeleteOpen: false
    },
    selection: {
      activeApplicationId: null
    },
    filters: {
      query: "",
      status: "all"
    },
    sort: {
      key: "updatedAt",
      dir: "desc"
    }
  },

  entities: {
    applications: {
      byId: {},
      allIds: []
    }
  }
}
```

This structure separates:

- **interface state** (`ui`)
- **domain data** (`entities`)
- **persistence metadata** (`meta`)

---

## Routing

The application uses a hash-based router.

**Supported routes:**

- `#/applications`
- `#/applications/:id`

Routing updates application state through dispatched actions rather than bypassing the store.

This keeps navigation aligned with the state-driven architecture.

---

## Persistence

Application data is persisted to `localStorage`.

**Persisted data includes:**

- Metadata
- Application entities
- Filters
- Sorting preferences

A debounced save strategy is used to avoid excessive writes.

---

## Form Validation

The Add/Edit Application form includes validation for:

- Required company name
- Required role/title
- Required status
- URL must start with `http://` or `https://`
- Applied Date is required when status is `applied`

**Validation feedback includes:**

- Summary error message
- Field-level error messages
- Invalid field highlighting
- Automatic focus on the first invalid input

---

## PureUI Integration

This project reuses components built in Project 1:

- **Modal** for Add/Edit and Delete confirmation flows
- **Toast** for application feedback messages

This demonstrates that PureUI is not only a component showcase, but a reusable interface system that can support real applications.

---

## Accessibility Considerations

This application includes:

- Keyboard-accessible forms and controls
- Focusable action buttons
- Semantic heading structure
- Modal-based focus management through PureUI
- Live-region announcements through Toast notifications
- Validation feedback with clear field error states

Accessibility is treated as part of behavior, not visual polish alone.

---

## Folder Structure

```
src/
├── app/
│   ├── persist.js
│   └── router.js
├── state/
│   ├── actionTypes.js
│   ├── actions.js
│   ├── initialState.js
│   ├── rootReducer.js
│   ├── reducers/
│   ├── selectors/
│   └── store/
├── ui/
│   ├── appView.js
│   ├── views/
│   ├── components/
│   ├── dom/
│   └── styles/
└── lib/
    └── pureui/
```

This structure separates:

- Application infrastructure
- State management
- UI rendering
- Reusable library integration

---

## Engineering Decisions

### Why Vanilla JavaScript?

This project intentionally avoids frameworks to make core application mechanics explicit:

- Store design
- Reducer flow
- Route synchronization
- Selector-based rendering
- Persistence boundaries
- Event lifecycle control

The goal is to demonstrate fundamentals directly rather than through abstractions.

---

### Why Normalized State?

Even though the MVP is small, normalized state was chosen because it scales better and reinforces disciplined state modeling.

It also makes updates and future extensions more predictable.

---

### Why Hash Routing?

Hash routing is simple, stable, and requires no server configuration.

That keeps the project focused on state architecture rather than deployment concerns.

---

## Tradeoffs

This project intentionally does not include:

- Authentication
- Backend syncing
- Multi-user collaboration
- Recruiter/admin interface
- Drag-and-drop board view
- Import/export flows
- Contacts/timeline entities (yet)

These were excluded to keep the project focused on state-driven application fundamentals.

---

## Future Improvements

Planned next steps could include:

- Kanban board view by status
- JSON import/export
- Contacts and interview timeline
- Undo delete flow
- Selector memoization
- Route-based modal opening
- Improved render performance through partial updates

---

## What This Project Demonstrates

This project demonstrates the ability to build:

- A single-page application without frameworks
- A centralized state architecture
- Predictable UI rendering from state
- Reusable UI integration across projects
- Accessibility-aware form and interaction patterns

It reflects a frontend engineering mindset focused on structure, clarity, and maintainability.

---

## Final Summary

The Job Application Tracker is a focused demonstration of state-driven frontend architecture in vanilla JavaScript.

It complements PureUI by showing how reusable components can be applied within a real application, and it proves a strong foundation in:

- State management
- Reducers and selectors
- Routing
- Persistence
- CRUD workflows
- Accessibility-aware UI behavior
