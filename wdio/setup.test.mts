import { setupUserway } from "@userway/a11y-webdriverio";

const returnUrlRegexp = /https:\/\/webdriver.io\/docs\/setuptypes/;

// global config, options can be rewritten by configs, provided to startUserway or userwayAnalysis
setupUserway({
  // bgRunner: true,
  screenshots: true,
  printViolationsTable: true,
  ignoreUrls: [returnUrlRegexp],
});

before(async () => {
  // sets up background runner
  // don't call it, if you will only use manual calls
  // does not work for now, bg runner is in review
  // startUserway(browser, {
  //   screenshots: true,
  //   ignoreUrls: [returnUrlRegexp],
  // });
});
