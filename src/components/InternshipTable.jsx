import {
  AlertCircle,
  Clock,
  ExternalLink,
  Inbox,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { STATUS_OPTIONS } from '../utils/constants';

const CLOSED_STATUSES = new Set(['Offered', 'Rejected', 'Withdrawn']);

function parseDateOnly(value) {
  if (!value) {
    return null;
  }

  const parts = value.split('-').map(Number);

  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
    return null;
  }

  const [year, month, day] = parts;
  return new Date(year, month - 1, day);
}

function formatDate(value) {
  const date = parseDateOnly(value);

  if (!date) {
    return '—';
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getDeadlineInfo(deadline, status) {
  const dueDate = parseDateOnly(deadline);

  if (!dueDate || CLOSED_STATUSES.has(status)) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.round((dueDate.getTime() - today.getTime()) / 86400000);

  if (diffDays < 0) {
    return {
      kind: 'overdue',
      label: `Overdue by ${Math.abs(diffDays)}d`,
    };
  }

  if (diffDays === 0) {
    return { kind: 'soon', label: 'Due today' };
  }

  if (diffDays <= 3) {
    return { kind: 'soon', label: `${diffDays}d left` };
  }

  return null;
}

function normaliseLink(link) {
  if (!link) {
    return '';
  }

  return /^https?:\/\//i.test(link) ? link : `https://${link}`;
}

function EmptyState({ onAddInternship, filtered, onClearFilters }) {
  if (filtered) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <Inbox size={20} />
        </div>
        <h3>No internships match your filters.</h3>
        <p>Try adjusting your search or clearing the filters to see all applications.</p>
        <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
          Clear Filters
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Inbox size={20} />
      </div>
      <h3>No internships added yet.</h3>
      <p>Add your first internship application to start tracking your progress.</p>
      <button type="button" className="btn btn-primary" onClick={onAddInternship}>
        <Plus size={16} />
        Add Internship
      </button>
    </div>
  );
}

function InternshipTable({
  internships,
  totalCount,
  hasFilters,
  onAddInternship,
  onEdit,
  onDelete,
  onStatusChange,
  onClearFilters,
}) {
  if (totalCount === 0) {
    return (
      <div className="panel">
        <EmptyState onAddInternship={onAddInternship} filtered={false} />
      </div>
    );
  }

  return (
    <div className="panel table-panel">
      <div className="table-toolbar">
        <h2>Applications</h2>
        <span className="record-count">
          Showing {internships.length} of {totalCount}
        </span>
      </div>

      {internships.length === 0 ? (
        <EmptyState
          onAddInternship={onAddInternship}
          filtered={hasFilters}
          onClearFilters={onClearFilters}
        />
      ) : (
        <div className="table-scroll">
          <table className="internship-table" aria-label="Internship applications">
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Role</th>
                <th scope="col">Location</th>
                <th scope="col">Work Mode</th>
                <th scope="col">Applied Date</th>
                <th scope="col">Deadline</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {internships.map((internship) => {
                const deadlineInfo = getDeadlineInfo(internship.deadline, internship.status);
                const link = normaliseLink(internship.applicationLink);

                return (
                  <tr key={internship.id}>
                    <td>
                      <div className="company-cell">
                        <span className="company-name">{internship.company}</span>
                        {internship.isSample && <span className="sample-badge">Sample</span>}
                      </div>
                    </td>
                    <td>
                      <div className="role-text">{internship.role}</div>
                      {link && (
                        <a
                          className="link-text"
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View posting
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </td>
                    <td>{internship.location || '—'}</td>
                    <td>
                      {internship.workMode ? (
                        <span className="mode-tag">{internship.workMode}</span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td>{formatDate(internship.appliedDate)}</td>
                    <td className={`deadline-cell ${deadlineInfo?.kind || ''}`}>
                      <span className="deadline-date">{formatDate(internship.deadline)}</span>
                      {deadlineInfo && (
                        <span className={`deadline-flag ${deadlineInfo.kind}`}>
                          {deadlineInfo.kind === 'overdue' ? (
                            <AlertCircle size={11} />
                          ) : (
                            <Clock size={11} />
                          )}
                          {deadlineInfo.label}
                        </span>
                      )}
                    </td>
                    <td>
                      <select
                        className={`status-select status-${internship.status.toLowerCase()}`}
                        value={internship.status}
                        onChange={(event) => onStatusChange(internship.id, event.target.value)}
                        aria-label={`Update status for ${internship.company}`}
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => onEdit(internship)}
                          title="Edit internship"
                          aria-label={`Edit ${internship.company} application`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-button danger"
                          onClick={() => onDelete(internship.id)}
                          title="Delete internship"
                          aria-label={`Delete ${internship.company} application`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default InternshipTable;
