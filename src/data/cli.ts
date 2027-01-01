export const cliCommands = [
  {
    cmd: 'keel new my-api',
    outputKeys: ['cli.out.project_created', 'cli.out.gomod', 'cli.out.env'],
    success: false,
  },
  {
    cmd: 'keel add gorm',
    outputKeys: ['cli.out.gorm'],
    success: false,
  },
  {
    cmd: 'keel generate module products --gorm',
    outputKeys: ['cli.out.module_go', 'cli.out.controller_go', 'cli.out.service_go', 'cli.out.repository_go', 'cli.out.schema_sql'],
    success: false,
  },
  {
    cmd: 'keel run dev',
    outputKeys: ['cli.out.server', 'cli.out.docs'],
    success: true,
  },
] as const;

export const cliFeatureKeys = [
  'cli.feature_1',
  'cli.feature_2',
  'cli.feature_3',
  'cli.feature_4',
] as const;
