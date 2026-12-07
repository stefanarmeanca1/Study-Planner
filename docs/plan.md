# Study Planner

## 1. Initial idea

The application is designed to help the user organize their academic
work more efficiently by providing a simple and intuitive UI and a 
centralized place to manage their assignments, modules, deadlines
and revision sessions.

As a student, I often struggle to keep track of multiple assignments and
deadlines. The main goal of the applicaton `Study Planner` is to simplify
academic planning and help users monitor their progress.

I chose this project because I enjoy working on projects that require good organization. It keeps my mind in constant need to make it as organized as possible and the reward, in my opinion, is really sweet.

## 2. Scope

### Must-have features

 - Create, edit, complete and delete assignments
 - Filter work by module, priority, completion state, or deadline.
 - Provide dashboard, module, assignment, and settings routes
 - Show overdue, due-soon, and completed summaries.
 - Provide a responsive and accessible user interface.
 - Provide a useful 404 page.

 ###  Optional features

 - Display individual module progress.
 - Reset applicaton data to its initial state.

 ### Deliberately left out

 - User authentication and registration
 - Cloud synchronization
 - Email notifications

## 3. User journey

1. The user opens the application and accesses the `Dashboard`.
2. The user checks their academic progress, upcoming deadlines and 
   overdue assignments.
3. The user navigates to the `Modules` page to view their academic
   modules and organize revision sessions.
4. The user navigates to the `Assignments` page.
5. The user creates an assignment
6. The user filters assignments based on their needs.
7. The user edits, completes or deletes an assignment.
8. The user returns to the dashboard to check their updated progress
9. The user accesses the `Settings` page to manage preferences
10. The user closes and reopens the application and the data is still
    intact.

## 4. Application structure

### Current folder structure

```
src/
├── assets/
├── components/
│   ├── Header.jsx
│   └── Sidebar.jsx
├── context/
├── data/
├── hooks/
├── pages/
│   ├── Assignments.jsx
│   ├── Dashboard.jsx
│   ├── Modules.jsx
│   ├── NotFound.jsx
│   └── Settings.jsx
├── utils/
├── App.jsx
├── main.jsx
└── theme.js
```

### Routes

| Route | Page | Responsibility |
|---|---|---|
| `/` | Dashboard | Academic overview |
| `/modules` | Modules | Module and revision session management |
| `/assignments` | Assignments | Assignment and deadline management |
| `/settings` | Settings | Application preferences |
| `*` | NotFound | Page not found and return to dashboard |

### Reusable Components

| Component | Responsibility |
|---|---|
| Header | Displays the application title |
| Sidebar | Provides navigation between pages |

### Planned shared state

React Context will be used to share application data between pages.

A custom `useLocalStorage` Hook will be implemented to persist application data. It will a generic one so that it can be reused for
assignments, modules, revision sessions and settings.

## 5. Data model

### Module

| Field | Type |
|---|---|
| id | string |
| name | string |
| code | string |
| description | string |

### Assignment

| Field | Type |
|---|---|
| id | string |
| moduleId | string |
| title | string |
| description | string |
| dueDate | string |
| priority | string |
| completed | boolean |

### Revision session

| Field | Type |
|---|---|
| id | string |
| moduleId | string |
| title | string |
| date | string |
| duration | number |
| completed | boolean |

### Relationships

- Each module can have multiple assignments
- Each module can have multiple revision sessions

### Validation rules

- IDs must be unique.
- Titles must not be empty.
- Selected modules must exist.
- Dates must be valid.
- Priority must be low, medium or high.
- Revision duration must be greater than zero.

## 6. Data source

- JSO N files will provide the initial application data.
- `localStorage` will save user changes.
- No external API or backend needed,
- Empty lists and errors will display appropiate messages.
- No loading state is needed, data is available locally.

## 7. Interface plan

### Responsive layout

- Permanent sidebar on larger screens.
- Hamburger menu on smaller screens.
- Material UI Drawer for mobile navigation.
- Responsive content, cards and forms.

### Material UI components

 - AppBar
 - Toolbar
 - Drawer
 - IconButton
 - Box
 - Container
 - Typography
 - List
 - ListItemButton

