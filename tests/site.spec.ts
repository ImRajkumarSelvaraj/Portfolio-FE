import { test, expect } from "@playwright/test";
import {
  CAREER_DATES,
  careerDuration,
  careerYearsBadge,
  getRecruiterAnswer,
} from "../data/profile";
for (const width of [360, 768, 1440]) {
  test("Navigation and layout at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 880 });
    await page.route("**/api/**", (r) => r.abort());
    await page.goto("./");
    await expect(
      page.getByRole("heading", { name: "Java Backend Engineer" }),
    ).toBeVisible();
    const pdf = page.waitForEvent("download");
    await page.getByText("Download résumé").click();
    expect((await pdf).suggestedFilename()).toMatch(/Resume.pdf$/);
    await page.getByText("REST API", { exact: true }).first().click();
    for (const hash of [
      "projects",
      "projects/loan-bond-management-system",
      "projects/erp-modernization",
      "projects/portfolio-assistant",
      "skills",
      "about",
      "experience",
      "ai",
      "contact",
    ]) {
      await page.goto("./#/" + hash);
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.locator("main h1")).not.toContainText("not found");
      if (hash === "projects/loan-bond-management-system") {
        await page.getByRole("button", { name: /View system flow/ }).click();
        const diagram = page.getByRole("figure", {
          name: "Loan and bond system flow",
        });
        await expect(diagram).toBeInViewport();
        await expect(diagram.locator(".flow-node")).toHaveCount(4);
        await expect(
          diagram.locator(".flow-sources .flow-transfer"),
        ).toHaveCount(2);
        await expect(diagram.locator(".flow-sources")).toContainText(
          "External Investment Platform",
        );
        await expect(diagram.locator(".flow-output")).toContainText(
          "General Ledger",
        );
        await diagram.getByRole("button", { name: "Bond sale" }).click();
        await expect(diagram.locator(".flow-sources .lit")).toContainText(
          "External Investment Platform",
        );
        await expect(diagram.locator("figcaption")).toContainText(
          "No data flows back",
        );
        await diagram.getByRole("button", { name: "Accounting" }).click();
        await expect(diagram.locator(".flow-output.lit")).toContainText(
          "Scheduled job",
        );
        await diagram.getByRole("button", { name: "Origination" }).click();
        await expect(diagram.locator(".flow-sources .lit")).toContainText(
          "Loan Origination System",
        );
        await diagram.getByRole("button", { name: "Overview" }).click();
        await expect(diagram).toContainText("Apache Fineract");
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    if (width < 950) await page.getByLabel("Toggle navigation").click();
    await page.getByRole("link", { name: "Home", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Java Backend Engineer" }),
    ).toBeVisible();
  });
}
test("Chat and contact handle errors and successes", async ({ page }) => {
  let mode: "abort" | "429" | "ok" = "abort";
  await page.route("**/api/**", (r) => {
    if (mode === "ok") return r.fulfill({ json: { reply: "Test answer" } });
    if (mode === "429")
      return r.fulfill({
        status: 429,
        json: { error: "Too many requests." },
      });
    return r.abort();
  });
  await page.route("https://formspree.io/f/**", (r) =>
    mode === "ok" ? r.fulfill({ json: { ok: true } }) : r.abort(),
  );
  await page.goto("./#/ai");
  await page.getByText("What did Rajkumar build in Fineract?").click();
  await expect(page.getByRole("log")).toContainText("couldn’t");
  mode = "ok";
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByRole("log")).toContainText("Test answer");
  await expect(
    page.getByRole("log").locator(".chat-row.user"),
  ).toHaveCount(1);

  mode = "429";
  await page.getByLabel("Your question").fill("Test");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText(
    "Too many messages right now",
  );
  mode = "ok";
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByRole("log").locator(".chat-row.user")).toHaveCount(2);
  await page.getByText("Clear chat").click();
  await expect(page.getByRole("log")).toBeEmpty();
  mode = "abort";
  await page.goto("./#/contact");
  await page.getByLabel("Name", { exact: true }).fill("Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Demo");
  await page.getByText("Send message").click();
  await expect(page.getByRole("status")).toContainText("could not");
  mode = "ok";
  await page.getByText("Send message").click();
  await expect(page.getByRole("status")).toContainText("Message sent!");
});
test("Case studies use local details and the live API response format", async ({
  page,
}) => {
  const calls: string[] = [];
  await page.route("**/api/**", async (r) => {
    const path = new URL(r.request().url()).pathname;
    calls.push(path);
    const data = r.request().postDataJSON();
    expect(path).toBe("/api/ai/chat");
    expect(data).toEqual({ message: "What did Rajkumar build in Fineract?" });
    return r.fulfill({
      json: {
        reply:
          "Rajkumar built core banking customizations and integrated a chatbot using Rasa with Apache Fineract.\n\n- **Bond module**: Built `loan-bond-management-system` end to end.\n- See [GitHub](https://github.com/ImRajkumarSelvaraj) or [unsafe](javascript:alert(1)).",
        sources: ["Loan & Bond Management System"],
      },
    });
  });
  await page.route("https://formspree.io/f/**", async (r) => {
    calls.push(new URL(r.request().url()).origin + new URL(r.request().url()).pathname);
    expect(r.request().headers()["accept"]).toBe("application/json");
    expect(r.request().postDataJSON()).toEqual({
      name: "Test",
      email: "test@example.com",
      message: "Demo",
    });
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("./#/projects");
  await page.getByText("ERP Modernization", { exact: true }).click();
  await expect(
    page.getByText("Added missing database views and columns, optimized SQL queries"),
  ).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Cloud Build");
  await page.goto("./#/projects/portfolio-assistant");
  await page.getByText("Try the assistant").click();
  expect(calls).toEqual([]);
  await page.getByText("What did Rajkumar build in Fineract?").click();
  const log = page.getByRole("log");
  await expect(log).toContainText("core banking customizations");
  await expect(log).not.toContainText("**Bond module**");
  await expect(log.locator("ul li strong", { hasText: "Bond module" })).toBeVisible();
  await expect(log.locator("code", { hasText: "loan-bond-management-system" })).toBeVisible();
  await expect(log.locator("a", { hasText: "GitHub" })).toHaveAttribute(
    "target",
    "_blank",
  );
  await expect(log.locator("a[href^='javascript:']")).toHaveCount(0);
  await expect(log.getByRole("button", { name: "Copy reply" })).toBeVisible();
  await expect(log).not.toContainText("Sources:");
  await expect(log).not.toContainText("Loan & Bond Management System");
  await page.goto("./#/contact");
  await page.getByLabel("Name", { exact: true }).fill("Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Demo");
  await page.getByText("Send message").click();
  await expect(page.getByRole("status")).toContainText("Message sent!");
  expect(calls).toEqual([
    "/api/ai/chat",
    "https://formspree.io/f/mpprnndz",
  ]);
});
test("International preferences and private availability", async ({ page }) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("./");
    await expect(page.locator(".hero")).toContainText(
      "employer-sponsored work authorization",
    );
    for (const region of ["Canada", "Australia", "India", "Europe"]) {
      await page.getByRole("button", { name: region, exact: true }).click();
      await expect(page.locator(".regions p")).toContainText(region);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    for (const route of ["about", "ai", "contact"]) {
      await page.goto("./#/" + route);
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.locator("main")).not.toContainText(
        /90 days|January 10|available immediately/i,
      );
    }
  }
});
test("Recruiter answers work without the AI service", async ({ page }) => {
  const calls: string[] = [];
  await page.route("**/api/**", (r) => {
    calls.push(r.request().url());
    return r.abort();
  });
  await page.goto("./#/ai");
  for (const [label, answer] of [
    ["Where is Rajkumar open to relocating?", "Germany"],
    ["Does he need visa sponsorship?", "employer-sponsored work authorization"],
    ["Can he work remotely from India?", "Chennai"],
    ["When can he join?", "discuss his availability and joining timeline directly"],
    ["Which roles is Rajkumar looking for?", "Java Backend Engineer"],
    ["How has he worked with international clients?", "daily stand-ups"],
  ]) {
    await page.getByText(label, { exact: true }).click();
    await expect(page.getByRole("log")).toContainText(answer);
    await page.getByText("Clear chat").click();
  }
  expect(calls).toEqual([]);
});

