import { remote } from 'webdriverio'
import {expect} from 'expect';
import { setupUserway, 
  // startUserway, 
  userwayAnalysis } 
from '@userway/a11y-webdriverio';

const localLink = 'http://localhost:1342';
const returnUrl = 'https://webdriver.io/docs/setuptypes';

// const returnUrlRegexp = /https:\/\/webdriver.io\/docs\/setuptypes/;

// global config, options can be rewritten by configs, provided to startUserway or userwayAnalysis
setupUserway({
  // bgRunner: true,
  screenshots: false,
  printViolationsTable: true,
});


describe('test', () => {
  let browser: WebdriverIO.Browser;

  before(async () => {
    browser = await remote({
      capabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: ['headless', 'disable-gpu', 'no-sandbox']
        },
      },
    });

    // sets up background runner
    // don't call it, if you will only use manual calls
    // startUserway(browser, {
    //   screenshots: true,
    //   ignoreUrls: [returnUrlRegexp],
    // });
  })

  after(async() => {
    await browser.deleteSession()
  })

  it('should return if url is in return urls', async () => {
    // here background analysis is called, will create no reports as returnUrl is passed
    await browser.url(returnUrl, {});

    // manual call of userwayAnalysis, will create no reports as returnUrl was passed
    await userwayAnalysis(browser, {});

    const element = await browser.$('#ms-floating-button').isExisting();
    expect(element).toBeTruthy();
  });

  it('should return if url is in return urls', async () => {
    // here background analysis is called and reports are generated
    await browser.url(localLink);

    const text = await browser.$('.headline .home_text').getHTML({includeSelectorTag: false});
    expect(text).toEqual('Broadband');
  });
})
