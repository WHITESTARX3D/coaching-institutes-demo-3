export type Track = "JEE" | "NEET" | "Foundation" | "Mindco";

export type Course = {
  id: string;
  title: string;
  track: Track;
  exam: string;
  blurb: string;
  duration: string;
  seats: string;
  feeYear: number;
  feeEmi: number;
  highlights: string[];
  syllabus: string[];
};

export const TRACKS: { key: "All" | Track; label: string }[] = [
  { key: "All", label: "All Programs" },
  { key: "JEE", label: "Engineering / JEE" },
  { key: "NEET", label: "Medical / NEET" },
  { key: "Foundation", label: "Foundation" },
  { key: "Mindco", label: "Mindco Executive" },
];

export const COURSES: Course[] = [
  {
    id: "jee-elite",
    title: "JEE Advanced · Elite Batch",
    track: "JEE",
    exam: "JEE Main + Advanced 2027",
    blurb:
      "Two-year integrated preparation built around daily problem sheets, rank-graded difficulty tiers and weekly All-India benchmarking.",
    duration: "24 months · Class XI–XII",
    seats: "42 of 60 seats filled",
    feeYear: 168000,
    feeEmi: 14500,
    highlights: [
      "Daily 40-problem sheet, graded same night",
      "Ex-IITian faculty, 11:1 student-to-mentor ratio",
      "Full-length AIIMS-grade mock lab, 42 tests",
    ],
    syllabus: ["Physics · Rotational & Thermo", "Chemical Bonding", "Calculus & Vectors", "JEE Adv pattern drills"],
  },
  {
    id: "jee-crash",
    title: "JEE Main · Sprint 90",
    track: "JEE",
    exam: "JEE Main Session 1 & 2",
    blurb: "A ninety-day compression track for students who know the syllabus but lose marks to speed, selection and silly errors.",
    duration: "90 days · Crash",
    seats: "18 of 30 seats filled",
    feeYear: 74000,
    feeEmi: 6400,
    highlights: ["Speed drills every morning at 6 AM", "Error-log audits with a faculty mentor", "18 full simulations with rank projection"],
    syllabus: ["Formula recall sheets", "Previous-year question maps", "Time-boxed section strategy"],
  },
  {
    id: "neet-genesis",
    title: "NEET · Genesis Medical",
    track: "NEET",
    exam: "NEET UG 2027",
    blurb:
      "Doctor-mentored medical entrance preparation with 3D anatomy dissection tools and NCERT line-by-line mastery sessions.",
    duration: "24 months · Class XI–XII",
    seats: "51 of 72 seats filled",
    feeYear: 154000,
    feeEmi: 13200,
    highlights: ["3D anatomy lab with cadaveric modelling", "AIIMS doctors on call, 6 days a week", "NCERT biology line-by-line drills"],
    syllabus: ["Human Physiology", "Organic Reaction Maps", "Genetics & Evolution", "Physics · Modern Physics"],
  },
  {
    id: "neet-nurture",
    title: "NEET · Nurture Foundation Med",
    track: "NEET",
    exam: "NEET UG (2-year)",
    blurb: "Early-signal medical track for Class XI starters who want biology depth before the syllabus race begins.",
    duration: "18 months",
    seats: "22 of 40 seats filled",
    feeYear: 112000,
    feeEmi: 9600,
    highlights: ["Weekly clinical case studies", "Microscopy & histology workshops", "Doubt clinics until 8 PM"],
    syllabus: ["Cell Biology", "Mechanics", "Inorganic Chemistry"],
  },
  {
    id: "found-810",
    title: "Foundation · Classes 8–10",
    track: "Foundation",
    exam: "Olympiad, NTSE, JSTSE",
    blurb: "Logical reasoning, mental maths and science Olympiad exposure that makes Class 11 feel like a continuation, not a shock.",
    duration: "10 months · Weekend",
    seats: "36 of 50 seats filled",
    feeYear: 58000,
    feeEmi: 4900,
    highlights: ["NTSE MAT + SAT scholarship prep", "Weekly Olympiad problem sets", "Parent progress review each month"],
    syllabus: ["Rational Numbers", "Reasoning & IQ", "Basic Chemistry", "Physics · Motion & Force"],
  },
  {
    id: "found-11",
    title: "Foundation · Class 11 Bridge",
    track: "Foundation",
    exam: "Board + early JEE/NEET",
    blurb: "The bridge course that repairs the gap between rote Class 10 habits and the analytical demands of Class 11.",
    duration: "6 months · Hybrid",
    seats: "14 of 35 seats filled",
    feeYear: 66000,
    feeEmi: 5600,
    highlights: ["Concept-first teaching, zero dictation", "Weekly diagnostic with percentile", "Study-design clinic for 2 years ahead"],
    syllabus: ["Trigonometry", "Stoichiometry", "Vectors basics"],
  },
  {
    id: "mindco-clarity",
    title: "Mindco · Career Clarity Intensive",
    track: "Mindco",
    exam: "Executive coaching",
    blurb: "A six-week diagnostic for professionals at a crossroads — mapping competence, conviction and the next three moves.",
    duration: "6 weeks · Cohort",
    seats: "9 of 20 seats filled",
    feeYear: 145000,
    feeEmi: 12100,
    highlights: ["1:1 strategy sessions with an INSEAD alumnus", "Values & competency audit", "90-day career operating plan"],
    syllabus: ["Self-audit", "Market mapping", "Negotiation labs", "Personal board review"],
  },
  {
    id: "mindco-leadership",
    title: "Mindco · Leadership & Presence",
    track: "Mindco",
    exam: "Executive coaching",
    blurb: "For managers moving into leadership: communication under pressure, delegation, and the psychology of teams.",
    duration: "8 weeks · Evening",
    seats: "6 of 16 seats filled",
    feeYear: 189000,
    feeEmi: 15800,
    highlights: ["Live executive presence labs", "360° feedback with a coach", "Boardroom simulation weekends"],
    syllabus: ["Influence", "Delegation", "Conflict", "Storytelling"],
  },
];

