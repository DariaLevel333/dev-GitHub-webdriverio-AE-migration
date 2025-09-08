import { userwayAnalysis } from "@userway/a11y-webdriverio";
import { expect } from "expect";
import { browser } from "./setup.test.mjs";

const localLink = "http://localhost:1342";

describe("test webdriverio standalone", () => {
  after(async () => {
    await browser.closeWindow();
  });

  it("should call userwayAnalysis", async () => {
    await browser.url(localLink);

    await userwayAnalysis(browser, {});

    const text = await browser
      .$(".headline .home_text")
      .getHTML({ includeSelectorTag: false });

    expect(text).toEqual("Broadband");
  });
});
