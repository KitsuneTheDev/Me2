/**
 * Jira Cloud REST API v3 mock verisi.
 * Şekiller gerçek yanıtlarla birebir aynıdır (ilgili alanlar dahil, gereksizler kırpıldı).
 *
 * Kaynak uçlar:
 *  1) GET https://api.atlassian.com/oauth/token/accessible-resources
 *  2) GET https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/project/search
 *  3) GET https://api.atlassian.com/ex/jira/{cloudId}/rest/api/3/search/jql
 *     (eski /search uç noktası kaldırıldı; yenisi total yerine nextPageToken döner)
 */

// ───────────────────────── Tipler ─────────────────────────

export interface AccessibleResource {
  id: string; // cloudId
  url: string;
  name: string;
  scopes: string[];
  avatarUrl: string;
}

export interface JiraAvatarUrls {
  "48x48": string;
  "24x24": string;
  "16x16": string;
  "32x32": string;
}

export interface JiraProject {
  expand: string;
  self: string;
  id: string;
  key: string;
  name: string;
  avatarUrls: JiraAvatarUrls;
  projectTypeKey: "software" | "service_desk" | "business";
  simplified: boolean;
  style: "classic" | "next-gen";
  isPrivate: boolean;
  entityId: string;
  uuid: string;
}

export interface JiraProjectSearchResponse {
  self: string;
  maxResults: number;
  startAt: number;
  total: number;
  isLast: boolean;
  values: JiraProject[];
}

export interface JiraStatusCategory {
  self: string;
  id: number;
  key: "new" | "indeterminate" | "done";
  colorName: string;
  name: string;
}

export interface JiraStatus {
  self: string;
  description: string;
  iconUrl: string;
  name: string;
  id: string;
  statusCategory: JiraStatusCategory;
}

export interface JiraIssueType {
  self: string;
  id: string;
  description: string;
  iconUrl: string;
  name: "Epic" | "Task" | "Subtask" | "Bug" | "Story";
  subtask: boolean;
  avatarId: number;
  hierarchyLevel: number; // Epic = 1, Task = 0, Subtask = -1
}

export interface JiraPriority {
  self: string;
  iconUrl: string;
  name: "Highest" | "High" | "Medium" | "Low" | "Lowest";
  id: string;
}

export interface JiraUser {
  self: string;
  accountId: string;
  displayName: string;
  active: boolean;
  timeZone: string;
  accountType: "atlassian";
  avatarUrls: JiraAvatarUrls;
}

export interface JiraParentRef {
  id: string;
  key: string;
  self: string;
  fields: {
    summary: string;
    status: JiraStatus;
    priority: JiraPriority;
    issuetype: JiraIssueType;
  };
}

export interface JiraIssue {
  expand: string;
  id: string;
  self: string;
  key: string;
  fields: {
    summary: string;
    status: JiraStatus;
    issuetype: JiraIssueType;
    priority: JiraPriority;
    assignee: JiraUser | null;
    parent?: JiraParentRef; // task -> epic bağlantısı
    project: Pick<JiraProject, "self" | "id" | "key" | "name" | "projectTypeKey" | "simplified" | "avatarUrls">;
    created: string;
    updated: string;
    resolutiondate: string | null;
    labels: string[];
  };
}

export interface JiraSearchJqlResponse {
  issues: JiraIssue[];
  nextPageToken?: string;
  isLast?: boolean;
}

// ───────────────────────── Sabitler ─────────────────────────

export const CLOUD_ID = "1324a887-45db-1bf4-1e99-ef0ff456d421";
const API = `https://api.atlassian.com/ex/jira/${CLOUD_ID}`;
const SITE_URL = "https://your-site.atlassian.net";

const avatars = (id: string): JiraAvatarUrls => ({
  "48x48": `${SITE_URL}/rest/api/3/universal_avatar/view/type/project/avatar/${id}`,
  "24x24": `${SITE_URL}/rest/api/3/universal_avatar/view/type/project/avatar/${id}?size=small`,
  "16x16": `${SITE_URL}/rest/api/3/universal_avatar/view/type/project/avatar/${id}?size=xsmall`,
  "32x32": `${SITE_URL}/rest/api/3/universal_avatar/view/type/project/avatar/${id}?size=medium`,
});

// ───────────────────────── 1) accessible-resources ─────────────────────────

