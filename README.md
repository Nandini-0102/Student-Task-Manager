# Student Task Manager

Starter repository for the **RepoRevive 90-Minute Development Sprint**.

---

## 1. Project Overview

**Student Task Manager** is a client-side web application designed to help students organize academic coursework, exam preparation, project milestones, and personal tasks in one place.

This repository provides a runnable starter foundation containing routing, layout scaffolding, reusable UI components, and sample task data. Core CRUD operations, LocalStorage persistence, filtering, validation, and dynamic statistics are intentionally left incomplete for participants to implement.

---

## 2. Problem Statement

Students frequently manage assignments, exam schedules, group projects, learning goals, and personal errands across disconnected platforms such as spreadsheets, chat messages, sticky notes, and calendars. Without a single centralized view, deadlines are easy to miss and task progress is difficult to track.

---

## 3. Project Objectives

- Provide a centralized, lightweight web interface to create, view, update, and track student tasks.
- Persist task records locally in the browser using `localStorage` without requiring a backend server.
- Enable quick visibility into total, pending, and completed tasks from a unified dashboard.
- Support organizing tasks by category and locating tasks via search and filtering.
- Maintain a clean, modular React architecture suitable for parallel team collaboration.

---

## 4. Intended Users

- **College and university students** tracking coursework, lab reports, exams, and group projects.
- **Self-directed learners** organizing study plans, tutorials, and personal deadlines.

---

## 5. Technology Stack

- **React** (`^18.3.1`) – UI component library
- **Vite** (`^6.0.1`) – Fast development server and bundler
- **JavaScript (ES Modules)** – Application logic
- **CSS** – Base styling (`src/index.css`)
- **React Router** (`react-router-dom ^6.28.0`) – Client-side routing
- **Browser LocalStorage** – Client-side data persistence
- **Lucide React** (`lucide-react ^0.468.0`) – Icon set

No external APIs or backend services are required.

---

## 6. Installation Instructions

1. Ensure **Node.js** (v18 or higher recommended) and **npm** are installed.
2. Clone or download this repository and navigate to the project root:
   ```bash
   cd "Student Task Manager"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

---

## 7. Run Commands

- **Start development server:**
  ```bash
  npm run dev
  ```
- **Create production build:**
  ```bash
  npm run build
  ```
- **Preview production build locally:**
  ```bash
  npm run preview
  ```

---

## 8. Folder Structure

```text
Student Task Manager/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── Navbar.jsx        # Top navigation links across all main pages
    │   ├── StatCard.jsx      # Reusable metric card for dashboard statistics
    │   ├── TaskCard.jsx      # Task summary card with action triggers
    │   ├── TaskForm.jsx      # Shared form layout for adding and editing tasks
    │   └── TaskList.jsx      # Renders a list of TaskCard items
    ├── data/
    │   └── sampleTasks.js    # Initial 12 sample student tasks and categories
    ├── pages/
    │   ├── Dashboard.jsx     # Overview stats, quick navigation, recent task preview
    │   ├── AllTasks.jsx      # Full task list with search and category controls
    │   ├── AddTask.jsx       # Page wrapper for creating a new task
    │   ├── TaskDetails.jsx   # Detailed view, status toggle, edit form, delete action
    │   ├── CompletedTasks.jsx# Filtered list of completed tasks
    │   └── About.jsx         # Project overview and starter information
    ├── services/
    │   └── taskStorage.js    # LocalStorage abstraction layer (stubbed with TODOs)
    ├── App.jsx               # Route definitions and top-level layout shell
    ├── main.jsx              # React root entry point
    └── index.css             # Minimal starter stylesheet