export type Mentor = {
  id: string;
  name: string;
  role: string;
  degrees: string;
  years: number;
  tags: string[];
  note: string;
  featured?: boolean;
  photo?: string;
  initials: string;
};

export const MENTORS: Mentor[] = [
  {
    id: "m1",
    name: "Dr. Ananya Rao",
    role: "Head of Physics · JEE Elite",
    degrees: "Ph.D. IIT Madras · ex-ISRO",
    years: 16,
    tags: ["Rotational Mechanics", "Modern Physics", "JEE Advanced"],
    note: "Taught 11 students to AIR under 500. Writes the institute's daily problem sheet herself.",
    featured: true,
    photo: "images/mentor-a.jpg",
    initials: "AR",
  },
  {
    id: "m2",
    name: "Rohan Mehta",
    role: "Senior Faculty · Chemistry",
    degrees: "M.Sc. IIT Bombay · AIR 42, JEE 2011",
    years: 12,
    tags: ["Organic Maps", "Chemical Bonding", "Sprint 90"],
    note: "Runs the error-log audit that has cut avoidable mistakes by 38% across the Sprint cohort.",
    featured: true,
    photo: "images/mentor-b.jpg",
    initials: "RM",
  },
  {
    id: "m3",
    name: "Dr. Kavya Iyer",
    role: "Medical Wing Director",
    degrees: "M.D. AIIMS Delhi · Anatomy",
    years: 14,
    tags: ["3D Anatomy", "Physiology", "NEET Biology"],
    note: "Built the institute's cadaveric modelling lab and the line-by-line NCERT drill.",
    initials: "KI",
  },
  {
    id: "m4",
    name: "Prof. Daniel Osei",
    role: "Executive Coach · Mindco",
    degrees: "INSEAD MBA · ex-McKinsey",
    years: 21,
    tags: ["Career Clarity", "Leadership", "Negotiation"],
    note: "Has coached 1,400+ mid-career professionals through role transitions and founder pivots.",
    initials: "DO",
  },
  {
    id: "m5",
    name: "Sneha Bhattacharya",
    role: "Mathematics · Foundation",
    degrees: "M.Tech IIT Kharagpur · NTSE Scholar",
    years: 9,
    tags: ["Olympiad", "NTSE", "Reasoning"],
    note: "Turns Class 9 students into comfortable problem-solvers before the syllabus accelerates.",
    initials: "SB",
  },
  {
    id: "m6",
    name: "Dr. Vikram Sethi",
    role: "Biology Faculty",
    degrees: "Ph.D. NCBS · ex-AIIMS faculty",
    years: 18,
    tags: ["Genetics", "Ecology", "NEET"],
    note: "Author of two biology workbooks used by 60,000 aspirants across India.",
    initials: "VS",
  },
  {
    id: "m7",
    name: "Aditya Nair",
    role: "Mentor · Study Design",
    degrees: "B.Tech IIT Delhi · ACCP Coach",
    years: 7,
    tags: ["Habit Systems", "Time Audit", "Burnout Prevention"],
    note: "Runs the weekly time-audit clinic; average student gains 6.5 focused hours per week.",
    initials: "AN",
  },
  {
    id: "m8",
    name: "Meera Krishnan",
    role: "Head of Assessments",
    degrees: "M.A. Psychology, Christ University",
    years: 11,
    tags: ["Test Anxiety", "Diagnostics", "Percentile"],
    note: "Designed the 3-step diagnostic that assigns scholarships and faculty advisors.",
    initials: "MK",
  },
];