test("Career duration calculations handle anniversaries, rollover, gaps, and IST boundary", () => {
  const jan2027 = new Date("2027-01-01T06:00:00Z");
  expect(careerDuration(CAREER_DATES.careerStart, jan2027)).toBe(
    "4 years, 2 months",
  );
  expect(careerDuration(CAREER_DATES.fullTimeStart, jan2027)).toBe(
    "3 years, 5 months",
  );
  expect(careerYearsBadge(CAREER_DATES.careerStart, jan2027)).toBe("4+");

  // Exact anniversaries
  expect(careerDuration("2022-11", new Date("2023-11-01T00:00:00Z"))).toBe(
    "1 year",
  );
  expect(careerDuration("2022-11", new Date("2024-11-15T00:00:00Z"))).toBe(
    "2 years",
  );
  expect(careerDuration("2022-11", new Date("2027-11-01T00:00:00Z"))).toBe(
    "5 years",
  );
  expect(careerYearsBadge("2022-11", new Date("2027-11-01T00:00:00Z"))).toBe(
    "5+",
  );

  // Month/year rollover in Asia/Kolkata (IST = UTC+05:30)
  expect(careerDuration("2022-11", new Date("2026-12-31T18:29:00Z"))).toBe(
    "4 years, 1 month",
  );
  expect(careerDuration("2022-11", new Date("2026-12-31T18:30:00Z"))).toBe(
    "4 years, 2 months",
  );

  // Singular/plural
  expect(careerDuration("2026-12", jan2027)).toBe("1 month");
  expect(careerDuration("2026-11", jan2027)).toBe("2 months");
  expect(careerDuration("2026-01", jan2027)).toBe("1 year");
  expect(careerDuration("2025-12", jan2027)).toBe("1 year, 1 month");
  expect(careerDuration("2025-11", jan2027)).toBe("1 year, 2 months");
  expect(careerDuration("2024-12", jan2027)).toBe("2 years, 1 month");

  // Zero and future dates clamp to 0 months / 0+
  expect(careerDuration("2027-01", jan2027)).toBe("0 months");
  expect(careerDuration("2027-02", jan2027)).toBe("0 months");
  expect(careerYearsBadge("2027-02", jan2027)).toBe("0+");

  // Gap semantics: continues increasing past Dec 2026 employment end
  expect(
    careerDuration(CAREER_DATES.careerStart, new Date("2028-02-10T00:00:00Z")),
  ).toBe("5 years, 3 months");
  expect(
    careerDuration(
      CAREER_DATES.fullTimeStart,
      new Date("2028-02-10T00:00:00Z"),
    ),
  ).toBe("4 years, 6 months");

  // Invalid date format
  expect(() => careerDuration("2022-13", jan2027)).toThrow();

  // Dynamic recruiter answer computed at call time
  expect(getRecruiterAnswer("How long ago did his career start?", jan2027)).toContain(
    "4 years, 2 months",
  );
  expect(
    getRecruiterAnswer(
      "How long ago did his career start?",
      new Date("2027-11-01T00:00:00Z"),
    ),
  ).toContain("5 years");
});

