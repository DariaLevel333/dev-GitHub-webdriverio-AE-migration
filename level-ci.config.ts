import type { Config } from "@level-ci/cli";

export default {
 organization: "level-access-8811146998087821-userway-org-elfjp",
 project: "a11y-webdriverio-sample",
 token: process.env.LEVEL_CI_TOKEN,
 server: "https://api.qa.userway.dev",
 reportPaths: ['./level-ci-reports']
} satisfies Config;