export type Ranker = {
  id: string;
  name: string;
  exam: string;
  rank: string;
  rankLabel: string;
  college: string;
  score: { label: string; value: string }[];
  photo: string;
  batch: string;
};

export const RESULTS: Record<string, Ranker[]> = {
  "2024": [
    {
      id: "r24a",
      name: "Aarav Menon",
      exam: "JEE Advanced",
      rank: "AIR 4",
      rankLabel: "All India Rank",
      college: "IIT Bombay · Computer Science",
      photo: "images/ranker-a.jpg",
      batch: "JEE Elite · 2022–24",
      score: [
        { label: "Physics", value: "98 / 100" },
        { label: "Chemistry", value: "94 / 100" },
        { label: "Mathematics", value: "99 / 100" },
        { label: "Marks", value: "311 / 360" },
      ],
    },
    {
      id: "r24b",
      name: "Ishita Kulkarni",
      exam: "NEET UG",
      rank: "AIR 11",
      rankLabel: "All India Rank",
      college: "AIIMS Delhi · MBBS",
      photo: "images/ranker-b.jpg",
      batch: "Genesis Medical · 2022–24",
      score: [
        { label: "Biology", value: "360 / 360" },
        { label: "Chemistry", value: "172 / 180" },
        { label: "Physics", value: "168 / 180" },
        { label: "Total", value: "700 / 720" },
      ],
    },
    {
      id: "r24c",
      name: "Devansh Rao",
      exam: "SAT",
      rank: "1590",
      rankLabel: "SAT Score",
      college: "Georgia Tech · Aerospace",
      photo: "images/ranker-c.jpg",
      batch: "Foundation → Global Track",
      score: [
        { label: "Reading & Writing", value: "790 / 800" },
        { label: "Maths", value: "800 / 800" },
        { label: "Essay", value: "24 / 24" },
        { label: "Percentile", value: "99.7" },
      ],
    },
    {
      id: "r24d",
      name: "Tara Suri",
      exam: "JEE Main",
      rank: "99.98%",
      rankLabel: "Percentile",
      college: "IIT Delhi · Electrical",
      photo: "images/ranker-b.jpg",
      batch: "JEE Elite · 2022–24",
      score: [
        { label: "Session 1", value: "298 / 300" },
        { label: "Session 2", value: "296 / 300" },
        { label: "Rank", value: "AIR 47" },
        { label: "Attempts", value: "2" },
      ],
    },
    {
      id: "r24e",
      name: "Kabir Anand",
      exam: "NEET UG",
      rank: "AIR 58",
      rankLabel: "All India Rank",
      college: "MAMC Delhi · MBBS",
      photo: "images/ranker-a.jpg",
      batch: "Genesis Medical · 2022–24",
      score: [
        { label: "Biology", value: "352 / 360" },
        { label: "Chemistry", value: "169 / 180" },
        { label: "Physics", value: "161 / 180" },
        { label: "Total", value: "682 / 720" },
      ],
    },
    {
      id: "r24f",
      name: "Noor Fatima",
      exam: "NTSE",
      rank: "Stage 2",
      rankLabel: "Scholar",
      college: "Class 10 · National Scholar",
      photo: "images/ranker-c.jpg",
      batch: "Foundation 8–10",
      score: [
        { label: "MAT", value: "49 / 50" },
        { label: "SAT", value: "48 / 50" },
        { label: "State Rank", value: "1" },
        { label: "Interview", value: "38 / 40" },
      ],
    },
  ],
  "2023": [
    {
      id: "r23a",
      name: "Vihaan Kapoor",
      exam: "JEE Advanced",
      rank: "AIR 9",
      rankLabel: "All India Rank",
      college: "IIT Delhi · Computer Science",
      photo: "images/ranker-c.jpg",
      batch: "JEE Elite · 2021–23",
      score: [
        { label: "Physics", value: "96 / 100" },
        { label: "Chemistry", value: "92 / 100" },
        { label: "Mathematics", value: "97 / 100" },
        { label: "Marks", value: "305 / 360" },
      ],
    },
    {
      id: "r23b",
      name: "Saanvi Reddy",
      exam: "NEET UG",
      rank: "AIR 23",
      rankLabel: "All India Rank",
      college: "JIPMER Puducherry · MBBS",
      photo: "images/ranker-b.jpg",
      batch: "Genesis Medical · 2021–23",
      score: [
        { label: "Biology", value: "356 / 360" },
        { label: "Chemistry", value: "170 / 180" },
        { label: "Physics", value: "159 / 180" },
        { label: "Total", value: "685 / 720" },
      ],
    },
    {
      id: "r23c",
      name: "Arjun Pillai",
      exam: "SAT",
      rank: "1560",
      rankLabel: "SAT Score",
      college: "Purdue · Industrial Engineering",
      photo: "images/ranker-a.jpg",
      batch: "Foundation → Global Track",
      score: [
        { label: "Reading & Writing", value: "770 / 800" },
        { label: "Maths", value: "790 / 800" },
        { label: "Essay", value: "23 / 24" },
        { label: "Percentile", value: "99.4" },
      ],
    },
  ],
  "2022": [
    {
      id: "r22a",
      name: "Riya Sharma",
      exam: "JEE Advanced",
      rank: "AIR 2",
      rankLabel: "All India Rank",
      college: "IIT Bombay · Computer Science",
      photo: "images/ranker-b.jpg",
      batch: "JEE Elite · 2020–22",
      score: [
        { label: "Physics", value: "99 / 100" },
        { label: "Chemistry", value: "95 / 100" },
        { label: "Mathematics", value: "98 / 100" },
        { label: "Marks", value: "314 / 360" },
      ],
    },
    {
      id: "r22b",
      name: "Mohit Desai",
      exam: "NEET UG",
      rank: "AIR 6",
      rankLabel: "All India Rank",
      college: "AIIMS Jodhpur · MBBS",
      photo: "images/ranker-a.jpg",
      batch: "Genesis Medical · 2020–22",
      score: [
        { label: "Biology", value: "358 / 360" },
        { label: "Chemistry", value: "171 / 180" },
        { label: "Physics", value: "166 / 180" },
        { label: "Total", value: "695 / 720" },
      ],
    },
    {
      id: "r22c",
      name: "Zoya Ansari",
      exam: "JEE Main",
      rank: "99.94%",
      rankLabel: "Percentile",
      college: "NIT Trichy · CSE",
      photo: "images/ranker-c.jpg",
      batch: "JEE Elite · 2020–22",
      score: [
        { label: "Session 1", value: "291 / 300" },
        { label: "Session 2", value: "289 / 300" },
        { label: "Rank", value: "AIR 132" },
        { label: "Attempts", value: "2" },
      ],
    },
  ],
};

export const TRUST = ["MIT", "IIT Bombay", "Stanford", "AIIMS", "Oxford", "UC Berkeley", "Cambridge", "NUS"];

export const BRANCHES = [
  { city: "New York", code: "NYC", line: "184 Franklin Street, Tribeca", phone: "+1 (212) 555-0148", tz: "EST" },
  { city: "Boston", code: "BOS", line: "92 Newbury Street, Back Bay", phone: "+1 (617) 555-0193", tz: "EST" },
  { city: "San Francisco", code: "SFO", line: "450 Mission Street, SoMa", phone: "+1 (415) 555-0177", tz: "PST" },
  { city: "Singapore", code: "SIN", line: "8 Marina View, Asia Square", phone: "+65 6555 0164", tz: "SGT" },
];

export const HQ = {
  address: "ARCH Institute · 41 Cathedral Road, Bengaluru 560086, India",
  admissions: "+91 80 4555 0110",
  helpline: "+91 98450 22114",
  email: "admissions@archinstitute.edu",
};
