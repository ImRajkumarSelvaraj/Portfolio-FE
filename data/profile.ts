export function careerDuration(start: string, now = new Date()): string {
  const [year, month] = start.split("-").map(Number);
  const months = Math.max(0, (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month);
  const y = Math.floor(months / 12), m = months % 12;
  return [y ? `${y} year${y === 1 ? "" : "s"}` : "", m ? `${m} month${m === 1 ? "" : "s"}` : ""].filter(Boolean).join(", ") || "0 months";
}

export const profile = {
  name: "Rajkumar Selvaraj",
  email: "contact@rajkumar.dev",
  linkedin: "",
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
