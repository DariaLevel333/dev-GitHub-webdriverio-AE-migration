import { levelAnalyze } from "@level-ci/a11y-webdriverio-dev";
import { expect } from "expect";
import { browser } from "./setup.test.mjs";

const localLink = "http://localhost:1342";

describe("test webdriverio standalone", () => {
  after(async () => {
    await browser.closeWindow();
  });

  afterEach(async () => {
    await levelAnalyze(browser);
  });

  it("should call levelAnalyze", async () => {
    await browser.url(localLink);

    const text = await browser.$(".headline .home_text").getHTML(false);

    expect(text).toEqual("Broadband");
  });

  it("should login to Level CI", async () => {
    await browser.url("https://dev.uw.ci.levelaccess.io/login");

    await browser
      .$('form input[type="email"]')
      .setValue("dmytro.fedkiv@userway.org");
    await browser
      .$('form input[type="password"]')
      .setValue("NBH5tqx_mtc8xef2xfr");
    await browser.$('form button[type="submit"]').click();

    await browser.pause(5_000);

    expect(await browser.getUrl()).toContain("dmytro-fedkiv");
  });

  it("should navigate to the Level CI dashboard", async () => {
    await browser.url(
      "http://www.reallylong.link/rll/Yvhr/3jKBr7GO0R97Zb824tpTGIKZZ9HPuiOxxeMJyw9bjbH__mDxoXyK/boJh69Cy0RcjxbZjMqogopYLLthEKecZ1/TMlolGrc_8MAkas7_DTCCgDICgX8YIbU2eCwtw2hPL4CP/6JnNKG5itQD92C5etG_461qpxajBnWOVj4BMtSdPpSI9cEcgjGQhUGZy8RXb5zn3JY0PPKsUSrqJeIuAs6IHZk5ah7ZJez_KZooLDCnupJttfPtCk9e1ucpCfYLWizZR0lXGn7h0FZtjRHBDI__7mYQWk/xbVqhMQSUeIQoC8WRT4T_XRJp5vBx89iO6YT0EO6qnCAV5THfdDjYNJwA6pFd2E62jyG9zfKaNr7JFEKyDQqxEvMw40VQNPsJ7xdt8KOnQkk3JMzjtcdc7nLtMmJkERGq3o6U4gRCPCbt861rc32tjCRjZhoiND7m5TkQYQJMyLvj2wbVgQGY0gdXNelbRQbXMkcdDi/iJbLEoPKaGYz3MV463k/0ZEgegVQR0ICejUyzDBWo3N9xD/iEAQTLYoIKsy4U4Hn6z6/xW5USyZ6_19FbRlMlsTgbvnl2HHJsOKkmP3nnR0/Iko12rKgeICi3_HynC6QZ_BEZAZ0ygFeaej61pU2DjZSHEc8XlYRyzXOG6K79CUHQAsEjFZX2fnpNZvBEuvOdHsQlnzjGZXIodUBvdtqEBdy2MPR/rGezCteRIKgdpgiPw4ygZij_3iCH21qk/qO54CZFb7dSxplwQtmxRO6xTUP33C1PVsd0N4JsV/ANlCIC2ybESR3VeLOZ9nca10LkqO/yLp99qPkD4nK5V9K78uQ1TcitJeHX4LZau7sv52IANHNxXwljwNxBIMu6UcL3qDPQRj341WuevtwuIeOmA2kjvd_ZQYhQNoC8aDi/V/OY8JHq4PDUAmxWC_xuWHK76UdPt55Ab3UF4uou4vPBshEm8qSJM6twQlQp5d_iFb73u_i8Gvmm7h4u3GXfZvskqyMvTGi2BiOVS1CeZ6Z6WJYppt9WRD2Su0cMAHKCdoEETGjSRVvPSA36SfQZDIew9Ny3eth/7ZPz6/D/nKpRuibsgrjaYBCx87FzZB7sKY4E0sXR/CuMeO47mFPETEGkooPbNGzrSQlEcvYFB66XIfp7iOw1z7UC/cywg9QfWyMIEnQXGEkdd5Fq1Eja1tRvVqc45ghGXgtvn3Cva6ZQFrsnr/XW/aNOiLcdK4U5hIbnwpHX2d2tlihbbhqiYMcy/EJj1O7aumB6zMFe1JTtDKIJAOPixPxPJyjwsqDDRWZ4B7ZwupOFZqVh0H5yi/TkVXnyFgCqtCCu0uTgiKqmxWGFDaYfiQ9DBiJ6ItnvWwhKu75XJC2hyKFVyF0lwntY5YLdhc8zsZoai/r2sT5dtlLa8cyMXWoqsa6gwWqNw9QYkVnCOwsES54HOphyto/52bjhzz9rsPBiUDw9mxn_WYW5BdRvTxd/OSU_/p5btAQ44cz3JHDya4S22vipu7PbJbym2WFUI9dobuoVvPCSXaRgqaDJHqZkayidnxZ5JbEXCYFdFUKGcPY89NrvypoKnSYZzjrpFTImG1kZdKu8hJQQiWCH3nZrfJGkwQp247McsDLmpcasxUKY7F7Xcjmf/ehQoTPAVOZEvxQwZQlQv0EOWLYHwD6elE3y8H/ByKwW5wLtrGKr3pIuV_BmQI3XGLHh8mQ9SuYaF92cxduw7zT4iE8_SQZRHcgLUdYXBEa2NFGAnLC7zqfasD7zxxpELDgnVWPzs65bMcDsDE88GS6SmuJkLFDjEnHvm2SQKlV6XHotkRvpPhZP/HMg5yDMQ_Bn9j859C5BA6JHROwsHtevPEq_S2wFPhpNHqt2/q4lOPyA7i1Ggez1fKzE5ZsK0WnNTgLhR5EVl/Y2bSRNyVNylp7O5mF3YI43UtZIKg609OPwVCm5P0rvPPitiVKvEw"
    );

    expect(await browser.getUrl()).toContain("/connections");
  });
});
