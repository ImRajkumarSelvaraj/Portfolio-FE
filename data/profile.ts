export const CAREER_DATES = {
  careerStart: "2022-11",
  fullTimeStart: "2023-08",
  timeZone: "Asia/Kolkata",
} as const;

export const EMPLOYMENT = {
  employer: "Zuci Systems",
  designation: "Senior Software Developer",
  specialization: "Java Backend Engineer",
  internshipPeriod: "Nov 2022 – Jul 2023",
  fullTimePeriod: "Aug 2023 – Dec 2026",
} as const;

export const CERTIFICATION = {
  name: "Oracle Certified Associate, Java SE 8 Programmer",
  issuer: "Oracle",
  issued: "May 2024",
  verifyUrl:
    "https://catalog-education.oracle.com/ords/certview/sharebadge?id=F2575E59D70A15370D8ACEBDFA22A7003F310A14F7ADDF73C8FBE874E054993B" as
      | string
      | null,
} as const;

export const AWARD = {
  name: "Cynosure Sky Walker Award",
  issued: "Q4 2025",
} as const;

function parseYearMonth(value: string): [number, number] {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value.trim());
  if (!match) {
    throw new Error(`Invalid YYYY-MM career date: ${value}`);
  }
  return [Number(match[1]), Number(match[2])];
}

function yearMonthInTimeZone(
  now: Date,
  timeZone: string = CAREER_DATES.timeZone,
): [number, number] {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
  }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  return [year, month];
}

export function currentYearMonthKey(
  now = new Date(),
  timeZone: string = CAREER_DATES.timeZone,
): string {
  const [year, month] = yearMonthInTimeZone(now, timeZone);
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function careerMonths(
  start: string,
  now = new Date(),
  timeZone: string = CAREER_DATES.timeZone,
): number {
  const [startYear, startMonth] = parseYearMonth(start);
  const [nowYear, nowMonth] = yearMonthInTimeZone(now, timeZone);
  return Math.max(0, (nowYear - startYear) * 12 + nowMonth - startMonth);
}

export function careerDuration(start: string, now = new Date()): string {
  const months = careerMonths(start, now);
  const y = Math.floor(months / 12);
  const m = months % 12;
  return (
    [
      y ? `${y} year${y === 1 ? "" : "s"}` : "",
      m ? `${m} month${m === 1 ? "" : "s"}` : "",
    ]
      .filter(Boolean)
      .join(", ") || "0 months"
  );
}

export function careerYearsBadge(start: string, now = new Date()): string {
  return `${Math.floor(careerMonths(start, now) / 12)}+`;
}

export const profile = {
  name: "Rajkumar Selvaraj",
  designation: EMPLOYMENT.designation,
  specialization: EMPLOYMENT.specialization,
  employer: EMPLOYMENT.employer,
  email: "rajvdm992@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajkumar-selvaraj-6bb124256",
  github: "https://github.com/ImRajkumarSelvaraj",
  sponsorship: "I require employer-sponsored work authorization for relocation.",
  availability:
    "I would be happy to discuss my availability and joining timeline directly.",
  location: "Chennai, India",
};

export const experienceHighlights: string[] = [
  "Developed and customized backend services in Java, Spring Boot, and Apache Fineract for loan and bond management workflows.",
  "Implemented financial calculations, repayment schedule recalculation, accruals, accounting entries, and scheduled ledger synchronization.",
  "Optimized SQL queries, stored procedures, indexing, and database views across PostgreSQL, MySQL, and Microsoft SQL Server.",
  "Modified existing Jenkins pipeline scripts, supported application deployments across GCP environments, and coordinated with DevOps teams.",
  "Diagnosed production defects via log analysis, root cause analysis, and database troubleshooting across banking and ERP systems.",
  "Collaborated directly with international clients and technical leads to clarify business rules, report progress, and resolve issues.",
];

export const skills: Record<string, string[]> = {
  "Backend Development": [
    "Java",
    "Spring Boot",
    "Spring MVC",
    "Python",
    "Flask",
    "REST APIs",
    "Scheduled Jobs",
  ],
  "Architecture & Integration": [
    "Microservices Integration",
    "Third-party API Integration",
    "Enterprise System Integration",
    "Middleware Development",
  ],
  "Financial Systems": [
    "Apache Fineract",
    "Core Banking",
    "LMS",
    "BMS",
    "Bond Lifecycle Management",
    "Interest Calculations",
    "Accruals",
    "Repayment Schedules",
    "Floating Interest Rates",
    "General Ledger Integration",
  ],
  "Database & Persistence": [
    "SQL",
    "PostgreSQL",
    "MySQL",
    "Microsoft SQL Server",
    "JPA",
    "Hibernate",
    "Liquibase",
    "Stored Procedures",
    "Indexing",
    "Query Optimization",
    "Execution Plan Analysis",
  ],
  "Cloud & Deployment": [
    "GCP",
    "Cloud Run",
    "Compute Engine",
    "Cloud SQL",
    "Cloud Logging",
    "Docker",
    "Linux",
    "Nginx",
  ],
  "CI/CD & Tools": [
    "Jenkins",
    "Pipeline Customization",
    "Git",
    "Bitbucket",
    "Gradle",
    "CI/CD",
    "IntelliJ IDEA",
  ],
  "Testing & Troubleshooting": [
    "JUnit",
    "Mockito",
    "Unit Testing",
    "Production Debugging",
    "Root Cause Analysis",
    "Database Troubleshooting",
    "Log Analysis",
  ],
};

// Public recruiter answers remain available while the AI service starts up.
export const recruiterAnswers: Record<string, string> = {
  "Which roles is Rajkumar looking for?":
    "Rajkumar is a Senior Software Developer looking for Java Backend Engineer roles focused on Spring Boot, REST APIs, financial systems, and enterprise applications.",
  "Where is Rajkumar open to relocating?":
    "Rajkumar is open to permanent international relocation, particularly to Germany, other European countries, Canada, and Australia, while remaining open to other countries. He requires employer-sponsored work authorization for relocation.",
  "Does he need visa sponsorship?":
    "Yes. Rajkumar requires employer-sponsored work authorization for international relocation.",
  "Can he work remotely from India?":
    "Yes. Rajkumar is based in Chennai, India, and is open to international remote work from India.",
  "When can he join?":
    "He would be happy to discuss his availability and joining timeline directly.",
  "How has he worked with international clients?":
    "Rajkumar worked directly with international clients and technical leads to clarify requirements, investigate production defects, and share progress in daily stand-ups.",
};

const dynamicRecruiterAnswers: Record<string, (now: Date) => string> = {
  "How long ago did his career start?": (now) =>
    `Rajkumar’s career started ${careerDuration(CAREER_DATES.careerStart, now)} ago (internship at Zuci Systems in November 2022), and his full-time career as a Senior Software Developer started ${careerDuration(CAREER_DATES.fullTimeStart, now)} ago (August 2023). These durations measure elapsed time since career start and include any employment gaps.`,
};

export const recruiterQuestions = [
  ...Object.keys(recruiterAnswers),
  ...Object.keys(dynamicRecruiterAnswers),
];

export function getRecruiterAnswer(
  question: string,
  now = new Date(),
): string | undefined {
  if (Object.hasOwn(dynamicRecruiterAnswers, question)) {
    return dynamicRecruiterAnswers[question](now);
  }
  if (Object.hasOwn(recruiterAnswers, question)) {
    return recruiterAnswers[question];
  }
  return undefined;
}