```

---

## 9. Architecture Description

The application follows a simple three-layer client-side React architecture:

1. **Routing & Pages (`src/App.jsx`, `src/pages/*`):**
   `BrowserRouter` maps URL paths to six top-level page components. Pages coordinate page-level state and compose reusable components.
2. **UI Components (`src/components/*`):**
   Presentational and form components (`Navbar`, `StatCard`, `TaskList`, `TaskCard`, `TaskForm`) encapsulate UI structure so multiple pages can share consistent task rendering and form controls.
3. **Data & Storage (`src/data/sampleTasks.js`, `src/services/taskStorage.js`):**
   `sampleTasks.js` defines the default dataset and category constants. `taskStorage.js` provides the single integration boundary for reading, saving, creating, updating, toggling, and deleting tasks in `localStorage`.

---

## 10. Page-Wise Explanation

| Page | Route | Current Starter Behavior | Target Functionality |
| --- | --- | --- | --- |
| **Dashboard** | `/` | Displays static placeholder stat cards, quick links, and 5 sample tasks. | Dynamically compute total, pending, and completed counts from stored tasks. |
| **All Tasks** | `/tasks` | Displays all tasks plus un-wired search input and category dropdown. | Filter tasks live by search query (title/description) and selected category, with empty states. |
| **Add Task** | `/add-task` | Renders `TaskForm` with title, description, due date, category, and notes. | Validate inputs, save the new task to `localStorage`, and redirect or confirm creation. |
| **Task Details** | `/tasks/:id` | Shows all fields of a single task and toggles an inline edit form. | Support editing fields, toggling completion status, and deleting the task with redirect. |
| **Completed Tasks** | `/completed` | Displays sample tasks whose `status === 'completed'`. | Reflect live `localStorage` updates and show a clear empty state if none are completed. |
| **About** | `/about` | Displays static project overview and problem statement. | Keep updated with accurate app usage notes and documentation. |

---

## 11. Initial Features to Be Implemented

Participants should complete the unfinished features marked with `TODO` comments across the codebase:

1. **LocalStorage Persistence (`src/services/taskStorage.js`):**
   - Seed `localStorage` with `sampleTasks` on first load when no saved data exists.
   - Read and write tasks reliably using `JSON.parse` / `JSON.stringify`.
2. **Task Creation (`src/components/TaskForm.jsx`, `src/pages/AddTask.jsx`):**
   - Generate unique task IDs and default `status` to `'pending'`.
   - Save newly created tasks and navigate to `/tasks` or the new task's detail page.
3. **Form Validation (`src/components/TaskForm.jsx`):**
   - Validate required fields (such as title and due date) and display inline error messages.
4. **Task Editing (`src/pages/TaskDetails.jsx`, `src/components/TaskForm.jsx`):**
   - Save edited fields (`title`, `description`, `dueDate`, `category`, `notes`) back to `localStorage` and update UI state.
5. **Task Deletion (`src/components/TaskCard.jsx`, `src/pages/TaskDetails.jsx`):**
   - Remove the task from `localStorage` (with user confirmation) and refresh the list or navigate away.
6. **Completion Status Updates (`src/components/TaskCard.jsx`, `src/pages/TaskDetails.jsx`):**
   - Toggle `status` between `'pending'` and `'completed'` and persist immediately.
7. **Search & Category Filtering (`src/pages/AllTasks.jsx`):**
   - Filter tasks case-insensitively by `title` and `description`.
   - Filter tasks by selected `category` (`All` shows every category).
8. **Dynamic Dashboard Statistics (`src/pages/Dashboard.jsx`):**
   - Compute Total, Pending, and Completed task counts directly from the active task list.
9. **Proper Empty States (`src/components/TaskList.jsx`, `src/pages/AllTasks.jsx`, `src/pages/CompletedTasks.jsx`):**
   - Display helpful empty-state messages and action links (e.g., link to `/add-task`) when no tasks match or exist.
10. **UI & Responsiveness Improvements (`src/index.css` and components):**
    - Improve spacing, typography, visual hierarchy, active navigation styling, and mobile responsiveness.

---

## 12. Task Data Model

Each task object follows this schema:

```js
{
  id: 'task-1',              // string: unique task identifier
  title: 'Task Title',       // string: short summary of the task
  description: 'Details...', // string: full task description
  category: 'Assignment',    // string: Assignment | Examination | Project | Personal | Learning
  dueDate: '2026-12-22',     // string: ISO date format (YYYY-MM-DD)
  status: 'pending',         // string: 'pending' | 'completed'
  notes: 'Optional notes'    // string: additional reminders or links
}
```

---

## 13. Task Creation Workflow

1. User navigates to **Add Task** (`/add-task`) from the navbar or dashboard quick links.
2. User enters **Task Title**, **Description**, **Due Date**, **Category**, and **Optional Notes**.
3. On form submit, `TaskForm` validates required fields.
4. If validation fails, inline error feedback is shown and submission stops.
5. If validation passes, `createTask()` generates a unique `id`, sets `status` to `'pending'`, appends the task to the stored task list, and writes the updated array to `localStorage`.
6. The user receives confirmation and is navigated to `/tasks` (or `/tasks/:id`) where the new task appears immediately.

---

## 14. Task Completion Workflow

1. User locates a task on **Dashboard**, **All Tasks**, or **Task Details**.
2. User clicks **Mark Completed** (or **Mark Pending** to revert).
3. `toggleTaskStatus(taskId)` updates the matching task's `status` field and persists the updated array to `localStorage`.
4. React state updates immediately so:
   - The task badge reflects the new status (`completed` or `pending`).
   - **Completed Tasks** (`/completed`) includes or removes the task accordingly.
   - **Dashboard** (`/`) updates Pending and Completed counts dynamically.

---

## 15. Functional Acceptance Criteria

- [ ] App loads with the initial sample tasks seeded in `localStorage` if storage is empty.
- [ ] Creating a task via `/add-task` validates input, persists to `localStorage`, and survives page refresh.
- [ ] Editing a task on `/tasks/:id` updates its fields in `localStorage` and survives page refresh.
- [ ] Deleting a task removes it from `localStorage` and updates the visible task list without errors.
- [ ] Toggling completion status updates the task badge, `/completed` list, and dashboard statistics.
- [ ] Searching on `/tasks` filters tasks by title or description in real time.
- [ ] Selecting a category on `/tasks` filters tasks by that category and combines cleanly with search.
- [ ] Dashboard displays accurate counts for Total, Pending, and Completed tasks.
- [ ] Empty states appear cleanly when search/filters yield no matches or when no completed tasks exist.
- [ ] All six routes (`/`, `/tasks`, `/add-task`, `/tasks/:id`, `/completed`, `/about`) render without console or build errors.

---

## 16. Suggested Implementation Order

1. **Storage Layer First:** Complete `src/services/taskStorage.js` (`getTasks`, `saveTasks`, `createTask`, `updateTask`, `deleteTask`, `toggleTaskStatus`).
2. **Shared State Synchronization:** Ensure pages/components re-read or share updated task state after mutations.
3. **Create & Validate Tasks:** Wire `TaskForm.jsx` validation and submission for `/add-task`.
4. **Update, Toggle & Delete:** Wire status toggle, edit save, and delete handlers in `TaskCard.jsx` and `TaskDetails.jsx`.
5. **Search, Filter & Empty States:** Implement search/category filtering in `AllTasks.jsx` and empty states in `TaskList.jsx` / `CompletedTasks.jsx`.
6. **Dynamic Dashboard Stats:** Replace hardcoded numbers in `Dashboard.jsx` with computed counts.
7. **UI & Responsive Polish:** Enhance `src/index.css` spacing, typography, hierarchy, and mobile layout.

---

## 17. GitHub Collaboration Guidelines

The codebase is organized for parallel development across four independent workstreams:

| Track | Primary Files | Responsibilities |
| --- | --- | --- |
| **1. Task CRUD & Storage** | `src/services/taskStorage.js`, `src/components/TaskForm.jsx`, `src/pages/AddTask.jsx`, `src/pages/TaskDetails.jsx` | LocalStorage persistence, validation, create, edit, delete, and status toggle. |
| **2. Dashboard & Statistics** | `src/pages/Dashboard.jsx`, `src/components/StatCard.jsx`, `src/pages/CompletedTasks.jsx` | Dynamic counts, summary metrics, and completed task syncing. |
| **3. Listing, Search & Filtering** | `src/pages/AllTasks.jsx`, `src/components/TaskList.jsx`, `src/components/TaskCard.jsx` | Live search, category filtering, and empty state handling. |
| **4. UI & Responsive Design** | `src/index.css`, `src/components/Navbar.jsx`, page layouts | Typography, spacing, visual hierarchy, mobile responsiveness, and active nav states. |

### Workflow Tips
- Create a dedicated feature branch per track or issue (e.g., `feat/task-storage`, `feat/search-filter`, `feat/ui-polish`).
- Keep changes scoped to your assigned components/pages to minimize merge conflicts.
- Run `npm run build` before opening a pull request to verify there are no syntax or bundling errors.

---

## 18. Testing Instructions

Perform manual verification after implementing each feature:

1. **Persistence Check:**
   - Add a new task on `/add-task`, refresh the browser (`F5`), and verify the task remains on `/tasks`.
2. **Edit & Delete Check:**
   - Open a task on `/tasks/:id`, edit its title/notes, save, and refresh to verify changes persist.
   - Delete a task and confirm it disappears from `/tasks`, `/completed`, and `Dashboard` counts after refresh.
3. **Completion Flow Check:**
   - Toggle a pending task to completed; verify it appears under `/completed` and updates Dashboard counts.
4. **Search & Category Filter Check:**
   - Search for keywords (e.g., `"Lab"`, `"SQL"`) and combine with category selections (`Assignment`, `Examination`, etc.).
   - Enter a non-matching query (e.g., `"zzzz"`) and verify an empty state message is shown.
5. **Form Validation Check:**
   - Attempt to submit `/add-task` with an empty title or missing due date and confirm validation prevents submission.
6. **Build Check:**
   - Run `npm run build` and confirm zero build errors.
