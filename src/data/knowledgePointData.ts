export type CourseTrackId = 'foundation' | 'boards' | 'neet' | 'jee';

export interface CourseItem {
  id: string;
  track: CourseTrackId;
  code: string;
  title: string;
  classesLabel: string;
  subjects: string;
  focus: string;
  scheduleSummary: string;
  feePlaceholder: string;
  featured?: boolean;
}

export interface WhyPoint {
  number: string;
  title: string;
  description: string;
  note: string;
}

export interface BatchRow {
  id: string;
  track: CourseTrackId;
  batchName: string;
  days: string;
  timeSlot: string;
  focus: string;
  statusPlaceholder: string;
}

export interface ResultPlaceholder {
  id: string;
  studentLabel: string;
  exam: string;
  scorePlaceholder: string;
  yearLabel: string;
  note: string;
}

export const CENTRE_CONTACT = {
  name: 'Knowledge Point',
  locality: 'Line Bazar, Purnea',
  stateLine: 'Bihar, India',
  phoneDisplay: '+91 99317 86350',
  phoneTel: 'tel:+919931786350',
  whatsappDigits: '919931786350',
  addressPlaceholder: '[Building / Floor / Landmark — Demo placeholder], Line Bazar, Purnea, Bihar',
  officeHoursPlaceholder: 'Mon–Sat · 7:00 AM – 7:30 PM (Demo placeholder)',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Line+Bazar%2C+Purnea%2C+Bihar%2C+India',
};

export const HERO_MEDIA = {
  primary: '/src/assets/images/jee_math_session_1798338162203.jpg',
  primaryAlt:
    'Mentor guiding two students through calculus and physics concepts on a whiteboard in a bright blue and white classroom',
  secondary: '/src/assets/images/science_neet_prep_1798338160374.jpg',
  secondaryAlt:
    'Organized science and medical exam preparation desk with white notebooks, anatomy reference book, and blue pens',
};

export const TRACK_FILTERS: {id: 'all' | CourseTrackId; label: string}[] = [
  {id: 'all', label: 'All Courses'},
  {id: 'foundation', label: 'Classes 8–10'},
  {id: 'boards', label: 'Classes 11–12'},
  {id: 'neet', label: 'NEET'},
  {id: 'jee', label: 'JEE'},
];

export const COURSES: CourseItem[] = [
  {
    id: 'foundation-8-10',
    track: 'foundation',
    code: '01',
    title: 'Foundation Programme',
    classesLabel: 'Classes 8, 9 & 10',
    subjects: 'Mathematics, Science, English',
    focus:
      'Strong school-board fundamentals, structured chapter notes, and early problem-solving habits aligned with CBSE & Bihar Board patterns.',
    scheduleSummary: '5 days/week · 90 min sessions (Demo placeholder)',
    feePlaceholder: 'Fee shared on enquiry (Demo placeholder)',
    featured: true,
  },
  {
    id: 'boards-11-12',
    track: 'boards',
    code: '02',
    title: 'Senior Secondary Boards',
    classesLabel: 'Classes 11 & 12 (PCM / PCB)',
    subjects: 'Physics, Chemistry, Mathematics / Biology',
    focus:
      'Concept-first classroom teaching, NCERT line-by-line coverage, and regular written tests designed to build exam confidence.',
    scheduleSummary: '6 days/week · 2 hr sessions (Demo placeholder)',
    feePlaceholder: 'Fee shared on enquiry (Demo placeholder)',
  },
  {
    id: 'neet-prep',
    track: 'neet',
    code: '03',
    title: 'NEET Medical Preparation',
    classesLabel: 'Class 11, 12 & Repeaters',
    subjects: 'Biology, Physics, Chemistry',
    focus:
      'Dedicated NCERT Biology mastery, numerical speed drills in Physics and Physical Chemistry, and timed OMR-style mock tests.',
    scheduleSummary: 'Morning & evening slots (Demo placeholder)',
    feePlaceholder: 'Scholarship test info TBC (Demo placeholder)',
    featured: true,
  },
  {
    id: 'jee-prep',
    track: 'jee',
    code: '04',
    title: 'JEE Main & Advanced Track',
    classesLabel: 'Class 11, 12 & Droppers',
    subjects: 'Physics, Chemistry, Mathematics',
    focus:
      'Analytical problem sets, topic-wise PYQ practice, and error-log reviews to strengthen speed and accuracy for engineering entrances.',
    scheduleSummary: 'Morning & afternoon slots (Demo placeholder)',
    feePlaceholder: 'Scholarship test info TBC (Demo placeholder)',
  },
];

