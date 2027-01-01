export const CAREER_DATES = {
  careerStart: "2022-11",
  fullTimeStart: "2023-08",
  timeZone: "Asia/Kolkata",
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
  email: "rajvdm992@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajkumar-selvaraj-6bb124256",
  github: "https://github.com/ImRajkumarSelvaraj",
  sponsorship: "I need employer visa sponsorship for relocation.",
  availability: "I’m happy to discuss a start date directly.",
  location: "Chennai, India",
};
export const skills = {
  Backend: [
    "Java 17",
    "Spring Boot",
    "Spring MVC",
    "Python",
    "Flask",
    "REST APIs",
  ],
  "Financial systems": [
    "Apache Fineract",
    "Bond servicing",
    "Interest accrual",
    "Ledger integration",
  ],
  Data: ["PostgreSQL", "MySQL", "SQL Server", "JPA / Hibernate", "Liquibase"],
  "Testing & delivery": [
    "JUnit",
    "Mockito",
    "Gradle",
    "Jenkins",
    "Docker",
    "Google Cloud Run",
    "Nginx",
  ],
};

// Public recruiter answers remain available while the AI service starts up.
export const recruiterAnswers: Record<string, string> = {
  "Which roles is Rajkumar looking for?":
    "Rajkumar is looking for Java backend engineering roles focused on Spring Boot, REST APIs and enterprise software.",
  "Where is Rajkumar open to relocating?":
    "Rajkumar is open to permanent relocation worldwide, especially to Germany and other European countries, Canada and Australia. He needs employer visa sponsorship for relocation.",
  "Does he need visa sponsorship?":
    "Yes. Rajkumar requires employer visa sponsorship for international relocation.",
  "Can he work remotely from India?":
    "Yes. Rajkumar is based in Chennai, India, and is open to remote Java backend roles with international teams.",
  "When can he join?":
    "Please contact Rajkumar directly to discuss a start date.",
  "How has he worked with international clients?":
    "Rajkumar worked directly with international clients and technical leads to clarify requirements, investigate defects and share progress in daily stand-ups.",
};

const dynamicRecruiterAnswers: Record<string, (now: Date) => string> = {
  "How long ago did his career start?": (now) =>
    `Rajkumar’s career started ${careerDuration(CAREER_DATES.careerStart, now)} ago (internship in November 2022), and his full-time career started ${careerDuration(CAREER_DATES.fullTimeStart, now)} ago (August 2023). These durations measure elapsed time since career start and include any employment gaps.`,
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
