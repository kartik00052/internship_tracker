import { CalendarDays, Menu, Plus } from 'lucide-react';

function Header({ onAddInternship, onOpenSidebar }) {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="header">
      <div className="header-left">
        <button
          type="button"
          className="icon-button menu-button"
          onClick={onOpenSidebar}
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1>Internship Tracker</h1>
          <p>Manage and monitor your internship applications.</p>
        </div>
      </div>

      <div className="header-right">
        <span className="today-chip">
          <CalendarDays size={15} />
          {today}
        </span>
        <button type="button" className="btn btn-primary" onClick={onAddInternship}>
          <Plus size={16} />
          Add Internship
        </button>
      </div>
    </header>
  );
}

export default Header;
