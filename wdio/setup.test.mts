import { setupUserway, startUserway } from "@userway/a11y-webdriverio";
import {browser} from '@wdio/globals';

const returnUrlRegexp = /https:\/\/webdriver.io\/docs\/setuptypes/;

// global config, options can be rewritten by configs, provided to startUserway or userwayAnalysis
setupUserway({
  // bgRunner: true,
  screenshots: false,
  printViolationsTable: true,
});

before(async () => {
  // sets up background runner
  // don't call it, if you will only use manual calls
  startUserway(browser, {
    screenshots: true,
    ignoreUrls: [returnUrlRegexp],
  });
});