test("UI renders dynamic career durations, confirmed dates, and local recruiter answer", async ({
  page,
}) => {
  const calls: string[] = [];
  await page.route("**/api/**", (r) => {
    calls.push(r.request().url());
    return r.abort();
  });
  await page.clock.setFixedTime(new Date("2027-01-01T06:00:00Z"));
  await page.goto("./");
  await expect(page).toHaveTitle("Rajkumar Selvaraj | Java Backend Engineer");
  await expect(page.locator(".hero")).toContainText(
    "Senior Software Developer · Zuci Systems",
  );
  await expect(page.locator(".hero")).toContainText(
    "I have experience in Java and Spring Boot backend engineering",
  );
  await expect(page.locator(".hero")).toContainText("Apache Fineract customization");
  await expect(page.locator(".hero .meta")).toContainText(
    "4 years, 2 months since career start",
  );
  await expect(page.locator(".highlights")).toContainText("4+");
  await expect(page.locator(".highlights")).toContainText(
    "Years since career start",
  );

  await page.goto("./#/about");
  await expect(page).toHaveTitle("About | Rajkumar Selvaraj");
  await expect(page.locator("main")).toContainText("4 years, 2 months ago");
  await expect(page.locator("main")).toContainText("3 years, 5 months ago");
  await expect(page.locator("main")).toContainText("personal projects");
  await expect(page.locator("main")).not.toContainText("camera angle");
  await expect(page.locator(".cert-card").first()).toContainText(
    "Oracle Certified Associate, Java SE 8 Programmer",
  );
  await expect(page.locator(".cert-card").first()).toContainText(
    "Issuer: Oracle · Issued: May 2024",
  );
  await expect(
    page.locator(".cert-card").first().getByRole("link", {
      name: "Verify credential ↗",
    }),
  ).toHaveAttribute(
    "href",
    "https://catalog-education.oracle.com/ords/certview/sharebadge?id=F2575E59D70A15370D8ACEBDFA22A7003F310A14F7ADDF73C8FBE874E054993B",
  );
  await expect(
    page.locator(".cert-card").first().getByRole("link", {
      name: "Verify credential ↗",
    }),
  ).toHaveAttribute("target", "_blank");

  await page.goto("./#/experience");
  await expect(page).toHaveTitle("Experience | Rajkumar Selvaraj");
  await expect(page.locator("main")).toContainText("Zuci Systems");
  await expect(page.locator("main")).toContainText(
    "Internship · Nov 2022 – Jul 2023",
  );
  await expect(page.locator("main")).toContainText(
    "Senior Software Developer · Aug 2023 – Dec 2026",
  );
  await expect(page.locator("main")).toContainText("Jenkins pipeline scripts");
  await expect(page.locator("main small")).toHaveCount(5);
  await expect(page.locator("main")).toContainText("Aug 2023 – Apr 2026");

  await page.goto("./#/projects");
  await expect(page).toHaveTitle("Projects | Rajkumar Selvaraj");
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("main .card h2")).toHaveCount(3);

  await page.goto("./#/skills");
  await expect(page).toHaveTitle("Skills | Rajkumar Selvaraj");
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("main .entry h2")).toHaveCount(7);
  await expect(page.locator("main")).not.toContainText(
    /Java 17|Spring Security|JWT|OAuth|OpenFeign|Maven|Cloud Build|Kafka|Kubernetes/i,
  );

  await page.goto("./#/projects/portfolio-assistant");
  await expect(page).toHaveTitle("Portfolio AI Assistant | Rajkumar Selvaraj");
  await expect(page.getByRole("link", { name: "GitHub ↗" })).toHaveAttribute(
    "target",
    "_blank",
  );

  await page.goto("./#/contact");
  await expect(page.locator("main")).toContainText("rajvdm992@gmail.com");
  await expect(page.locator("main")).not.toContainText("contact@rajkumar.dev");
  await expect(
    page.locator(
      "main a[href='https://www.linkedin.com/in/rajkumar-selvaraj-6bb124256']",
    ),
  ).toHaveAttribute("target", "_blank");
  await expect(
    page.locator(
      "footer a[href='https://www.linkedin.com/in/rajkumar-selvaraj-6bb124256']",
    ),
  ).toHaveAttribute("target", "_blank");
  await expect(
    page.locator("footer a[href='mailto:rajvdm992@gmail.com']"),
  ).toHaveCount(1);

  await page.goto("./#/ai");
  await page
    .getByRole("button", { name: "How long ago did his career start?" })
    .click();
  await expect(page.getByRole("log")).toContainText("4 years, 2 months");
  await expect(page.getByRole("log")).toContainText("3 years, 5 months");
  await expect(page.getByRole("log")).toContainText("employment gaps");
  expect(calls).toEqual([]);

  // Verify rollover renders updated anniversary values
  await page.clock.setFixedTime(new Date("2027-11-01T00:00:00Z"));
  await page.goto("./");
  await expect(page.locator(".hero .meta")).toContainText(
    "5 years since career start",
  );
  await expect(page.locator(".highlights")).toContainText("5+");
});

