import { levelAnalyze } from "@level-ci/a11y-webdriverio-dev";
import { expect } from "expect";
import { browser } from "./setup.test.mjs";

const localLink = "http://localhost:1342";

describe("test webdriverio standalone", () => {
  after(async () => {
    await browser.closeWindow();
  });

  it("should call levelAnalyze", async () => {
    await browser.url(localLink);

    await levelAnalyze(browser);

    const text = await browser.$(".headline .home_text").getHTML(false);

    expect(text).toEqual("Broadband");
  });

  it("should login to Level CI", async () => {
    await browser.url("https://dev.uw.ci.levelaccess.io/login");

    await browser
      .$('form input[type="email"]')
      .setValue("dmytro.fedkiv@userway.org");
    await browser
      .$('form input[type="password"]')
      .setValue("NBH5tqx_mtc8xef2xfr");
    await browser.$('form button[type="submit"]').click();

    await browser.pause(5_000);

    await levelAnalyze(browser);

    expect(await browser.getUrl()).toContain("dmytro-fedkiv");
  });

  it("should navigate to the Level CI dashboard", async () => {
    await browser.url("https://scan.dev.userway.dev/login");

    await browser.pause(5_000);

    await browser.refresh();

    await browser.pause(5_000);

    await browser.$("#username").setValue("dmytro.fedkiv@userway.org");
    await browser.$("#password").setValue("NBH5tqx_mtc8xef2xfr");
    await browser.$('form button[type="submit"]').click();

    await browser.pause(5_000);

    await browser.url("https://scan.dev.userway.dev/team");

    await levelAnalyze(browser);

    expect(await browser.getUrl()).toContain("scans");
  }).timeout(100_000);
});
