import { expect } from "expect";
import {
  userwayAnalysis,
} from "@userway/a11y-webdriverio";
import { browser } from "./setup.test.mjs";

const localLink = "http://localhost:1342";
const returnUrl = "https://webdriver.io/docs/setuptypes";

describe("test webdriverio standalone", () => {
  after(async () => {
    await browser.deleteSession();
  });

  it("should return if url is in return urls", async () => {
    // here background analysis is called, will create no reports as returnUrl is passed
    await browser.url(returnUrl, {});

    // manual call of userwayAnalysis, will create no reports as returnUrl was passed
    await userwayAnalysis(browser, {});

    const element = await browser.$("#ms-floating-button").isExisting();
    expect(element).toBeTruthy();
  });

  it("should return if url is in return urls", async () => {
    // here background analysis is called and reports are generated
    await browser.url(localLink);

    const text = await browser
      .$(".headline .home_text")
      .getHTML({ includeSelectorTag: false });
    expect(text).toEqual("Broadband");
  });
});
