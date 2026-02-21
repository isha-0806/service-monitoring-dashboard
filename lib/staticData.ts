export type Release = { version: string; createdAt: string };
export type Endpoint = { url: string; label?: string; visibility?: string };
export type DeploymentEntry = {
  module: string;
  environment: string;
  action?: "View";
};

export type Artifact = {
  id: string;
  name: string;
  kind: string;
  template: string;
  owner: string;
  tier: string;
  repository: string;
  description?: string;
  techStack?: string[];
  endpoints?: Endpoint[];
  deployments?: DeploymentEntry[];
  releases: Release[];
  current?: {
    region: string;
    version: string;
    status: string;
    lastDeployed: string;
  };
  overrides?: string;
  history?: { title: string; meta?: string }[];
};

export const ARTIFACTS: Artifact[] = [
  {
    id: "ui-rms-admin",
    name: "ui-rms-admin",
    kind: "UI",
    template: "NGAv2",
    owner: "RMS Engineering",
    tier: "UAT",
    repository: "core/ui-rms-admin",
    description: "ui-rms-admin (Risk Management System)",
    techStack: [
      "React - view engine (https://reactjs.org)",
      "Mobx - state management (https://mobx.js.org)",
      "React router - application routing (https://reactrouter.com)",
      "Socket-io - ws communication (https://socket.io)",
      "Storybook - visual component testing (https://storybook.js.org)",
      "Jest - unit testing (https://jestjs.io)",
    ],
    endpoints: [
      { url: "https://rms.uat.upstox.app/", label: "Private · Subdomain" },
      { url: "https://uat.upstox.app/rms", label: "Private · Page" },
    ],
    deployments: [
      { module: "ui-rms-admin", environment: "UAT", action: "View" },
      { module: "ui-rms-admin", environment: "QA", action: "View" },
      { module: "ui-rms-admin", environment: "PROD", action: "View" },
    ],
    releases: [
      { version: "1.188.0", createdAt: "05/02/2026, 17:06:44" },
      { version: "1.187.0", createdAt: "19/01/2026, 17:47:18" },
      { version: "1.186.0", createdAt: "14/11/2025, 19:28:04" },
      { version: "1.185.0", createdAt: "03/11/2025, 10:43:10" },
    ],
    current: {
      region: "Mumbai",
      version: "018aa07",
      status: "Healthy",
      lastDeployed: "3 days ago",
    },
    overrides: `podAnnotations: {}
workers: {}
crons:
env:
  TZ: Asia/Kolkata
  NODE_ENV: UAT
  CONTAINER_ENV_ENABLED: true
  UPSTOX_ADMIN_PORT: 10000
  UPSTOX_INTERNAL_GRPC_PORT: 10001
  UPSTOX_EXTERNAL_HTTP_PORT: 10002
  UPSTOX_INTERNAL_HTTP_PORT: 10004
  UPSTOX_JMX_PORT: 10003
resources:
  limits:
    memory: 1Gi
  requests:
    cpu: 200m
    memory: 600Mi
internal_http_ingress:
  annotations:
    alb.ingress.kubernetes.io/scheme: internal
    alb.ingress.kubernetes.io/group.name: ui-rms-admin-group
    alb.ingress.kubernetes.io/load-balancer-name: uat-ui-rms-admin-ngav2`,
    history: [
      {
        title: "ui-rms-admin - UAT deployed",
        meta: "Deployment · UAT · Tue Nov 25 2025",
      },
    ],
  },
  {
    id: "account-creation-service",
    name: "account-creation-service",
    kind: "Java",
    template: "NGAv2",
    owner: "Growth",
    tier: "Growth",
    repository: "growth/account-creation-service",
    releases: [
      { version: "2.1.0", createdAt: "02/02/2026" },
      { version: "2.0.3", createdAt: "18/01/2026" },
    ],
  },
];

export function getArtifactById(id: string) {
  return ARTIFACTS.find((a) => a.id === id) || null;
}
