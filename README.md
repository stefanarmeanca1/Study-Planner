# Study Planner

## Purpose

StudyPlanner was developed so that, us, the students can efficientisize our work through a simple and intuitive UI and data that is not lost when the page is closed.

## Main features

- Dashboard with academic statistics and assignment progress.
- Create, view, edit and delete academic modules.
- Create, view, edit and delete assignments.
- Create, view, edit and delete revision sessions.
- Mark assignments and revision sessions as completed.
- Filter assignments by module, priority, status and deadline.
- Sort assignments by title, deadline and priority.
- Identify overdue assignments and upcoming deadlines.
- Persistent data storage using localStorage.
- Light and dark mode with persistent user preference.
- Load sample data and reset application data.
- Responsive layout for desktop and mobile devices.
- Custom 404 page for invalid routes.

## Technologies used

- React
- JavaScript
- Vite
- Material UI
- React Router
- Context API
- Custom React Hooks
- localStorage
- ESLint

## Application routes

| Route | Description |
| --- | --- |
| `/` | Dashboard |
| `/modules` | Academic modules and revision sessions |
| `/assignments` | Assignment management |
| `/settings` | Application settings |
| `*` | Custom 404 page |

## Setup instructions

### Prerequisites

- Node.js (Node.js can be downloaded from https://nodejs.org/.)
- npm     (included with Node.js)

To verify that the required tools are installed,
run the following commands in a terminal:

```bash
node --version
```

```bash
npm --version
```

### Installation

1. Clone the repository.
2. Open the project folder in a terminal.
3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run lint` | Checks the code using ESLint |
| `npm run preview` | Previews the production build |

## Data source

The application uses locally bundled JSON files containing
predefined sample data:

- `src/data/modules.json`
- `src/data/assignments.json`
- `src/data/revisionSessions.json`

The application starts with empty academic data.

## Documentation

The project plan, development decisions and completion
evidence are available in [docs/plan.md](docs/plan.md).