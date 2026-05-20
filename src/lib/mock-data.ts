export interface Project {
  id: string;
  name: string;
  client: string;
  status: "Active" | "On Hold" | "Completed";
  progress: number;
  testCases: number;
  passed: number;
  failed: number;
  blocked: number;
  updatedAt: string;
}

export interface TestCase {
  id: string;
  title: string;
  projectId: string;
  priority: "Low" | "Medium" | "High" | "Critical";
  status: "Pass" | "Fail" | "Blocked" | "Not Run";
  assignee: string;
  module: string;
  updatedAt: string;
}

export interface Execution {
  id: string;
  testCaseId: string;
  testCase: string;
  projectId: string;
  result: "Pass" | "Fail" | "Blocked";
  executedBy: string;
  executedAt: string;
  duration: string;
}

export interface Defect {
  id: string;
  title: string;
  projectId: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  status: "Open" | "In Progress" | "Resolved" | "Closed" | "Reopened";
  assignee: string;
  reporter: string;
  createdAt: string;
  comments: { author: string; text: string; at: string }[];
}

export const projects: Project[] = [
  { id: "PRJ-001", name: "Aurora Banking Platform", client: "Northwind Bank", status: "Active", progress: 72, testCases: 248, passed: 162, failed: 18, blocked: 7, updatedAt: "2h ago" },
  { id: "PRJ-002", name: "MediTrack EHR", client: "HealthFirst Inc.", status: "Active", progress: 54, testCases: 189, passed: 96, failed: 12, blocked: 4, updatedAt: "5h ago" },
  { id: "PRJ-003", name: "RetailPulse POS", client: "ShopMart", status: "On Hold", progress: 31, testCases: 124, passed: 38, failed: 5, blocked: 2, updatedAt: "1d ago" },
  { id: "PRJ-004", name: "Skyline Logistics", client: "FreightLink", status: "Active", progress: 88, testCases: 312, passed: 268, failed: 21, blocked: 5, updatedAt: "30m ago" },
  { id: "PRJ-005", name: "EduSphere LMS", client: "Bright Academy", status: "Completed", progress: 100, testCases: 156, passed: 152, failed: 4, blocked: 0, updatedAt: "3d ago" },
];

const modules = ["Authentication", "Dashboard", "Payments", "Reports", "Admin", "API", "Search"];
const testers = ["Anita Rao", "Marcus Lee", "Priya Shah", "Jonas Weber", "Elena Cruz"];
const devs = ["Daniel Kim", "Sofia Patel", "Liam O'Brien", "Mei Chen", "Ravi Verma"];
const priorities = ["Low", "Medium", "High", "Critical"] as const;
const statuses = ["Pass", "Fail", "Blocked", "Not Run"] as const;

function pick<T>(arr: readonly T[], i: number): T { return arr[i % arr.length]; }

export const testCases: TestCase[] = Array.from({ length: 42 }, (_, i) => ({
  id: `TC-${String(1001 + i)}`,
  title: [
    "User can log in with valid credentials",
    "Invalid password shows error toast",
    "Password reset email is delivered",
    "Dashboard loads under 2 seconds",
    "Export report as PDF",
    "Filter test cases by priority",
    "Create new project via API",
    "Search returns relevant results",
    "Payment gateway handles timeout",
    "Role-based access denies guest",
  ][i % 10],
  projectId: pick(projects, i).id,
  priority: pick(priorities, i + 1),
  status: pick(statuses, i),
  assignee: pick(testers, i),
  module: pick(modules, i),
  updatedAt: `${(i % 12) + 1}h ago`,
}));

export const executions: Execution[] = Array.from({ length: 20 }, (_, i) => ({
  id: `EX-${2001 + i}`,
  testCaseId: testCases[i % testCases.length].id,
  testCase: testCases[i % testCases.length].title,
  projectId: testCases[i % testCases.length].projectId,
  result: (["Pass", "Pass", "Fail", "Pass", "Blocked"] as const)[i % 5],
  executedBy: pick(testers, i),
  executedAt: `${i + 1}h ago`,
  duration: `${(i % 8) + 1}m ${(i * 7) % 60}s`,
}));

export const defects: Defect[] = Array.from({ length: 14 }, (_, i) => ({
  id: `BUG-${301 + i}`,
  title: [
    "Login button unresponsive on Safari",
    "PDF export truncates last row",
    "Dashboard chart misaligned on mobile",
    "Currency symbol missing in totals",
    "Search ignores special characters",
    "Session timeout not enforced",
    "Email template renders broken HTML",
  ][i % 7],
  projectId: pick(projects, i).id,
  severity: pick(priorities, i),
  status: (["Open", "In Progress", "Resolved", "Closed", "Reopened"] as const)[i % 5],
  assignee: pick(devs, i),
  reporter: pick(testers, i),
  createdAt: `${i + 1}d ago`,
  comments: [
    { author: pick(testers, i), text: "Steps to reproduce attached. Happens on every load.", at: "2d ago" },
    { author: pick(devs, i), text: "Investigating, looks like a CSS regression.", at: "1d ago" },
  ],
}));

export const stats = {
  totalCases: testCases.length * 6,
  passed: 412,
  failed: 38,
  blocked: 17,
  notRun: 78,
};

export const trend = [
  { day: "Mon", passed: 42, failed: 6 },
  { day: "Tue", passed: 55, failed: 4 },
  { day: "Wed", passed: 38, failed: 9 },
  { day: "Thu", passed: 61, failed: 3 },
  { day: "Fri", passed: 72, failed: 5 },
  { day: "Sat", passed: 28, failed: 2 },
  { day: "Sun", passed: 31, failed: 1 },
];