test("Floating bot widget shows home popup, docks on scroll, dismisses, and hides Gemini branding", async ({
  page,
}) => {
  await page.route("**/api/**", (r) => r.abort());
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./");

    const widget = page.locator(".chat-widget");
    const popup = page.locator(".chat-widget-popup");
    const botLink = page.getByRole("link", { name: "Ask AI about Rajkumar" });

    await expect(botLink).toBeVisible();
    await expect(widget).not.toHaveClass(/\bdocked\b/);
    if (width <= 580) {
      await expect(popup).toBeHidden();
    } else {
      await expect(popup).toBeVisible();
      await expect(popup).toContainText("Want to get to know my boss?");
      const popupBox = await popup.boundingBox();
      expect(popupBox?.x ?? -1).toBeGreaterThanOrEqual(0);
      if (width === 1440) {
        expect(popupBox?.height ?? 999).toBeLessThan(48);
      }
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);

    await page.evaluate(() => window.scrollTo(0, 500));
    await expect(widget).toHaveClass(/\bdocked\b/);
    await expect(popup).toBeHidden();
    await expect(botLink).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(widget).not.toHaveClass(/\bdocked\b/);
    if (width <= 580) {
      await expect(popup).toBeHidden();
    } else {
      await expect(popup).toBeVisible();
    }
  }

  // Non-home routes show the bot launcher without the home popup
  await page.goto("./#/projects");
  await expect(
    page.getByRole("link", { name: "Ask AI about Rajkumar" }),
  ).toBeVisible();
  await expect(page.locator(".chat-widget-popup")).toHaveCount(0);

  // Dismissing the popup keeps it closed in the current session
  await page.goto("./");
  await page.getByRole("button", { name: "Dismiss chat prompt" }).click();
  await expect(page.locator(".chat-widget-popup")).toHaveCount(0);

  // Clicking the bot icon navigates to /#/ai and no user-facing Gemini text appears
  await page.getByRole("link", { name: "Ask AI about Rajkumar" }).click();
  await expect(page).toHaveURL(/#\/ai$/);
  await expect(page.locator("main")).not.toContainText(/gemini/i);
  await expect(page.locator(".chat-widget")).toHaveCount(0);
});

