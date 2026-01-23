import { expect, browser, $ } from '@wdio/globals';
import { levelAnalyze } from '@level-ci/a11y-webdriverio';

describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await browser.url(`https://the-internet.herokuapp.com/login`)

        await $('#username').setValue('tomsmith')
        await $('#password').setValue('SuperSecretPassword!')
        await $('button[type="submit"]').click()

        await expect($('#flash')).toBeExisting()
        await levelAnalyze(browser, {})
    })
})