export const mockAccessibleResources: AccessibleResource[] = [
  {
    id: CLOUD_ID,
    url: SITE_URL,
    name: "your-site",
    scopes: ["read:jira-work", "read:jira-user"],
    avatarUrl: "https://site-admin-avatar-cdn.prod.public.atl-paas.net/avatars/240/flag.png",
  },
];

// ───────────────────────── 2) project/search ─────────────────────────

const ME2_PROJECT: JiraProject = {
  expand: "description,lead,issueTypes,url,projectKeys,permissions,insight",
  self: `${API}/rest/api/3/project/10001`,
  id: "10001",
  key: "ME2",
  name: "Me2",
  avatarUrls: avatars("10412"),
  projectTypeKey: "software",
  simplified: true,
  style: "next-gen",
  isPrivate: false,
  entityId: "7a1c2d3e-4f50-4a6b-8c7d-9e0f1a2b3c4d",
  uuid: "7a1c2d3e-4f50-4a6b-8c7d-9e0f1a2b3c4d",
};

const FOXDEN_PROJECT: JiraProject = {
  expand: "description,lead,issueTypes,url,projectKeys,permissions,insight",
  self: `${API}/rest/api/3/project/10000`,
  id: "10000",
  key: "FOX",
  name: "FoxDen",
  avatarUrls: avatars("10413"),
  projectTypeKey: "software",
  simplified: true,
  style: "next-gen",
  isPrivate: false,
  entityId: "1b2c3d4e-5f60-4a7b-8c9d-0e1f2a3b4c5d",
  uuid: "1b2c3d4e-5f60-4a7b-8c9d-0e1f2a3b4c5d",
};

export const mockProjectSearch: JiraProjectSearchResponse = {
  self: `${API}/rest/api/3/project/search?maxResults=50&startAt=0`,
  maxResults: 50,
  startAt: 0,
  total: 2,
  isLast: true,
  values: [FOXDEN_PROJECT, ME2_PROJECT],
};

// ───────────────────────── 3) search/jql ─────────────────────────

const statusCategories = {
  new: { self: `${API}/rest/api/3/statuscategory/2`, id: 2, key: "new", colorName: "blue-gray", name: "To Do" },
  indeterminate: {
    self: `${API}/rest/api/3/statuscategory/4`,
    id: 4,
    key: "indeterminate",
    colorName: "yellow",
    name: "In Progress",
  },
  done: { self: `${API}/rest/api/3/statuscategory/3`, id: 3, key: "done", colorName: "green", name: "Done" },
} as const satisfies Record<string, JiraStatusCategory>;

const statuses = {
  todo: {
    self: `${API}/rest/api/3/status/10003`,
    description: "",
    iconUrl: `${SITE_URL}/`,
    name: "To Do",
    id: "10003",
    statusCategory: statusCategories.new,
  },
  inProgress: {
    self: `${API}/rest/api/3/status/10004`,
    description: "",
    iconUrl: `${SITE_URL}/`,
    name: "In Progress",
    id: "10004",
    statusCategory: statusCategories.indeterminate,
  },
  done: {
    self: `${API}/rest/api/3/status/10005`,
    description: "",
    iconUrl: `${SITE_URL}/`,
    name: "Done",
    id: "10005",
    statusCategory: statusCategories.done,
  },
} as const satisfies Record<string, JiraStatus>;

const issueTypes = {
  epic: {
    self: `${API}/rest/api/3/issuetype/10007`,
    id: "10007",
    description: "Büyük bir çalışma parçasını takip eder.",
    iconUrl: `${API}/rest/api/2/universal_avatar/view/type/issuetype/avatar/10307?size=medium`,
    name: "Epic",
    subtask: false,
    avatarId: 10307,
    hierarchyLevel: 1,
  },
  task: {
    self: `${API}/rest/api/3/issuetype/10005`,
    id: "10005",
    description: "Küçük, ayrı bir iş parçasını takip eder.",
    iconUrl: `${API}/rest/api/2/universal_avatar/view/type/issuetype/avatar/10318?size=medium`,
    name: "Task",
    subtask: false,
    avatarId: 10318,
    hierarchyLevel: 0,
  },
} as const satisfies Record<string, JiraIssueType>;

