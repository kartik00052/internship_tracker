import {
  Award,
  Briefcase,
  CalendarClock,
  LayoutDashboard,
  Send,
  X,
  XCircle,
} from 'lucide-react';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, countKey: null },
  { key: 'all', label: 'All Applications', icon: Briefcase, countKey: 'all' },
  { key: 'Applied', label: 'Applied', icon: Send, countKey: 'Applied' },
  { key: 'Interview', label: 'Interview', icon: CalendarClock, countKey: 'Interview' },
  { key: 'Offered', label: 'Offers', icon: Award, countKey: 'Offered' },
  { key: 'Rejected', label: 'Rejected', icon: XCircle, countKey: 'Rejected' },
];

function Sidebar({ activeView, counts, isOpen, onNavigate, onClose }) {
  return (
    <aside className={`sidebar${isOpen ? ' open' : ''}`}>
      <div className="brand">
        <div className="brand-icon">
          <Briefcase size={18} />
        </div>
        <div className="brand-text">
          <span className="brand-title">Internship Tracker</span>
          <span className="brand-subtitle">Personal dashboard</span>
        </div>
        <button
          type="button"
          className="icon-button sidebar-close"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="nav" aria-label="Application filters">
        <span className="nav-label">Menu</span>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const count = item.countKey ? counts[item.countKey] : null;

          return (
            <button
              key={item.key}
              type="button"
              className={`nav-item${activeView === item.key ? ' active' : ''}`}
              onClick={() => {
                onNavigate(item.key);
                onClose();
              }}
            >
              <Icon size={16} />
              <span>{item.label}</span>
              {count !== null && <span className="nav-count">{count}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">Your data is saved locally in this browser.</div>
    </aside>
  );
}

export default Sidebar;
