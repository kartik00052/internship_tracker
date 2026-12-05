function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function relativeDate(dayOffset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + dayOffset);
  return toISODate(date);
}

export const SAMPLE_INTERNSHIPS = [
  {
    id: 'sample-nimbus-labs',
    company: 'Nimbus Labs',
    role: 'Frontend Developer Intern',
    location: 'Bengaluru',
    workMode: 'Hybrid',
    applicationLink: 'https://example.com/careers/nimbus',
    appliedDate: relativeDate(-4),
    deadline: relativeDate(2),
    status: 'Applied',
    notes: 'Sample record - applied through the company careers page.',
    isSample: true,
  },
  {
    id: 'sample-quantum-analytics',
    company: 'Quantum Analytics',
    role: 'Data Analyst Intern',
    location: 'Remote',
    workMode: 'Remote',
    applicationLink: 'https://example.com/careers/quantum',
    appliedDate: relativeDate(-9),
    deadline: relativeDate(-3),
    status: 'Interview',
    notes: 'Sample record - first round scheduled for next week.',
    isSample: true,
  },
  {
    id: 'sample-aether-systems',
    company: 'Aether Systems',
    role: 'Backend Developer Intern',
    location: 'Pune',
    workMode: 'Onsite',
    applicationLink: 'https://example.com/careers/aether',
    appliedDate: relativeDate(-18),
    deadline: relativeDate(15),
    status: 'Offered',
    notes: 'Sample record - offer received, reviewing the details.',
    isSample: true,
  },
];
