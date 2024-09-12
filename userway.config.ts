import type { Config } from '@userway/cicd-cli';

export default { 
  organization: "{organizationSlugOfYourProject}",
  project: "{yourProjectName}",
  reportPaths: ["./uw-a11y-reports"],
} satisfies Config;
