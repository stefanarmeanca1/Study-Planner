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

 - Create, edit, complete and delete assignments.
 - Create, edit and delete academic modules.
 - Create, edit, complete and delete revision sessions.
 - Load sample data optionally from the Settings page.
 - Start with empty lists on the first application launch.
 - Filter work by module, priority, completion state, or deadline.
 - Provide dashboard, module, assignment, and settings routes
 - Show overdue, due-soon, and completed summaries.
 - Provide a responsive and accessible user interface.
 - Provide a useful 404 page.

 ###  Optional features

 - Display individual module progress.
 - Dark mode
 - Reset applicaton data to its initial state.

 ### Deliberately left out

 - User authentication and registration
 - Cloud synchronization
 - Email notifications

## 3. User journey

1. The user opens the application and accesses the `Dashboard`.
2. The user checks their academic progress, upcoming deadlines and 
   overdue assignments.
3. The user navigates to the `Modules` page to create and manage      academic modules and organize revision sessions.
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
│   ├── Sidebar.jsx
│   ├── ModuleCard.jsx
│   ├── ModuleForm.jsx
│   ├── AssignmentCard.jsx
│   ├── AssignmentForm.jsx
|   ├── AssignmentFilters.jsx
│   ├── RevisionSessionCard.jsx
│   ├── RevisionSessionForm.jsx
|   ├── StatCard.jsx
|   └── ThemeWrapper.jsx
├── context/
│   ├── PlannerContext.js
│   └── PlannerProvider.jsx
├── data/
│   ├── modules.json
│   ├── assignments.json
│   └── revisionSessions.json
├── hooks/
│   ├── useLocalStorage.js
│   └── usePlanner.js
├── pages/
│   ├── Assignments.jsx
│   ├── Dashboard.jsx
│   ├── Modules.jsx
│   ├── NotFound.jsx
│   └── Settings.jsx
├── utils/
|   ├── assignmentUtils.js
|   └── dateUtils.js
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
| AssignmentCard | Displays assignment information and available actions |
| AssignmentForm | Reusable controlled form for creating and editing assignments |
| ModuleCard | Displays module information and available actions |
| ModuleForm | Reusable controlled form for creating and editing modules |
| RevisionSessionCard | Displays revision session information |
| RevisionSessionForm | Controlled form for creating and editing revision sessions |
| StatCard | Displays reusable dashboard statistics |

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
- A module cannot be deleted while it has associated assignments or
  revision sessions.

### Validation rules

- IDs must be unique.
- Titles must not be empty.
- Selected modules must exist.
- Dates must be valid.
- Priority must be low, medium or high.
- Revision duration must be greater than zero.
- Modules names and codes must not be empty.
- Module codes must be unique.
- Revision duration must be a positive integer representing minutes.

## 6. Data source

- JSON files will provide optional sample data.
- `localStorage` will save user changes.
- User created data will be stored in `localStorage`
- No external API or backend needed,
- Empty lists and errors will display appropiate messages.
- No loading state is needed, data is available locally.
- Sample data can be loaded manually from the Settings page.
- Users can also reset all application data after confirmation.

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

 ## 8. Accessibility plan

 ## 9. Testing plan

## 10. Task breakdown

- Application setup and Material UI theme.
- Application pages and routing.
- Responsive layout and navigation.
- Bundled JSON data.
- Custom localStorage Hook.
- Shared state using Context API.
- Module creation and display.
- Assignment creation and display.
- Revision session creation and display.
- Complete CRUD functionality.
- Filtering, sorting and deadline management.
- Dashboard statistics.
- Settings and sample data management.
- Testing and final documentation. 

 ## 11. Changes during development

 The initial approach was to display predefined sample data automatically. Now the sample data will be optional from the settings.

 I also decided to allow users to create, edit and delete their own academic modules instead of using predefined ones.

During the implementation of revision sessions, an issue was
identified with form submission. The issue was documented on
GitHub and will be addressed in a later development stage.
Update: The issue is no longer reproducible after subsequent updates to the application. Revision session creation, display and localStorage persistence have been tested successfully. The exact cause is unknown.

Now, I want to display my progress in the dashboard, since now I can edit or delete assignments and modules

 ## 12. Completion evidence

 ## Dashboard

 ![Dashboard](screenshots/Dashboard/01-Dashboard.png)
 ![Dashboard](screenshots/Dashboard/02-Dashboard.png)
 ![Dashboard](screenshots/Dashboard/03-Dashboard.png)
 ![Dashboard](screenshots/Dashboard/Dashboard-Mobile.png)

 ## Modules

 ![Modules](screenshots/Modules/01-Modules.png)
 ![Modules](screenshots/Modules/02-Modules.png)
 ![Modules](screenshots/Modules/03-Modules.png)
 ![Modules](screenshots/Modules/Modules-Mobile.png)

 ## Assignment

 ![Assignments](screenshots/Assignment/01-Assignments.png)
 ![Assignments](screenshots/Assignment/02-Assignments.png)
 ![Assignments](screenshots/Assignment/Assignments-Mobile.png)
 ![Assignments](screenshots/Assignment/Filter-Assignment.png)
 ![Assignments](screenshots/Assignment/Mobile-Assignment-Add.png)

 ## Settings

 ![Settings](screenshots/Settings/01-Settings.png)
 ![Settings](screenshots/Settings/02-Settings.png)
 ![Settings](screenshots/Settings/03-Settings.png)
 ![Settings](screenshots/Settings/04-Settings.png)
 ![Settings](screenshots/Settings/05-Settings.png)
 ![Settings](screenshots/Settings/Mobile-Settings.png)

 ## Mobile Menu
 ![Mobile](screenshots/Mobile-Pages.png)