export const WHY_CHOOSE_POINTS: WhyPoint[] = [
  {
    number: '01',
    title: 'Focused Batch Sizes',
    description:
      'Classroom strength is capped so students can ask questions freely and teachers can track notebook progress every week.',
    note: 'Max [25–30] students/batch — Demo placeholder',
  },
  {
    number: '02',
    title: 'Weekly Test & Review Cycle',
    description:
      'Short chapter-wise assessments keep preparation steady across board exams and competitive test formats without last-minute cramming.',
    note: 'Every Sunday / bi-weekly — Demo placeholder',
  },
  {
    number: '03',
    title: 'Dedicated Doubt-Clearing Desk',
    description:
      'Extra problem-solving hours before and after main classes help students resolve missed topics from school or homework sheets.',
    note: 'Schedule shared at admission — Demo placeholder',
  },
  {
    number: '04',
    title: 'Direct Parent Updates',
    description:
      'Simple attendance and test-score updates shared over phone or WhatsApp so families stay informed throughout the academic session.',
    note: 'Monthly progress note — Demo placeholder',
  },
];

export const BATCH_TIMINGS: BatchRow[] = [
  {
    id: 'b-found-m',
    track: 'foundation',
    batchName: 'Foundation Morning',
    days: 'Mon – Fri',
    timeSlot: '06:30 – 08:00 AM',
    focus: 'Classes 9 & 10 · Maths & Science',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-found-e',
    track: 'foundation',
    batchName: 'Foundation Evening',
    days: 'Mon – Fri',
    timeSlot: '04:00 – 05:30 PM',
    focus: 'Classes 8, 9 & 10 · All Core Subjects',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-board-11',
    track: 'boards',
    batchName: 'Class 11 Boards',
    days: 'Mon – Sat',
    timeSlot: '08:15 – 10:15 AM',
    focus: 'PCM / PCB · NCERT Foundation',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-board-12',
    track: 'boards',
    batchName: 'Class 12 Boards',
    days: 'Mon – Sat',
    timeSlot: '10:30 AM – 12:30 PM',
    focus: 'PCM / PCB · Board Revision & Tests',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-neet-m',
    track: 'neet',
    batchName: 'NEET Target Batch',
    days: 'Mon – Sat',
    timeSlot: '07:00 – 10:00 AM',
    focus: 'Biology, Physics & Chemistry',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-neet-e',
    track: 'neet',
    batchName: 'NEET Integrated Evening',
    days: 'Mon – Sat',
    timeSlot: '04:30 – 07:00 PM',
    focus: 'Class 11 & 12 Medical Track',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-jee-m',
    track: 'jee',
    batchName: 'JEE Main + Advanced',
    days: 'Mon – Sat',
    timeSlot: '07:00 – 10:00 AM',
    focus: 'Physics, Chemistry & Maths',
    statusPlaceholder: 'Demo slot',
  },
  {
    id: 'b-jee-a',
    track: 'jee',
    batchName: 'JEE Afternoon Practice',
    days: 'Tue, Thu, Sat',
    timeSlot: '02:00 – 04:00 PM',
    focus: 'Problem Solving & Mock Drills',
    statusPlaceholder: 'Demo slot',
  },
];

export const RESULT_PLACEHOLDERS: ResultPlaceholder[] = [
  {
    id: 'res-1',
    studentLabel: 'Student Name Placeholder A',
    exam: 'NEET (UG)',
    scorePlaceholder: 'Score TBC / 720',
    yearLabel: 'Session 2025–26',
    note: 'Demo placeholder — replace with verified result',
  },
  {
    id: 'res-2',
    studentLabel: 'Student Name Placeholder B',
    exam: 'JEE Main',
    scorePlaceholder: 'Percentile TBC',
    yearLabel: 'Session 2025–26',
    note: 'Demo placeholder — replace with verified result',
  },
  {
    id: 'res-3',
    studentLabel: 'Student Name Placeholder C',
    exam: 'Class 12 Boards',
    scorePlaceholder: 'Percentage TBC',
    yearLabel: 'Session 2025–26',
    note: 'Demo placeholder — replace with verified result',
  },
  {
    id: 'res-4',
    studentLabel: 'Student Name Placeholder D',
    exam: 'Class 10 Boards',
    scorePlaceholder: 'Percentage TBC',
    yearLabel: 'Session 2025–26',
    note: 'Demo placeholder — replace with verified result',
  },
];

export const PREFERRED_TIME_OPTIONS = [
  'Morning (6:30 – 10:30 AM)',
  'Late Morning / Afternoon (10:30 AM – 4:00 PM)',
  'Evening (4:00 – 7:30 PM)',
  'Flexible / Any available batch',
];

export const ENQUIRY_COURSE_OPTIONS = [
  'Classes 8–10 Foundation',
  'Classes 11–12 Boards (PCM)',
  'Classes 11–12 Boards (PCB)',
  'NEET Medical Preparation',
  'JEE Main & Advanced',
];
