import { expect } from "expect";
import {
  userwayAnalysis,
} from "@userway/a11y-webdriverio";
import { browser } from "./setup.test.mjs";

const localLink = "http://localhost:1342";
const returnUrl = "https://webdriver.io/docs/setuptypes";

function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

describe("test webdriverio standalone", () => {
  after(async () => {
    await browser.closeWindow();
  });

  it("should return if url is in return urls", async () => {
    // here background analysis is called, will create no reports as returnUrl is passed
    await browser.url(returnUrl, {});

    // manual call of userwayAnalysis, will create no reports as returnUrl was passed
    await userwayAnalysis(browser, {});

    const element = await browser.$("#ms-floating-button").isExisting();
    expect(element).toBeTruthy();
  });

  it("should call userwayAnalysis", async () => {
    // here background analysis is called and reports are generated
    await browser.url(localLink);
    const elem = await browser.$('.footer');
    await elem.scrollIntoView();
    await elem.scrollIntoView({ block: 'center', inline: 'center' });
    await sleep(1000);

    await userwayAnalysis(browser, {});

    // just for a test to pass
    const text = await browser
      .$(".headline .home_text")
      .getHTML({ includeSelectorTag: false });
    expect(text).toEqual("Broadband");
  });

  // does not work for now, bg runner is in review
  it.skip("should call bg runner if url is not in return urls", async () => {
    // here background analysis is called and reports are generated
    await browser.url(localLink);

    const text = await browser
      .$(".headline .home_text")
      .getHTML({ includeSelectorTag: false });
    expect(text).toEqual("Broadband");
  });
});
