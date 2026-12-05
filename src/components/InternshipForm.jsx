import { useRef, useState } from 'react';
import { Save, X } from 'lucide-react';
import { STATUS_OPTIONS, WORK_MODES } from '../utils/constants';

function getTodayISO() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getInitialForm(internship) {
  if (internship) {
    return {
      company: internship.company || '',
      role: internship.role || '',
      location: internship.location || '',
      workMode: internship.workMode || 'Remote',
      applicationLink: internship.applicationLink || '',
      appliedDate: internship.appliedDate || '',
      deadline: internship.deadline || '',
      status: internship.status || 'Applied',
      notes: internship.notes || '',
    };
  }

  return {
    company: '',
    role: '',
    location: '',
    workMode: 'Remote',
    applicationLink: '',
    appliedDate: getTodayISO(),
    deadline: '',
    status: 'Applied',
    notes: '',
  };
}

function InternshipForm({ internship, onSave, onCancel }) {
  const [form, setForm] = useState(() => getInitialForm(internship));
  const [error, setError] = useState('');
  const submittedRef = useRef(false);

  const isEditing = Boolean(internship);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const company = form.company.trim();
    const role = form.role.trim();

    if (!company || !role) {
      setError('Company name and job role are required.');
      return;
    }

    if (submittedRef.current) {
      return;
    }

    submittedRef.current = true;

    onSave({
      company,
      role,
      location: form.location.trim(),
      workMode: form.workMode,
      applicationLink: form.applicationLink.trim(),
      appliedDate: form.appliedDate,
      deadline: form.deadline,
      status: form.status,
      notes: form.notes.trim(),
    });
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="internship-form-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="internship-form-title">
              {isEditing ? 'Edit Internship' : 'Add Internship'}
            </h2>
            <p>
              {isEditing
                ? 'Update the details for this application.'
                : 'Record a new internship application.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onCancel}
            aria-label="Close form"
          >
            <X size={18} />
          </button>
        </div>

        <form className="internship-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="company">
                Company Name <span className="required">*</span>
              </label>
              <input
                id="company"
                name="company"
                className="input"
                type="text"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. Nimbus Labs"
                required
                autoFocus
              />
            </div>

            <div className="form-field">
              <label htmlFor="role">
                Job Role <span className="required">*</span>
              </label>
              <input
                id="role"
                name="role"
                className="input"
                type="text"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer Intern"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                className="input"
                type="text"
                value={form.location}
                onChange={handleChange}
                placeholder="City or Remote"
              />
            </div>

            <div className="form-field">
              <label htmlFor="workMode">Work Mode</label>
              <select
                id="workMode"
                name="workMode"
                className="select"
                value={form.workMode}
                onChange={handleChange}
              >
                {WORK_MODES.map((workMode) => (
                  <option key={workMode} value={workMode}>
                    {workMode}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field span-2">
              <label htmlFor="applicationLink">Application Link</label>
              <input
                id="applicationLink"
                name="applicationLink"
                className="input"
                type="text"
                value={form.applicationLink}
                onChange={handleChange}
                placeholder="https://example.com/careers"
              />
            </div>

            <div className="form-field">
              <label htmlFor="appliedDate">Applied Date</label>
              <input
                id="appliedDate"
                name="appliedDate"
                className="input"
                type="date"
                value={form.appliedDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="deadline">Deadline</label>
              <input
                id="deadline"
                name="deadline"
                className="input"
                type="date"
                value={form.deadline}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                className="select"
                value={form.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field span-2">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                name="notes"
                className="textarea"
                value={form.notes}
                onChange={handleChange}
                placeholder="Anything worth remembering about this application"
                maxLength={500}
              />
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              Save Internship
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InternshipForm;
