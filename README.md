# FocusFlow

An AI-ready To-Do List + Calendar web application built with Next.js 14, TypeScript, and Tailwind CSS.

## Current Features (v0.4.0)

- **Task Management**: Add, view, delete, and complete tasks with checkboxes
- **Priority Levels**: Set task priority (High, Medium, Low) with color-coded visual indicators
  - High: Red
  - Medium: Yellow
  - Low: Green
- **Weekly Calendar View**: Modern weekly calendar with beautiful design
  - View tasks organized by day of the week
  - Navigate between weeks (Prev/Next/This Week)
  - Color-coded task cards with priority indicators
  - Highlights today's date
- **Drag & Drop Scheduling**: Drag tasks between days to reschedule them
  - Smooth drag-and-drop interaction
  - Visual feedback during dragging
  - Automatic date assignment
- **Persistent Storage**: Tasks, priorities, and due dates saved in localStorage
- **Task Completion**: Mark tasks complete directly from calendar or todo list
- **Visual Indicators**: Color-coded borders and backgrounds for priorities
- **Clean UI**: Modern, responsive design with gradient backgrounds and dark mode support
- **Mobile-Friendly**: Responsive layout optimized for all screen sizes

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React hooks with localStorage persistence

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
vibecode/
├── app/
│   ├── globals.css        # Global styles and Tailwind directives
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page with main layout
├── components/
│   ├── Navbar.tsx         # Top navigation bar
│   ├── TodoList.tsx       # Task management component
│   ├── WeeklyCalendar.tsx # Drag-and-drop weekly calendar view
│   ├── Calendar.tsx       # (Deprecated - replaced by WeeklyCalendar.tsx)
│   └── CalendarPlaceholder.tsx  # (Deprecated)
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Future Enhancements

### Phase 3: Task Scheduling
- Link tasks to calendar dates
- Add due date picker to tasks
- Show tasks on calendar days
- Click calendar dates to add scheduled tasks
- Task reminders and notifications

### Phase 4: Backend & Multi-device Sync
- Connect to Supabase or Firebase for backend storage
- Implement user authentication
- Real-time sync across devices
- Share tasks and calendars with others

### Phase 5: AI Features
- AI-powered task suggestions and prioritization
- Natural language task input (e.g., "Call John tomorrow at 3pm")
- Smart schedule optimization
- Automatic task categorization

### Phase 6: Advanced Features
- Multi-user collaboration
- Real-time sync across devices
- Integration with external calendars (Google Calendar, Outlook)
- Analytics and productivity insights

## License

ISC
