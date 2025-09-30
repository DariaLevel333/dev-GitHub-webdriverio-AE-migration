import type { Config } from "@level-ci/cli";

export default {
  organization: "performance-testing",
  project: "a11y-webdriverio-sample",
  token: process.env.LEVEL_CI_TOKEN,
  reportPaths: ["./level-ci-reports"],
  server: "https://dev.uw.ci.levelaccess.io/",
} satisfies Config;
