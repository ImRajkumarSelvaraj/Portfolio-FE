import { test, expect } from "@playwright/test";
for (const width of [360, 768, 1440]) {
  test("Navigation and layout at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 880 });
    await page.route("**/api/**", (r) => r.abort());
    await page.goto("./");
    await expect(page.getByText("Java Backend Engineer")).toBeVisible();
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
    await expect(page.getByText("Java Backend Engineer")).toBeVisible();
  });
}
test("Chat and contact handle errors and successes", async ({ page }) => {
  let ok = false;
  await page.route("**/api/**", (r) =>
    ok
      ? r.fulfill({
          json: r.request().url().endsWith("chat")
            ? { reply: "Test answer" }
            : { status: "SUCCESS" },
        })
      : r.abort(),
  );
  await page.goto("./#/ai");
  await page.getByText("What did Rajkumar build in Fineract?").click();
  await expect(page.getByRole("log")).toContainText("couldn’t");
  ok = true;
  await page.getByLabel("Your question").fill("Test");
  await page.getByText("Send", { exact: true }).click();
  await expect(page.getByRole("log")).toContainText("Test answer");
  await page.getByText("Clear chat").click();
  await expect(page.getByRole("log")).toBeEmpty();
  ok = false;
  await page.goto("./#/contact");
  await page.getByLabel("Name", { exact: true }).fill("Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Demo");
  await page.getByText("Send message").click();
  await expect(page.getByRole("status")).toContainText("could not");
  ok = true;
  await page.getByText("Send message").click();
  await expect(page.getByRole("status")).toContainText("Message sent");
});
test("Case studies use local details and the live API response format", async ({
  page,
}) => {
  const calls: string[] = [];
  await page.route("**/api/**", async (r) => {
    const path = new URL(r.request().url()).pathname;
    calls.push(path);
    const data = r.request().postDataJSON();
    if (path === "/api/ai/chat") {
      expect(data).toEqual({ message: "What did Rajkumar build in Fineract?" });
      return r.fulfill({
        json: {
          reply:
            "Rajkumar built core banking customizations and integrated a chatbot using Rasa with Apache Fineract.",
        },
      });
    }
    expect(data).toEqual({
      name: "Test",
      email: "test@example.com",
      message: "Demo",
    });
    return r.fulfill({
      json: {
        message: "Thank you for reaching out. I will get back to you soon.",
        status: "SUCCESS",
      },
    });
  });
  await page.goto("./#/projects");
  await page.getByText("ERP Modernization", { exact: true }).click();
  await expect(
    page.getByText("Added missing database views and columns."),
  ).toBeVisible();
  await page.goto("./#/projects/portfolio-assistant");
  await page.getByText("Try the assistant").click();
  expect(calls).toEqual([]);
  await page.getByText("What did Rajkumar build in Fineract?").click();
  await expect(page.getByRole("log")).toContainText(
    "core banking customizations",
  );
  await page.goto("./#/contact");
  await page.getByLabel("Name", { exact: true }).fill("Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Demo");
  await page.getByText("Send message").click();
  await expect(page.getByRole("status")).toContainText("Message sent");
  expect(calls).toEqual(["/api/ai/chat", "/api/contact"]);
});
test("International preferences and private availability", async ({ page }) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("./");
    await expect(page.locator(".hero")).toContainText(
      "employer visa sponsorship",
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
    ["Does he need visa sponsorship?", "requires employer visa sponsorship"],
    ["Can he work remotely from India?", "Chennai"],
    ["When can he join?", "discuss a start date"],
    ["Which roles is Rajkumar looking for?", "Java backend"],
    ["How has he worked with international clients?", "daily stand-ups"],
  ]) {
    await page.getByText(label, { exact: true }).click();
    await expect(page.getByRole("log")).toContainText(answer);
    await page.getByText("Clear chat").click();
  }
  expect(calls).toEqual([]);
});
