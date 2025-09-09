import type { Config } from "@userway/cicd-cli";

export default {
  organization: "dmytro-fedkiv-10-levelaccess-com-ctwdj",
  project: "a11y-webdriverio-sample",
  token: process.env.LEVEL_CI_TOKEN,
  reportPaths: ["./level-ci-reports"],
  server: "https://api.dev.userway.dev/",
} satisfies Config;
