import { levelAnalyze } from "@level-ci/a11y-webdriverio";
import { expect } from "expect";
import { browser } from "./setup.test.mjs";

const localLink = "http://localhost:1342";

describe("test webdriverio", () => {
  after(async () => {
    await browser.closeWindow();
  });

  it("should call levelAnalyze", async () => {
    await browser.url(localLink);

    const text = await browser.$(".headline .home_text").getHTML(false);

    await levelAnalyze(browser);

    expect(text).toEqual("Broadband");
  });
});
