import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { SAMPLE_INTERNSHIPS } from './data/sampleInternships';
import { loadInternships, saveInternships } from './utils/storage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import FilterBar from './components/FilterBar';
import InternshipTable from './components/InternshipTable';
import InternshipForm from './components/InternshipForm';
import './App.css';

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `internship-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function App() {
  const [internships, setInternships] = useState(() => {
    const stored = loadInternships();
    return stored === null ? SAMPLE_INTERNSHIPS : stored;
  });
  const [activeView, setActiveView] = useState('dashboard');
  const [filters, setFilters] = useState({
    company: '',
    role: '',
    status: 'All',
    workMode: 'All',
    sort: 'newest',
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);
  const [toast, setToast] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    saveInternships(internships);
  }, [internships]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = isFormOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isFormOpen]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        setIsFormOpen(false);
        setEditingInternship(null);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const stats = useMemo(() => {
    let applied = 0;
    let interviews = 0;
    let offers = 0;

    for (const internship of internships) {
      if (internship.status === 'Applied') {
        applied += 1;
      } else if (internship.status === 'Interview') {
        interviews += 1;
      } else if (internship.status === 'Offered') {
        offers += 1;
      }
    }

    return {
      total: internships.length,
      applied,
      interviews,
      offers,
    };
  }, [internships]);

  const counts = useMemo(() => {
    const nextCounts = {
      all: internships.length,
      Applied: 0,
      Interview: 0,
      Offered: 0,
      Rejected: 0,
    };

    for (const internship of internships) {
      if (Object.prototype.hasOwnProperty.call(nextCounts, internship.status)) {
        nextCounts[internship.status] += 1;
      }
    }

    return nextCounts;
  }, [internships]);

  const visibleInternships = useMemo(() => {
    const companyQuery = filters.company.trim().toLowerCase();
    const roleQuery = filters.role.trim().toLowerCase();

    const filtered = internships.filter((internship) => {
      if (activeView !== 'dashboard' && activeView !== 'all' && internship.status !== activeView) {
        return false;
      }

      if (filters.status !== 'All' && internship.status !== filters.status) {
        return false;
      }

      if (filters.workMode !== 'All' && internship.workMode !== filters.workMode) {
        return false;
      }

      if (companyQuery && !internship.company.toLowerCase().includes(companyQuery)) {
        return false;
      }

      if (roleQuery && !internship.role.toLowerCase().includes(roleQuery)) {
        return false;
      }

      return true;
    });

    filtered.sort((first, second) => {
      const firstDate = first.appliedDate || '';
      const secondDate = second.appliedDate || '';

      if (!firstDate && !secondDate) {
        return 0;
      }

      if (!firstDate) {
        return 1;
      }

      if (!secondDate) {
        return -1;
      }

      return filters.sort === 'oldest'
        ? firstDate.localeCompare(secondDate)
        : secondDate.localeCompare(firstDate);
    });

    return filtered;
  }, [internships, activeView, filters]);

  const sampleCount = internships.filter((internship) => internship.isSample).length;

  const hasFilters =
    activeView !== 'dashboard' ||
    Boolean(filters.company.trim()) ||
    Boolean(filters.role.trim()) ||
    filters.status !== 'All' ||
    filters.workMode !== 'All';

  function closeForm() {
    setIsFormOpen(false);
    setEditingInternship(null);
  }

  function openAddForm() {
    setEditingInternship(null);
    setIsFormOpen(true);
    setSidebarOpen(false);
  }

  function openEditForm(internship) {
    setEditingInternship(internship);
    setIsFormOpen(true);
  }

  function handleSaveInternship(data) {
    if (editingInternship) {
      setInternships((previous) =>
        previous.map((internship) =>
          internship.id === editingInternship.id
            ? { ...internship, ...data, isSample: false }
            : internship
        )
      );
      setToast('Internship updated');
    } else {
      setInternships((previous) => [
        { id: createId(), ...data, isSample: false },
        ...previous,
      ]);
      setToast('Internship added');
    }

    closeForm();
  }

  function handleDeleteInternship(id) {
    const internship = internships.find((item) => item.id === id);

    if (!internship) {
      return;
    }

    if (!window.confirm(`Delete the application for ${internship.company}?`)) {
      return;
    }

    setInternships((previous) => previous.filter((item) => item.id !== id));
    setToast('Internship deleted');
  }

  function handleStatusChange(id, status) {
    setInternships((previous) =>
      previous.map((internship) =>
        internship.id === id ? { ...internship, status } : internship
      )
    );
  }

  function handleRemoveSamples() {
    if (!window.confirm('Remove all sample records? Your own records will not be affected.')) {
      return;
    }

    setInternships((previous) => previous.filter((internship) => !internship.isSample));
    setToast('Sample records removed');
  }

  function handleFilterChange(name, value) {
    setFilters((previous) => ({ ...previous, [name]: value }));
  }

  function clearFilters() {
    setFilters((previous) => ({
      ...previous,
      company: '',
      role: '',
      status: 'All',
      workMode: 'All',
    }));
    setActiveView('dashboard');
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        counts={counts}
        isOpen={sidebarOpen}
        onNavigate={setActiveView}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <Header
          onAddInternship={openAddForm}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        {internships.length > 0 && (
          <>
            <StatsCards stats={stats} />

            <FilterBar
              filters={filters}
              onChange={handleFilterChange}
              onClear={clearFilters}
              hasFilters={hasFilters}
            />

            {sampleCount > 0 && (
              <div className="sample-banner">
                <div className="sample-banner-left">
                  <Info size={16} />
                  <span>
                    {sampleCount} sample {sampleCount === 1 ? 'record is' : 'records are'} included
                    so you can preview the tracker.
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={handleRemoveSamples}
                >
                  Remove sample data
                </button>
              </div>
            )}
          </>
        )}

        <InternshipTable
          internships={visibleInternships}
          totalCount={internships.length}
          hasFilters={hasFilters}
          onAddInternship={openAddForm}
          onEdit={openEditForm}
          onDelete={handleDeleteInternship}
          onStatusChange={handleStatusChange}
          onClearFilters={clearFilters}
        />
      </main>

      {isFormOpen && (
        <InternshipForm
          key={editingInternship ? editingInternship.id : 'new-internship'}
          internship={editingInternship}
          onSave={handleSaveInternship}
          onCancel={closeForm}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
