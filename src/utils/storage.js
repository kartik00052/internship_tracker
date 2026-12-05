import { STATUS_OPTIONS, WORK_MODES } from './constants';

export const STORAGE_KEY = 'internship-tracker-data';

export function createInternshipId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `internship-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function cleanDate(value) {
  const text = cleanText(value);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);

  if (!match) {
    return '';
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return '';
  }

  return text;
}

function normaliseInternship(raw, usedIds) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const company = cleanText(raw.company);
  const role = cleanText(raw.role);

  if (!company && !role) {
    return null;
  }

  let id = cleanText(raw.id);

  if (!id || usedIds.has(id)) {
    do {
      id = createInternshipId();
    } while (usedIds.has(id));
  }

  usedIds.add(id);

  const workMode = cleanText(raw.workMode);
  const status = cleanText(raw.status);

  return {
    id,
    company: company || 'Untitled company',
    role: role || 'Untitled role',
    location: cleanText(raw.location),
    workMode: WORK_MODES.includes(workMode) ? workMode : 'Remote',
    applicationLink: cleanText(raw.applicationLink),
    appliedDate: cleanDate(raw.appliedDate),
    deadline: cleanDate(raw.deadline),
    status: STATUS_OPTIONS.includes(status) ? status : 'Applied',
    notes: cleanText(raw.notes),
    isSample: raw.isSample === true,
  };
}

export function loadInternships() {
  let stored;

  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null;
  }

  if (stored === null) {
    return null;
  }

  try {
    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    const usedIds = new Set();

    return parsed
      .map((item) => normaliseInternship(item, usedIds))
      .filter(Boolean);
  } catch (error) {
    return [];
  }
}

export function saveInternships(internships) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(internships));
  } catch (error) {
    // Storage can be unavailable (private mode or full quota). Keep the app usable.
  }
}