const priorities = {
  high: { self: `${API}/rest/api/3/priority/2`, iconUrl: `${SITE_URL}/images/icons/priorities/high.svg`, name: "High", id: "2" },
  medium: { self: `${API}/rest/api/3/priority/3`, iconUrl: `${SITE_URL}/images/icons/priorities/medium.svg`, name: "Medium", id: "3" },
  low: { self: `${API}/rest/api/3/priority/4`, iconUrl: `${SITE_URL}/images/icons/priorities/low.svg`, name: "Low", id: "4" },
} as const satisfies Record<string, JiraPriority>;

const me: JiraUser = {
  self: `${API}/rest/api/3/user?accountId=5b10a2844c20165700ede21g`,
  accountId: "5b10a2844c20165700ede21g",
  displayName: "Kitsu",
  active: true,
  timeZone: "Europe/Istanbul",
  accountType: "atlassian",
  avatarUrls: avatars("10414"),
};

type IssueInput = {
  id: number;
  summary: string;
  type: keyof typeof issueTypes;
  status: keyof typeof statuses;
  priority?: keyof typeof priorities;
  parent?: JiraIssue; // sadece epic verilir
  created: string;
  updated: string;
  resolved?: string;
};

const projectRef = {
  self: ME2_PROJECT.self,
  id: ME2_PROJECT.id,
  key: ME2_PROJECT.key,
  name: ME2_PROJECT.name,
  projectTypeKey: ME2_PROJECT.projectTypeKey,
  simplified: ME2_PROJECT.simplified,
  avatarUrls: ME2_PROJECT.avatarUrls,
};

function issue(i: IssueInput): JiraIssue {
  const issueId = String(10100 + i.id);
  return {
    expand: "operations,versionedRepresentations,editmeta,changelog,customfield_10010.requestTypePractice",
    id: issueId,
    self: `${API}/rest/api/3/issue/${issueId}`,
    key: `ME2-${i.id}`,
    fields: {
      summary: i.summary,
      status: statuses[i.status],
      issuetype: issueTypes[i.type],
      priority: priorities[i.priority ?? "medium"],
      assignee: me,
      ...(i.parent && {
        parent: {
          id: i.parent.id,
          key: i.parent.key,
          self: i.parent.self,
          fields: {
            summary: i.parent.fields.summary,
            status: i.parent.fields.status,
            priority: i.parent.fields.priority,
            issuetype: i.parent.fields.issuetype,
          },
        },
      }),
      project: projectRef,
      created: i.created,
      updated: i.updated,
      resolutiondate: i.resolved ?? null,
      labels: [],
    },
  };
}

// Epic'ler (ME2-1..5)
const e1 = issue({ id: 1, type: "epic", status: "done", summary: "Project Setup & Infrastructure", priority: "high", created: "2026-11-02T10:12:04.311+0300", updated: "2026-11-20T18:40:10.002+0300", resolved: "2026-11-20T18:40:10.002+0300" });
const e2 = issue({ id: 2, type: "epic", status: "inProgress", summary: "Design System", priority: "high", created: "2026-11-02T10:12:40.120+0300", updated: "2026-12-10T21:05:00.874+0300" });
const e3 = issue({ id: 3, type: "epic", status: "inProgress", summary: "Portfolio Page", priority: "high", created: "2026-11-02T10:13:11.540+0300", updated: "2026-12-12T09:30:45.410+0300" });
const e4 = issue({ id: 4, type: "epic", status: "todo", summary: "Responsive & Accessibility", created: "2026-11-02T10:13:35.902+0300", updated: "2026-11-02T10:13:35.902+0300" });
const e5 = issue({ id: 5, type: "epic", status: "todo", summary: "Admin & Integrations", priority: "low", created: "2026-11-02T10:14:02.777+0300", updated: "2026-11-02T10:14:02.777+0300" });

