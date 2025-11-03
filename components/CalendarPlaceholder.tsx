/**
 * CalendarPlaceholder Component
 *
 * A placeholder for the future calendar view.
 *
 * Future enhancements:
 * - Integrate a calendar library (e.g., react-big-calendar, @fullcalendar)
 * - Display tasks with due dates
 * - Add drag-and-drop scheduling
 * - AI-powered schedule optimization
 * - Sync with external calendars (Google Calendar, Outlook, etc.)
 */

export default function CalendarPlaceholder() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 h-full min-h-[400px] flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">📅</div>
        <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-100">
          Calendar coming soon
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Task scheduling and calendar view will be added in the next phase.
        </p>
      </div>
    </div>
  );
}
