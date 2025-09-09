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
});
