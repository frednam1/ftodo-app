/**
 * Navbar Component
 *
 * Simple top navigation bar with the FocusFlow branding.
 *
 * Future enhancements:
 * - Add user authentication status
 * - Settings/preferences menu
 * - AI feature toggle
 */

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">FocusFlow</h1>

          {/* Future: Add user menu, settings icon, etc. */}
          <div className="flex gap-4">
            <span className="text-sm text-blue-100">v0.4.0</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