test("Chat sends last 6 turns including instant answers, persists in tab, and resets on clear", async ({
  page,
}) => {
  const payloads: Array<{
    message: string;
    history?: Array<{ role: string; text: string }>;
  }> = [];
  let failNext = false;

  await page.route("**/api/ai/chat", async (r) => {
    const body = r.request().postDataJSON();
    payloads.push(body);
    if (failNext) {
      failNext = false;
      return r.abort();
    }
    return r.fulfill({ json: { reply: `AI reply to: ${body.message}` } });
  });

  await page.goto("./#/ai");
  // Instant Q&A should be included in follow-up history
  await page
    .getByRole("button", { name: "Where is Rajkumar open to relocating?" })
    .click();
  await expect(page.getByRole("log")).toContainText("Germany");
  expect(payloads).toEqual([]);

  await page.getByLabel("Your question").fill("Which of those is best?");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText(
    "AI reply to: Which of those is best?",
  );
  expect(payloads[0]).toMatchObject({
    message: "Which of those is best?",
    history: [
      { role: "user", text: "Where is Rajkumar open to relocating?" },
      { role: "model", text: expect.stringContaining("Germany") },
    ],
  });

  // Persist across route navigation and tab reload
  await page.goto("./#/projects");
  await page.goto("./#/ai");
  await expect(page.getByRole("log")).toContainText(
    "AI reply to: Which of those is best?",
  );
  await page.reload();
  await expect(page.getByRole("log")).toContainText(
    "AI reply to: Which of those is best?",
  );

  // Add more exchanges so history exceeds 6 messages and check cap
  await page.getByLabel("Your question").fill("Q3");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText("AI reply to: Q3");

  await page.getByLabel("Your question").fill("Q4");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText("AI reply to: Q4");

  // Trigger a failed request and confirm it is omitted from the next turn's history
  failNext = true;
  await page.getByLabel("Your question").fill("Failed question");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText("couldn’t");

  await page.getByLabel("Your question").fill("Q5");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText("AI reply to: Q5");

  const lastPayload = payloads[payloads.length - 1];
  expect(lastPayload.message).toBe("Q5");
  expect(lastPayload.history).toHaveLength(6);
  expect(lastPayload.history).toEqual([
    { role: "user", text: "Which of those is best?" },
    { role: "model", text: "AI reply to: Which of those is best?" },
    { role: "user", text: "Q3" },
    { role: "model", text: "AI reply to: Q3" },
    { role: "user", text: "Q4" },
    { role: "model", text: "AI reply to: Q4" },
  ]);

  // Clear chat removes saved history
  await page.getByText("Clear chat").click();
  await page.reload();
  await expect(page.getByRole("log")).toBeEmpty();
  await page.getByLabel("Your question").fill("Fresh start");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText("AI reply to: Fresh start");
  expect(payloads[payloads.length - 1]).toEqual({ message: "Fresh start" });
});
