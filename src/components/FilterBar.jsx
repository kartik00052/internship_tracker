import { RotateCcw, Search } from 'lucide-react';
import { STATUS_OPTIONS, WORK_MODES } from '../utils/constants';

function FilterBar({ filters, onChange, onClear, hasFilters }) {
  return (
    <section className="filter-bar" aria-label="Search and filter applications">
      <div className="filter-field">
        <label htmlFor="filter-company">Company</label>
        <div className="input-wrap">
          <Search size={15} />
          <input
            id="filter-company"
            className="input"
            type="text"
            value={filters.company}
            onChange={(event) => onChange('company', event.target.value)}
            placeholder="Search company"
          />
        </div>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-role">Role</label>
        <div className="input-wrap">
          <Search size={15} />
          <input
            id="filter-role"
            className="input"
            type="text"
            value={filters.role}
            onChange={(event) => onChange('role', event.target.value)}
            placeholder="Search role"
          />
        </div>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          className="select"
          value={filters.status}
          onChange={(event) => onChange('status', event.target.value)}
        >
          <option value="All">All statuses</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-work-mode">Work Mode</label>
        <select
          id="filter-work-mode"
          className="select"
          value={filters.workMode}
          onChange={(event) => onChange('workMode', event.target.value)}
        >
          <option value="All">All modes</option>
          {WORK_MODES.map((workMode) => (
            <option key={workMode} value={workMode}>
              {workMode}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-sort">Sort by Applied Date</label>
        <select
          id="filter-sort"
          className="select"
          value={filters.sort}
          onChange={(event) => onChange('sort', event.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="filter-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onClear}
          disabled={!hasFilters}
        >
          <RotateCcw size={14} />
          Clear Filters
        </button>
      </div>
    </section>
  );
}

export default FilterBar;
