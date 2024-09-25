import { setupUserway } from "@userway/a11y-webdriverio";
import { remote } from "webdriverio";

const returnUrlRegexp = /https:\/\/webdriver.io\/docs\/setuptypes/;
export let browser: WebdriverIO.Browser;

// global config, options can be rewritten by configs, provided to startUserway or userwayAnalysis
setupUserway({
  // bgRunner: true,
  printViolationsTable: true,
  screenshots: true,
  ignoreUrls: [returnUrlRegexp],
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
  // does not work for now, bg runner is in review
  // startUserway(browser, {
  //   screenshots: true,
  //   ignoreUrls: [returnUrlRegexp],
  // });
});