// Task'lar
const tasks: JiraIssue[] = [
  // ME2-1 altında kurulum
  issue({ id: 6, type: "task", status: "done", summary: "Create GitHub repository", parent: e1, created: "2026-11-02T10:20:00.000+0300", updated: "2026-11-03T12:00:00.000+0300", resolved: "2026-11-03T12:00:00.000+0300" }),
  issue({ id: 7, type: "task", status: "done", summary: "Initialize Next.js project with pnpm", parent: e1, created: "2026-11-02T10:21:00.000+0300", updated: "2026-11-04T19:10:00.000+0300", resolved: "2026-11-04T19:10:00.000+0300" }),
  issue({ id: 8, type: "task", status: "done", summary: "Configure ESLint and Prettier", parent: e1, created: "2026-11-02T10:22:00.000+0300", updated: "2026-11-06T20:45:00.000+0300", resolved: "2026-11-06T20:45:00.000+0300" }),
  issue({ id: 9, type: "task", status: "done", summary: "Set up branch protection for master", parent: e1, created: "2026-11-02T10:23:00.000+0300", updated: "2026-11-08T17:30:00.000+0300", resolved: "2026-11-08T17:30:00.000+0300" }),
  issue({ id: 10, type: "task", status: "done", summary: "Deploy to Vercel", parent: e1, created: "2026-11-02T10:24:00.000+0300", updated: "2026-11-12T21:00:00.000+0300", resolved: "2026-11-12T21:00:00.000+0300" }),
  issue({ id: 11, type: "task", status: "done", summary: "Connect Supabase", parent: e1, created: "2026-11-02T10:25:00.000+0300", updated: "2026-11-20T18:40:00.000+0300", resolved: "2026-11-20T18:40:00.000+0300" }),

  // ME2-2 altında tasarım sistemi
  issue({ id: 12, type: "task", status: "done", summary: "Define design tokens in Figma", parent: e2, priority: "high", created: "2026-11-21T09:00:00.000+0300", updated: "2026-11-25T22:15:00.000+0300", resolved: "2026-11-25T22:15:00.000+0300" }),
  issue({ id: 13, type: "task", status: "done", summary: "Add design tokens to globals.css", parent: e2, created: "2026-11-26T09:00:00.000+0300", updated: "2026-12-01T20:00:00.000+0300", resolved: "2026-12-01T20:00:00.000+0300" }),
  issue({ id: 14, type: "task", status: "done", summary: "Build root layout grid", parent: e2, created: "2026-11-26T09:05:00.000+0300", updated: "2026-12-02T20:30:00.000+0300", resolved: "2026-12-02T20:30:00.000+0300" }),
  issue({ id: 15, type: "task", status: "done", summary: "Load IBM Plex Mono via next/font", parent: e2, priority: "low", created: "2026-11-26T09:10:00.000+0300", updated: "2026-12-02T20:50:00.000+0300", resolved: "2026-12-02T20:50:00.000+0300" }),

  // ME2-3 altında sayfa
  issue({ id: 19, type: "task", status: "done", summary: "Mobile wireframe", parent: e3, created: "2026-12-03T10:00:00.000+0300", updated: "2026-12-09T22:00:00.000+0300", resolved: "2026-12-09T22:00:00.000+0300" }),
  issue({ id: 20, type: "task", status: "inProgress", summary: "Navbar layout", parent: e3, priority: "high", created: "2026-12-10T09:00:00.000+0300", updated: "2026-12-12T09:30:45.410+0300" }),
  issue({ id: 21, type: "task", status: "todo", summary: "System Overview section", parent: e3, priority: "high", created: "2026-12-10T09:05:00.000+0300", updated: "2026-12-10T09:05:00.000+0300" }),
  issue({ id: 22, type: "task", status: "todo", summary: "Projects section", parent: e3, created: "2026-12-10T09:06:00.000+0300", updated: "2026-12-10T09:06:00.000+0300" }),
  issue({ id: 23, type: "task", status: "todo", summary: "Blog section", parent: e3, created: "2026-12-10T09:07:00.000+0300", updated: "2026-12-10T09:07:00.000+0300" }),
  issue({ id: 24, type: "task", status: "todo", summary: "About section", parent: e3, priority: "low", created: "2026-12-10T09:08:00.000+0300", updated: "2026-12-10T09:08:00.000+0300" }),
];

const allIssues: JiraIssue[] = [e1, e2, e3, e4, e5, ...tasks];

export const mockSearchJql: JiraSearchJqlResponse = {
  issues: allIssues,
  isLast: true,
};

// ───────────────────────── Yardımcı: sahte fetch katmanı ─────────────────────────

/**
 * Gerçek API'ye geçince sadece bu fonksiyonların içi değişir, çağıran kod aynı kalır.
 */
export async function getJiraSites(): Promise<AccessibleResource[]> {
  return mockAccessibleResources;
}

export async function getJiraProjects(_cloudId: string): Promise<JiraProjectSearchResponse> {
  return mockProjectSearch;
}

export async function getJiraIssues(_cloudId: string, _jql: string): Promise<JiraSearchJqlResponse> {
  return mockSearchJql;
}