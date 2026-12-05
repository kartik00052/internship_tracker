export const STORAGE_KEY = 'internship-tracker-data';

export function loadInternships() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === null) {
      return null;
    }

    const parsed = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return null;
    }

    return parsed.filter((item) => item && typeof item === 'object');
  } catch (error) {
    return null;
  }
}

export function saveInternships(internships) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(internships));
  } catch (error) {
    // Storage can be unavailable (private mode or full quota). Keep the app usable.
  }
}
