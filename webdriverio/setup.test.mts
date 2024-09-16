import { setupUserway, startUserway } from "@userway/a11y-webdriverio";
import { remote } from "webdriverio";

const returnUrlRegexp = /https:\/\/webdriver.io\/docs\/setuptypes/;
export let browser: WebdriverIO.Browser;

// global config, options can be rewritten by configs, provided to startUserway or userwayAnalysis
setupUserway({
  // bgRunner: true,
  screenshots: false,
  printViolationsTable: true,
});

before(async () => {
  browser = await remote({
    capabilities: {
      browserName: "chrome",
      "goog:chromeOptions": {
        args: ["headless", "disable-gpu", "no-sandbox"],
      },
    },
  });

  // sets up background runner
  // don't call it, if you will only use manual calls
  startUserway(browser, {
    screenshots: true,
    ignoreUrls: [returnUrlRegexp],
  });
});
