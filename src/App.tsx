import { useEffect, useRef, useState, type ReactNode } from "react"

type Role = "member" | "developer" | "owner"
type ColorTheme = "light" | "dark"

type MemberScreen = "Home" | "Workspace" | "Modules" | "Backups" | "Notifications" | "Profile"

type DeveloperScreen = "DevWorkspace" | "Builder" | "Catalog" | "Backups" | "Notifications" | "Profile"

type OwnerScreen = "Overview" | "Store" | "Catalog" | "Builder" | "Backups" | "Members" | "Settings" | "Notifications" | "Profile"

type Screen = MemberScreen | DeveloperScreen | OwnerScreen

type SearchResult = {
  label: string

  description: string

  icon: IconName

  screen: Screen
}

type BackupStatus = "ok" | "failed" | "running" | "restored"

type BackupRecord = {
  module: string

  last: string

  size: string

  schedule: string

  status: BackupStatus

  ownerOnly: boolean
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)

    return raw ? JSON.parse(raw) as T : fallback
  } catch {
    return fallback
  }
}

// A failed write (quota, private mode) must not blank the app mid-commit
function writeStored(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* demo storage is best-effort */
  }
}

// Demo accounts — the three roles you can sign in as from the login screen

const demoAccounts: Record<Role, {
  name: string

  email: string

  initials: string

  title: string

  jobTitle: string

  homeScreen: Screen

  memberSince: string

  moduleCount: number
}> = {
  owner: {
    name: "Elena Vasquez",

    email: "elena@northstar.dev",

    initials: "EV",

    title: "Owner",

    jobTitle: "Founder & Owner",

    homeScreen: "Home",

    memberSince: "Mar 2022",

    moduleCount: 7,
  },

  developer: {
    name: "Marcus Chen",

    email: "marcus@northstar.dev",

    initials: "MC",

    title: "Module developer",

    jobTitle: "Platform Engineer",

    homeScreen: "Home",

    memberSince: "Sep 2023",

    moduleCount: 5,
  },

  member: {
    name: "Alex Rivera",

    email: "alex@northstar.dev",

    initials: "AR",

    title: "Team member",

    jobTitle: "Product Designer",

    homeScreen: "Home",

    memberSince: "Jan 2024",

    moduleCount: 4,
  },
}

type IconName = "activity" | "apps" | "bell" | "blocks" | "book" | "calendar" | "chat" | "check" | "chevron" | "clock" | "cloud" | "code" | "download" | "eye" | "files" | "filter" | "gauge" | "globe" | "grid" | "help" | "key" | "lock" | "logout" | "mail" | "map" | "menu" | "monitor" | "more" | "moon" | "phone" | "plus" | "puzzle" | "refresh" | "rocket" | "search" | "settings" | "shield" | "star" | "sun" | "trash" | "upload" | "user" | "wand" | "x"

const paths: Record<IconName, ReactNode> = {
  apps: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),

  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />,

  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),

  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18-2.5-3-2.5-15 0-18" />
    </>
  ),

  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,

  filter: <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3Z" />,

  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),

  chat: (
    <>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3 1.7-5A7 7 0 0 1 3 12V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" />
    </>
  ),

  check: <path d="m5 12 4 4L19 6" />,

  chevron: <path d="m9 18 6-6-6-6" />,

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),

  cloud: (
    <path d="M17.5 19H6a4 4 0 0 1-.5-7.97A7 7 0 0 1 19 9a5 5 0 0 1-1.5 10Z" />
  ),

  download: <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />,

  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),

  files: (
    <>
      <path d="M4 4h6l2 3h8v13H4z" />
      <path d="M4 10h16" />
    </>
  ),

  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9a2.7 2.7 0 1 1 3.7 2.5c-1 .4-1.3 1-1.3 2M12 17h.01" />
    </>
  ),

  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M17 6l2 2M14 9l2 2" />
    </>
  ),

  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),

  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5M21 12H9" />
    </>
  ),

  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),

  menu: <path d="M4 7h16M4 12h16M4 17h16" />,

  moon: <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />,

  monitor: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 22h8M12 18v4" />
    </>
  ),

  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),

  blocks: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="5" rx="2" />
      <rect x="13" y="10" width="8" height="11" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
    </>
  ),

  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 0-2 2Z" />
      <path d="M8 7h8M8 11h6" />
    </>
  ),

  gauge: (
    <>
      <path d="M4 18a8 8 0 1 1 16 0" />
      <path d="m12 14 4-4" />
      <circle cx="12" cy="14" r="1" />
    </>
  ),

  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),

  map: (
    <>
      <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),

  plus: <path d="M12 5v14M5 12h14" />,

  puzzle: (
    <path d="M10 4a2 2 0 1 1 4 0h3a1 1 0 0 1 1 1v3a2 2 0 1 1 0 4v4a1 1 0 0 1-1 1h-4a2 2 0 1 0-4 0H5a1 1 0 0 1-1-1v-4a2 2 0 1 0 0-4V5a1 1 0 0 1 1-1Z" />
  ),

  rocket: (
    <>
      <path d="M12 15c5-2 7-6 7-11-5 0-9 2-11 7l-3.5.5L8 14l-2 4 4-2 2.5 3.5Z" />
      <circle cx="14" cy="8" r="1.5" />
    </>
  ),

  code: <path d="m8 8-5 4 5 4M16 8l5 4-5 4M13 5l-2 14" />,

  trash: (
    <>
      <path d="M4 7h16M9 7V5h6v2M6 7l1 14h10l1-14" />
      <path d="M10 11v6M14 11v6" />
    </>
  ),

  upload: <path d="M12 21V9m0 0 5 5m-5-5-5 5M5 3h14" />,

  wand: (
    <>
      <path d="m5 19 9-9M15 5l1 2 2 1-2 1-1 2-1-2-2-1 2-1ZM19 12l.7 1.4 1.3.6-1.3.7-.7 1.3-.7-1.3-1.3-.7 1.3-.6Z" />
    </>
  ),

  refresh: (
    <path d="M20 7v5h-5M4 17v-5h5M18.5 9A7 7 0 0 0 6 6.5L4 9M5.5 15A7 7 0 0 0 18 17.5l2-2.5" />
  ),

  search: <path d="m21 21-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0" />,

  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A7 7 0 0 0 15 6.2L14.7 3h-4L10 6.2a7 7 0 0 0-1.5.9l-2.4-1-2 3.4 2 1.5a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 1.5.9l.7 3.2h4l.3-3.2a7 7 0 0 0 1.5-.9l2.4 1 2-3.4-2-1.5a7 7 0 0 0 .1-1Z" />
    </>
  ),

  shield: (
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-10 2 2 4-5" />
  ),

  star: (
    <path d="m12 3 2.7 5.5 6 .9-4.35 4.2 1 6-5.35-2.8-5.35 2.8 1-6L3.3 9.4l6-.9Z" />
  ),

  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </>
  ),

  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),

  x: <path d="m6 6 12 12M18 6 6 18" />,
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[name]}
    </svg>
  )
}

const modules = [
  {
    name: "Mail",

    icon: "mail" as IconName,

    color: "blue",

    description: "Team email and contacts",

    status: "Online",

    meta: "3 unread",

    action: "Open inbox",
  },

  {
    name: "Files",

    icon: "files" as IconName,

    color: "violet",

    description: "Your files and shared folders",

    status: "Online",

    meta: "24 recent",

    action: "Browse files",
  },

  {
    name: "Chat",

    icon: "chat" as IconName,

    color: "pink",

    description: "Messages and team channels",

    status: "Online",

    meta: "6 unread",

    action: "Open chat",
  },

  {
    name: "Calendar",

    icon: "calendar" as IconName,

    color: "cyan",

    description: "Meetings and shared events",

    status: "Syncing",

    meta: "2 today",

    action: "View calendar",
  },
]

// Owner-only modules (not assigned to members) — kept in the CSS from the original admin design

const ownerModules = [
  {
    name: "Analytics",

    icon: "eye" as IconName,

    color: "green",

    description: "Workspace usage metrics and reports",

    status: "Healthy",

    version: "v1.9.2",

    usage: "1.4 GB",

    load: 38,
  },

  {
    name: "Backup",

    icon: "download" as IconName,

    color: "orange",

    description: "Scheduled snapshots and disaster recovery",

    status: "Warning",

    version: "v4.2.0",

    usage: "61.8 GB",

    load: 76,
  },
]

type ModuleColor = "blue" | "violet" | "cyan" | "pink" | "green" | "orange"

type CatalogStatus = "Draft" | "Validated" | "Published" | "Deployed"

type CatalogEntry = {
  id: string

  name: string

  slug: string

  version: string

  kind: "Module" | "Sub-module"

  parent?: string

  color: ModuleColor

  icon: IconName

  author: string

  description: string

  widgets: string[]

  permissions: string[]

  size: string

  status: CatalogStatus

  downloads: number

  updatedAt: string
}

// Local module catalog — where built modules land before deployment (demo data)

const seedCatalog: CatalogEntry[] = [
  {
    id: "mod-weather",

    name: "Weather Desk",

    slug: "com.northstar.weather-desk",

    version: "1.2.0",

    kind: "Module",

    color: "cyan",

    icon: "gauge",

    author: "Elena Vasquez",

    description:
      "Team-facing weather widget with offline cache and per-location alerts.",

    widgets: ["Workspace tile", "Sidebar mini-card"],

    permissions: ["files.read", "widgets.render"],

    size: "340 KB",

    status: "Deployed",

    downloads: 6,

    updatedAt: "Today · 09:12",
  },

  {
    id: "sub-alerts",

    name: "Storm Alerts",

    slug: "com.northstar.weather-desk.storm-alerts",

    version: "0.9.1",

    kind: "Sub-module",

    parent: "Weather Desk",

    color: "orange",

    icon: "bell",

    author: "Priya Nair",

    description:
      "Adds severe-weather notifications on top of Weather Desk data.",

    widgets: ["Notification source"],

    permissions: ["notifications.write"],

    size: "96 KB",

    status: "Published",

    downloads: 3,

    updatedAt: "Yesterday · 18:40",
  },

  {
    id: "mod-kiosk",

    name: "Office Kiosk",

    slug: "com.northstar.office-kiosk",

    version: "0.3.0",

    kind: "Module",

    color: "violet",

    icon: "monitor",

    author: "Elena Vasquez",

    description:
      "Lobby screen showing meetings today and workspace announcements.",

    widgets: ["Admin dashboard widget"],

    permissions: ["calendar.read", "widgets.render"],

    size: "512 KB",

    status: "Draft",

    downloads: 0,

    updatedAt: "Mon · 11:02",
  },
]

// SDK/API snippets shown in the advanced builder tab

const manifestSnippet = `# nexus.module.yaml
apiVersion: nexus.module/v2
kind: Module
metadata:
  name: my-custom-module
  slug: com.northstar.my-custom-module
  version: 0.1.0
spec:
  entrypoint: dist/index.js
  widgets:
    - slot: admin.dashboard
      component: DashboardCard
  permissions:
    - files.read
    - widgets.render`

const sdkSnippet = `import { defineModule } from "@nexus/sdk"

export default defineModule({
  id: "com.northstar.my-custom-module",
  onInstall(ctx) {
    ctx.widgets.register("admin.dashboard", DashboardCard)
  },
  async actions(api) {
    const files = await api.files.list({ folder: "shared" })
    return { fileCount: files.length }
  },
})`

const cliCommands = [
  "npx @nexus/cli init my-custom-module",

  "nexus dev --watch          # hot-reload against nexus-01",

  "nexus build && nexus pack  # -> my-custom-module.nxpkg",

  "nexus publish --catalog local",
]

type StoreApp = {
  name: string

  icon: IconName

  color: ModuleColor

  category: string

  description: string

  installed: boolean

  custom?: boolean

  popularity?: number
}

type StoreSort = "popularity" | "name" | "installed"

const storeApps: StoreApp[] = [
  {
    name: "Video",

    icon: "monitor" as IconName,

    color: "pink",

    category: "Communication",

    description:
      "Meetings, screen sharing and call recordings for the whole team.",

    installed: false,

    popularity: 92,
  },

  {
    name: "Notes",

    icon: "files" as IconName,

    color: "violet",

    category: "Productivity",

    description: "Collaborative notes, wikis and shared knowledge base.",

    installed: true,

    popularity: 74,
  },

  {
    name: "Tasks",

    icon: "check" as IconName,

    color: "cyan",

    category: "Productivity",

    description: "Boards, sprints and assignments across projects.",

    installed: false,

    popularity: 88,
  },

  {
    name: "Drive Vault",

    icon: "lock" as IconName,

    color: "green",

    category: "Security",

    description: "End-to-end encrypted vault for sensitive files and secrets.",

    installed: false,

    popularity: 61,
  },

  {
    name: "Voice",

    icon: "chat" as IconName,

    color: "orange",

    category: "Communication",

    description: "Push-to-talk channels and voice rooms for fast standups.",

    installed: true,

    popularity: 80,
  },

  {
    name: "Reports",

    icon: "star" as IconName,

    color: "blue",

    category: "Insights",

    description: "Automated weekly digests of workspace activity and storage.",

    installed: false,

    popularity: 55,
  },
]

const teamMembers = [
  {
    name: "Elena Vasquez",

    email: "elena@northstar.dev",

    initials: "EV",

    avatar: "violet",

    role: "Owner",

    status: "active",

    lastActive: "Now",
  },

  {
    name: "Alex Rivera",

    email: "alex@northstar.dev",

    initials: "AR",

    avatar: "blue",

    role: "Member",

    status: "active",

    lastActive: "Now",
  },

  {
    name: "Maya Chen",

    email: "maya@northstar.dev",

    initials: "MC",

    avatar: "orange",

    role: "Admin",

    status: "active",

    lastActive: "12 min ago",
  },

  {
    name: "Jonas Weber",

    email: "jonas@northstar.dev",

    initials: "JW",

    avatar: "green",

    role: "Member",

    status: "active",

    lastActive: "1 hr ago",
  },

  {
    name: "Priya Nair",

    email: "priya@northstar.dev",

    initials: "PN",

    avatar: "pink",

    role: "Member",

    status: "invited",

    lastActive: "Invite pending",
  },

  {
    name: "Tom Fischer",

    email: "tom@northstar.dev",

    initials: "TF",

    avatar: "blue",

    role: "Member",

    status: "suspended",

    lastActive: "6 days ago",
  },
]

type Member = (typeof teamMembers)[number]

type MemberRole = "Owner" | "Admin" | "Member"

type MemberStatus = "active" | "invited" | "suspended"

// Модули, к которым у участника есть доступ (демо-назначение)
const memberAccess = ["Почта", "Облака", "Чаты"]

const ownerNotifications = [
  {
    id: 101,

    title: "Backup module degraded",

    text: "Nightly snapshot for Files took 42 min longer than expected.",

    time: "5 min ago",

    icon: "download" as IconName,

    kind: "update",

    unread: true,
  },

  {
    id: 102,

    title: "Priya Nair invited",

    text: "Your invitation to Northstar Labs was sent and is awaiting acceptance.",

    time: "35 min ago",

    icon: "user" as IconName,

    kind: "files",

    unread: true,
  },

  {
    id: 103,

    title: "Storage quota at 82%",

    text: "The workspace used 41.2 GB of its 50 GB plan this month.",

    time: "2 hours ago",

    icon: "cloud" as IconName,

    kind: "update",

    unread: true,
  },

  {
    id: 104,

    title: "Module update available",

    text: "Chat 28.1.0 is ready to install for all members.",

    time: "Yesterday",

    icon: "refresh" as IconName,

    kind: "security",

    unread: false,
  },

  {
    id: 105,

    title: "New sign-in to your workspace",

    text: "Tom Fischer signed in from a new IP range (Amsterdam, NL).",

    time: "May 19",

    icon: "shield" as IconName,

    kind: "security",

    unread: false,
  },
]

// Developer feed — build pipelines and catalog reviews

const developerNotifications = [
  {
    id: 201,

    title: "Build failed for chatterbox",

    text: "npm run build exited with code 1 — missing peer dependency nexus-sdk@2.4.",

    time: "12 min ago",

    icon: "code" as IconName,

    kind: "update",

    unread: true,
  },

  {
    id: 202,

    title: "Sub-module review requested",

    text: "Elena asked you to review the kanban-lite sub-module before deploying it to members.",

    time: "1 hour ago",

    icon: "puzzle" as IconName,

    kind: "files",

    unread: true,
  },

  {
    id: 203,

    title: "SDK update available",

    text: "nexus-sdk 2.5.0 adds widget lifecycle hooks and a faster dev server.",

    time: "Yesterday",

    icon: "refresh" as IconName,

    kind: "update",

    unread: true,
  },

  {
    id: 204,

    title: "docflow deployed to staging",

    text: "Version 1.9.0-rc.2 is live on nexus-staging for testing.",

    time: "May 19",

    icon: "rocket" as IconName,

    kind: "security",

    unread: false,
  },
]

const notifications = [
  {
    id: 1,

    title: "New device signed in",

    text: "Chrome on macOS signed in from Berlin, DE.",

    time: "8 min ago",

    icon: "shield" as IconName,

    kind: "security",

    unread: true,
  },

  {
    id: 2,

    title: "Maya mentioned you in Chat",

    text: "“The updated launch notes are ready for review.”",

    time: "24 min ago",

    icon: "chat" as IconName,

    kind: "message",

    unread: true,
  },

  {
    id: 3,

    title: "Files was updated",

    text: "Module updated to version 28.0.4 successfully.",

    time: "2 hours ago",

    icon: "refresh" as IconName,

    kind: "update",

    unread: true,
  },

  {
    id: 4,

    title: "Shared folder invitation",

    text: "Eli invited you to the Brand Assets folder.",

    time: "Yesterday",

    icon: "files" as IconName,

    kind: "files",

    unread: false,
  },

  {
    id: 5,

    title: "Storage usage summary",

    text: "You used 4.2 GB of storage this week.",

    time: "May 18",

    icon: "cloud" as IconName,

    kind: "update",

    unread: false,
  },
]

function PageHeading({
  eyebrow,

  title,

  description,

  action,
}: {
  eyebrow: string

  title: string

  description: string

  action?: ReactNode
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {action}
    </div>
  )
}

type BuilderMode = "Quick" | "SDK"

const WIDGET_SLOTS = [
  "Admin dashboard",

  "Member workspace",

  "Sidebar mini-card",

  "Notification source",
]

const BUILDER_PERMISSIONS = [
  "files.read",

  "files.write",

  "calendar.read",

  "contacts.read",

  "notifications.write",

  "widgets.render",
]

const BUILDER_COLORS: ModuleColor[] = [
  "blue",
  "violet",
  "cyan",
  "pink",
  "green",
  "orange",
]

const BUILDER_ICONS: IconName[] = [
  "puzzle",
  "star",
  "gauge",
  "monitor",
  "grid",
  "map",
  "book",
  "bell",
  "rocket",
  "wand",
]

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "untitled"

const statusClass = (status: CatalogStatus) =>
  status === "Deployed" ? "healthy" : status === "Draft" ? "offline" : "warning"

// Live manifest preview generated from the quick-build form

function buildManifest(draft: {
  name: string

  description: string

  kind: "Module" | "Sub-module"

  parent?: string

  widgets: string[]

  permissions: string[]
}) {
  const slug = `com.northstar.${slugify(draft.name)}`

  return [
    "# nexus.module.yaml — generated by NEXUS Builder",

    "apiVersion: nexus.module/v2",

    `kind: ${draft.kind}`,

    "metadata:",

    `  name: ${slugify(draft.name)}`,

    `  slug: ${slug}`,

    "  version: 0.1.0",

    draft.parent ? `  extends: com.northstar.${slugify(draft.parent)}` : null,

    "spec:",

    `  description: ${draft.description || "<add a short description>"}`,

    "  entrypoint: dist/index.js",

    "  widgets:",

    ...(draft.widgets.length
      ? draft.widgets.map(
          (slot) => `    - slot: ${slot.toLowerCase().replace(/ /g, ".")}`,
        )
      : ["    []  # no widget slots selected"]),

    "  permissions:",

    ...(draft.permissions.length
      ? draft.permissions.map((p) => `    - ${p}`)
      : ["    []  # read-only sandbox"]),
  ]

    .filter(Boolean)

    .join("\n")
}

function CreateModuleModal({
  onClose,

  publish,
}: {
  onClose: () => void

  publish: (entry: CatalogEntry) => void
}) {
  const [mode, setMode] = useState<BuilderMode>("Quick")

  const [name, setName] = useState("")

  const [description, setDescription] = useState("")

  const [kind, setKind] = useState<"Module" | "Sub-module">("Module")

  const [parent, setParent] = useState("")

  const [color, setColor] = useState<ModuleColor>("blue")

  const [icon, setIcon] = useState<IconName>("puzzle")

  const [widgets, setWidgets] = useState<string[]>(["Admin dashboard"])

  const [permissions, setPermissions] = useState<string[]>([
    "files.read",
    "widgets.render",
  ])

  const [sdkCode, setSdkCode] = useState(sdkSnippet)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose()

    window.addEventListener("keydown", onKey)

    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const toggleList = (
    list: string[],
    item: string,
    apply: (next: string[]) => void,
  ) =>
    apply(
      list.includes(item) ? list.filter((x) => x !== item) : [...list, item],
    )

  const moduleOptions = [...seedCatalog]

  const canPublish =
    name.trim().length > 2 && (kind === "Module" || parent !== "")

  const doPublish = () => {
    if (!canPublish) return

    const entry: CatalogEntry = {
      id: `mod-${Date.now()}`,

      name: name.trim(),

      slug: `com.northstar.${slugify(name)}`,

      version: "0.1.0",

      kind,

      parent: kind === "Sub-module" ? parent : undefined,

      color,

      icon,

      author: "Elena Vasquez",

      description:
        description.trim() || "Custom module created with the NEXUS builder.",

      widgets,

      permissions,

      size: mode === "SDK" ? "1.2 MB" : "480 KB",

      status: "Validated",

      downloads: 0,

      updatedAt: "Just now",
    }

    publish(entry)
  }

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Create module"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-head">
          <span className="app-icon blue">
            <Icon name="puzzle" size={20} />
          </span>
          <div>
            <h2>Create module</h2>
            <p>
              Quick build generates a validated manifest · SDK build gives full
              control over widgets and API access.
            </p>
          </div>
          <button className="icon-button" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={15} />
          </button>
        </header>

        <nav className="segmented" aria-label="Builder mode">
          <button
            className={mode === "Quick" ? "active" : ""}
            onClick={() => setMode("Quick")}
          >
            <Icon name="wand" size={13} />
            Quick build
          </button>
          <button
            className={mode === "SDK" ? "active" : ""}
            onClick={() => setMode("SDK")}
          >
            <Icon name="code" size={13} />
            SDK &amp; API
          </button>
        </nav>

        <div className="modal-body">
          {mode === "Quick" ? (
            <>
              <div className="builder-form">
                <label>
                  <span>Module name *</span>
                  <input
                    autoFocus
                    placeholder="e.g. Weather Desk"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label>
                  <span>Type</span>
                  <select
                    value={kind}
                    onChange={(event) =>
                      setKind(event.target.value as typeof kind)
                    }
                  >
                    <option value="Module">Standalone module</option>
                    <option value="Sub-module">
                      Sub-module (extends a module)
                    </option>
                  </select>
                </label>
                {kind === "Sub-module" && (
                  <label className="full">
                    <span>Parent module *</span>
                    <select
                      value={parent}
                      onChange={(event) => setParent(event.target.value)}
                    >
                      <option value="">Select a module to extend…</option>
                      {moduleOptions.map((item) => (
                        <option value={item.name} key={item.id}>
                          {item.name} ({item.slug})
                        </option>
                      ))}
                    </select>
                    <small>
                      Sub-modules inherit the parent manifest and can only add
                      widgets, actions and notification sources.
                    </small>
                  </label>
                )}
                <label className="full">
                  <span>Short description</span>
                  <textarea
                    rows={2}
                    placeholder="What does this module do for your team?"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                </label>
                <div className="full">
                  <span className="field-label">Widget slots</span>
                  <div className="chip-row">
                    {WIDGET_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`pick-chip ${
                          widgets.includes(slot) ? "on" : ""
                        }`}
                        onClick={() => toggleList(widgets, slot, setWidgets)}
                      >
                        <Icon
                          name={widgets.includes(slot) ? "check" : "plus"}
                          size={11}
                        />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="full">
                  <span className="field-label">API permissions</span>
                  <div className="chip-row">
                    {BUILDER_PERMISSIONS.map((permission) => (
                      <button
                        key={permission}
                        type="button"
                        className={`pick-chip mono ${
                          permissions.includes(permission) ? "on" : ""
                        }`}
                        onClick={() =>
                          toggleList(permissions, permission, setPermissions)
                        }
                      >
                        {permission}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="full">
                  <span className="field-label">Appearance</span>
                  <div className="chip-row">
                    {BUILDER_COLORS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-label={`Color ${item}`}
                        className={`color-dot ${item} ${
                          color === item ? "on" : ""
                        }`}
                        onClick={() => setColor(item)}
                      />
                    ))}
                    <span className="chip-divider" />
                    {BUILDER_ICONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-label={`Icon ${item}`}
                        className={`icon-pick ${icon === item ? "on" : ""}`}
                        onClick={() => setIcon(item)}
                      >
                        <Icon name={item} size={13} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <aside className="manifest-preview">
                <b>nexus.module.yaml</b>
                <pre>
                  {buildManifest({
                    name,
                    description,
                    kind,
                    parent,
                    widgets,
                    permissions,
                  })}
                </pre>
                <small>
                  Manifest is validated live. Publishing adds the package to the
                  local module catalog.
                </small>
              </aside>
            </>
          ) : (
            <>
              <div className="sdk-docs">
                <section>
                  <h3>1 · Scaffold with the CLI</h3>
                  <pre className="cli-block">
                    {cliCommands.map((line) => (
                      <span key={line}>{`$ ${line}\n`}</span>
                    ))}
                  </pre>
                </section>
                <section>
                  <h3>2 · Declare the manifest</h3>
                  <pre>{manifestSnippet}</pre>
                </section>
                <section>
                  <h3>3 · Register widgets via the SDK</h3>
                  <p>
                    Custom modules can mount widgets on admin dashboards and
                    member workspaces through{" "}
                    <code>ctx.widgets.register()</code>, and call platform APIs
                    (<code>files</code>, <code>calendar</code>,{" "}
                    <code>notifications</code>) scoped by the permissions you
                    request.
                  </p>
                  <p>
                    Sub-modules use <code>defineSubModule(parentSlug, …)</code>{" "}
                    and may only add widgets/actions to an already installed
                    parent module.
                  </p>
                </section>
              </div>
              <div className="sdk-editor">
                <div className="editor-bar">
                  <span>src/index.ts</span>
                  <button
                    className="text-button"
                    onClick={() => setSdkCode(sdkSnippet)}
                  >
                    <Icon name="refresh" size={12} />
                    Reset template
                  </button>
                </div>
                <textarea
                  spellCheck={false}
                  value={sdkCode}
                  onChange={(event) => setSdkCode(event.target.value)}
                />
                <footer>
                  <span className="editor-status">
                    <i />
                    nexus dev · hot-reload connected to nexus-01
                  </span>
                  <button
                    className="secondary-button"
                    onClick={() => setSdkCode(sdkSnippet)}
                  >
                    <Icon name="check" size={12} />
                    Validate build
                  </button>
                </footer>
              </div>
            </>
          )}
        </div>

        <footer className="modal-foot">
          <small>
            Published packages go to the local module catalog and can then be
            downloaded and deployed to the workspace.
          </small>
          <div>
            <button className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button
              className="install-button"
              disabled={!canPublish}
              onClick={doPublish}
            >
              <Icon name="upload" size={13} />
              Publish to local catalog
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}

function LocalCatalog({
  entries,

  notify,

  onAddToStore,

  onDeploy,
}: {
  entries: CatalogEntry[]

  notify: (message: string) => void

  onAddToStore: (id: string) => void

  onDeploy: (id: string) => void
}) {
  const [filter, setFilter] = useState<"All" | "Module" | "Sub-module">("All")

  const visible = entries.filter(
    (entry) => filter === "All" || entry.kind === filter,
  )

  return (
    <section className="catalog-list">
      {visible.map((entry) => (
        <article className="catalog-row" key={entry.id}>
          <span className={`app-icon large ${entry.color}`}>
            <Icon name={entry.icon} size={22} />
          </span>
          <div className="catalog-copy">
            <b>
              {entry.name}
              <small>v{entry.version}</small>
              {entry.kind === "Sub-module" && <em>↳ extends {entry.parent}</em>}
            </b>
            <p>{entry.description}</p>
            <div className="catalog-tags">
              <code>{entry.slug}</code>
              {entry.widgets.map((slot) => (
                <span key={slot} className="tag-chip">
                  <Icon name="grid" size={10} />
                  {slot} widget
                </span>
              ))}
              {entry.permissions.map((permission) => (
                <span className="tag-chip mono" key={permission}>
                  {permission}
                </span>
              ))}
            </div>
          </div>
          <div className="catalog-meta">
            <span className={`status-label ${statusClass(entry.status)}`}>
              <i />
              {entry.status}
            </span>
            <small>
              {entry.size} · {entry.downloads} installs
            </small>
            <small>
              by {entry.author} · {entry.updatedAt}
            </small>
          </div>
          <div className="catalog-actions">
            <button
              className="secondary-button"
              onClick={() => notify(`Downloading ${entry.name}.nxpkg…`)}
            >
              <Icon name="download" size={12} />
              Download
            </button>
            {entry.status !== "Deployed" && (
              <button
                className="secondary-button"
                onClick={() => onAddToStore(entry.id)}
              >
                <Icon name="cloud" size={12} />
                Add to store
              </button>
            )}
            <button
              className="install-button"
              disabled={entry.status === "Deployed"}
              onClick={() => onDeploy(entry.id)}
            >
              <Icon name="rocket" size={12} />
              {entry.status === "Deployed" ? "Deployed" : "Deploy"}
            </button>
          </div>
        </article>
      ))}
      {visible.length === 0 && (
        <div className="empty-notifications">
          <Icon name="puzzle" size={24} />
          <b>Catalog is empty</b>
          <p>Create a module with the builder and it will appear here.</p>
        </div>
      )}
      <div className="filter-pills catalog-filter">
        {(["All", "Module", "Sub-module"] as const).map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item === "All" ? "All packages" : `${item}s`}
          </button>
        ))}
      </div>
    </section>
  )
}

function ModuleBuilder({
  catalog,

  notify,

  onPublish,

  navigate,

  creating,

  setCreating,
}: {
  catalog: CatalogEntry[]

  notify: (message: string) => void

  onPublish: (entry: CatalogEntry) => void

  navigate: (screen: Screen) => void

  creating: boolean

  setCreating: (value: boolean) => void
}) {
  const templates = [
    {
      name: "Empty module",

      icon: "puzzle" as IconName,

      color: "blue" as ModuleColor,

      text: "Minimal manifest + SDK entrypoint. Start from scratch.",
    },

    {
      name: "Dashboard widget",

      icon: "grid" as IconName,

      color: "violet" as ModuleColor,

      text: "Pre-wired admin.dashboard slot with data-fetch example.",
    },

    {
      name: "Data connector",

      icon: "cloud" as IconName,

      color: "cyan" as ModuleColor,

      text: "Reads external feeds and exposes them through the Nexus API.",
    },

    {
      name: "Sub-module add-on",

      icon: "blocks" as IconName,

      color: "orange" as ModuleColor,

      text: "Extends an installed module with extra widgets and actions.",
    },
  ]

  const openTemplate = (template: typeof templates[number]) => {
    setCreating(true)

    notify(`Prefilled builder from “${template.name}”`)
  }

  return (
    <>
      <PageHeading
        eyebrow="Developer"
        title="Module builder"
        description="Create custom modules and sub-modules — quick manifest build or full SDK/API development. Published packages land in the local module catalog."
        action={
          <button className="install-button" onClick={() => setCreating(true)}>
            <Icon name="plus" size={13} />
            New module
          </button>
        }
      />
      <section className="template-grid">
        {templates.map((template) => (
          <article className="store-card" key={template.name}>
            <div className="store-card-head">
              <span className={`app-icon large ${template.color}`}>
                <Icon name={template.icon} size={22} />
              </span>
            </div>
            <small>Template</small>
            <h3>{template.name}</h3>
            <p>{template.text}</p>
            <button onClick={() => openTemplate(template)}>Use template</button>
          </article>
        ))}
      </section>
      <div className="section-title">
        <div>
          <h2>Local module catalog</h2>
          <p>
            {catalog.length} package{catalog.length === 1 ? "" : "s"} ·
            download, deploy or expose to the workspace store
          </p>
        </div>
        <button className="text-button" onClick={() => navigate("Store")}>
          Open module store <Icon name="chevron" size={13} />
        </button>
      </div>
      <LocalCatalog
        entries={catalog}
        notify={notify}
        onAddToStore={() =>
          notify("Already in the store — manage it under Local Catalog")
        }
        onDeploy={() => undefined}
      />
      {creating && (
        <CreateModuleModal
          onClose={() => setCreating(false)}
          publish={(entry) => {
            setCreating(false)

            onPublish(entry)
          }}
        />
      )}
    </>
  )
}

function Workspace({
  notify,

  navigate,
}: {
  notify: (message: string) => void

  navigate: (screen: Screen) => void
}) {
  return (
    <>
      <PageHeading
        eyebrow="My workspace"
        title="Good morning, Alex"
        description="Everything you need for a productive day."
        action={
          <button
            className="secondary-button"
            onClick={() => notify("Workspace refreshed")}
          >
            <Icon name="refresh" size={14} />
            Refresh
          </button>
        }
      />

      <section className="workspace-hero">
        <div>
          <span className="hero-kicker">
            <i />
            All services available
          </span>
          <h2>
            Your tools.
            <br />
            One private workspace.
          </h2>
          <p>Securely access the modules assigned to you by Northstar Labs.</p>
        </div>
        <div className="hero-orbit">
          <span className="hero-center">
            <Icon name="apps" size={27} />
          </span>
          {modules.map((module, index) => (
            <span
              className={`orbit-module orbit-${index + 1} ${module.color}`}
              key={module.name}
            >
              <Icon name={module.icon} size={17} />
            </span>
          ))}
        </div>
      </section>

      <div className="section-title">
        <div>
          <h2>Quick access</h2>
          <p>Your assigned modules</p>
        </div>
        <button className="text-button" onClick={() => navigate("Modules")}>
          View all modules <Icon name="chevron" size={13} />
        </button>
      </div>
      <section className="user-module-grid">
        {modules.map((module) => (
          <article className="user-module-card" key={module.name}>
            <div className="module-card-top">
              <span className={`app-icon ${module.color}`}>
                <Icon name={module.icon} size={21} />
              </span>
              <span
                className={`module-state ${
                  module.status === "Online" ? "online" : "syncing"
                }`}
              >
                <i />
                {module.status}
              </span>
            </div>
            <h3>{module.name}</h3>
            <p>{module.description}</p>
            <div className="user-module-footer">
              <span>{module.meta}</span>
              <button onClick={() => notify(`${module.name} opened`)}>
                {module.action}
                <Icon name="chevron" size={12} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <section className="workspace-columns">
        <article className="panel today-panel">
          <div className="panel-header">
            <div>
              <h2>Today</h2>
              <p>Thursday, May 22</p>
            </div>
            <button className="icon-button">
              <Icon name="more" />
            </button>
          </div>
          <div className="agenda-item">
            <time>09:30</time>
            <i className="blue-line" />
            <div>
              <b>Weekly product sync</b>
              <small>Video call · 45 min</small>
            </div>
            <span>Join</span>
          </div>
          <div className="agenda-item">
            <time>13:00</time>
            <i className="violet-line" />
            <div>
              <b>Design review</b>
              <small>Studio channel · 1 hour</small>
            </div>
            <span>Open</span>
          </div>
          <div className="agenda-item">
            <time>16:30</time>
            <i className="cyan-line" />
            <div>
              <b>Client handoff</b>
              <small>Project Atlas · 30 min</small>
            </div>
            <span>Open</span>
          </div>
        </article>
        <article className="panel usage-summary">
          <div className="panel-header">
            <div>
              <h2>Usage</h2>
              <p>Your current allowances</p>
            </div>
            <button className="text-button" onClick={() => navigate("Profile")}>
              Details
            </button>
          </div>
          <div className="usage-ring-row">
            <div className="usage-ring">
              <div>
                <b>42%</b>
                <small>Storage</small>
              </div>
            </div>
            <div className="usage-copy">
              <b>8.4 GB of 20 GB</b>
              <span>11.6 GB available</span>
            </div>
          </div>
          <div className="quota-row">
            <span>
              <Icon name="mail" size={14} />
              Email quota
            </span>
            <b>2.1 / 5 GB</b>
          </div>
          <div className="quota-row">
            <span>
              <Icon name="monitor" size={14} />
              Active sessions
            </span>
            <b>3 devices</b>
          </div>
        </article>
      </section>
    </>
  )
}

function MyModules({
  notify,

  catalog,
}: {
  notify: (message: string) => void

  catalog: CatalogEntry[]
}) {
  const deployed = catalog.filter((entry) => entry.status === "Deployed")

  return (
    <>
      <PageHeading
        eyebrow="Assigned access"
        title="My modules"
        description="Tools your workspace administrator has enabled for your account."
      />
      <div className="access-notice">
        <Icon name="lock" size={16} />
        <div>
          <b>Managed by your organization</b>
          <p>
            Module access and permissions are controlled by a Northstar Labs
            administrator.
          </p>
        </div>
        <button onClick={() => notify("Access request sent")}>
          Request access
        </button>
      </div>
      <section className="module-list">
        {modules.map((module, index) => (
          <article key={module.name}>
            <span className={`app-icon large ${module.color}`}>
              <Icon name={module.icon} size={24} />
            </span>
            <div className="module-list-copy">
              <h3>{module.name}</h3>
              <p>{module.description}</p>
            </div>
            <span
              className={`module-state ${
                module.status === "Online" ? "online" : "syncing"
              }`}
            >
              <i />
              {module.status}
            </span>
            <div className="module-permission">
              <small>Access</small>
              <b>{index === 1 ? "Read & write" : "Standard"}</b>
            </div>
            <button
              className="secondary-button"
              onClick={() => notify(`${module.name} opened`)}
            >
              Open <Icon name="chevron" size={12} />
            </button>
          </article>
        ))}
        {deployed.map((entry) => (
          <article key={entry.id}>
            <span className={`app-icon large ${entry.color}`}>
              <Icon name={entry.icon} size={24} />
            </span>
            <div className="module-list-copy">
              <h3>
                {entry.name}
                <span className="custom-tag">
                  <Icon name="puzzle" size={9} />
                  Custom
                </span>
              </h3>
              <p>{entry.description}</p>
              {entry.widgets.includes("Member workspace") && (
                <div className="submodule-chips">
                  {catalog

                    .filter(
                      (child) =>
                        child.kind === "Sub-module" &&
                        child.parent === entry.name &&
                        child.status === "Deployed",
                    )

                    .map((child) => (
                      <button
                        key={child.id}
                        className="submodule-chip"
                        onClick={() => notify(`${child.name} opened`)}
                      >
                        <Icon name="blocks" size={10} />
                        {child.name}
                      </button>
                    ))}
                </div>
              )}
            </div>
            <span className="module-state online">
              <i />
              Deployed
            </span>
            <div className="module-permission">
              <small>Source</small>
              <b>Local catalog</b>
            </div>
            <button
              className="secondary-button"
              onClick={() => notify(`${entry.name} opened`)}
            >
              Open <Icon name="chevron" size={12} />
            </button>
          </article>
        ))}
      </section>
      <section className="panel recent-module-panel">
        <div className="panel-header">
          <div>
            <h2>Recent module activity</h2>
            <p>Your latest actions across assigned tools</p>
          </div>
        </div>
        <div className="activity-row">
          <span className="event-icon info">
            <Icon name="files" size={14} />
          </span>
          <div>
            <b>Opened Q3 Campaign Brief.pdf</b>
            <small>Files · Shared / Marketing</small>
          </div>
          <time>12 min ago</time>
        </div>
        <div className="activity-row">
          <span className="event-icon success">
            <Icon name="mail" size={14} />
          </span>
          <div>
            <b>Sent message to design@northstar.dev</b>
            <small>Mail · Project Atlas</small>
          </div>
          <time>42 min ago</time>
        </div>
        <div className="activity-row">
          <span className="event-icon violet-event">
            <Icon name="chat" size={14} />
          </span>
          <div>
            <b>Posted in #product-design</b>
            <small>Chat · 3 replies</small>
          </div>
          <time>1 hr ago</time>
        </div>
      </section>
    </>
  )
}

type NotificationItem = typeof ownerNotifications[number]

const notificationPrefDefaults: Record<string, boolean> = {
  modules: true,

  members: true,

  billing: true,

  security: true,

  product: false,

  emailDigest: true,
}

function NotificationSettingsModal({
  onClose,

  notify,
}: {
  onClose: () => void

  notify: (message: string) => void
}) {
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() =>
    readStored("nexus-notification-prefs", notificationPrefDefaults),
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  useEffect(() => {
    writeStored("nexus-notification-prefs", prefs)
  }, [prefs])

  const rows: { key: string; title: string; text: string }[] = [
    { key: "modules", title: "Module activity", text: "Installs, updates and failures." },
    { key: "members", title: "Member changes", text: "Invites, role changes and removals." },
    { key: "billing", title: "Billing", text: "Invoices, plan changes and limits." },
    { key: "security", title: "Security alerts", text: "Suspicious logins and 2FA events." },
    { key: "product", title: "Product updates", text: "New features and release notes." },
    { key: "emailDigest", title: "Weekly email digest", text: "A summary every Monday morning." },
  ]

  const toggle = (key: string, title: string) => {
    const next = !prefs[key]
    setPrefs((current) => ({ ...current, [key]: next }))
    notify(`${title} ${next ? "enabled" : "disabled"}`)
  }

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div
        className="modal narrow"
        role="dialog"
        aria-label="Notification settings"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <span className="stat-icon">
            <Icon name="bell" size={16} />
          </span>
          <div>
            <h2>Notification settings</h2>
            <p>Choose what lands in your inbox.</p>
          </div>
          <button className="icon-button" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={15} />
          </button>
        </div>
        <div className="modal-body">
          {rows.map((row) => (
            <div className="toggle-row compact" key={row.key}>
              <div>
                <b>{row.title}</b>
                <p>{row.text}</p>
              </div>
              <button
                className={`toggle ${prefs[row.key] ? "on" : ""}`}
                aria-pressed={prefs[row.key]}
                onClick={() => toggle(row.key, row.title)}
              >
                <span />
              </button>
            </div>
          ))}
        </div>
        <div className="modal-foot">
          <button
            className="secondary-button"
            onClick={() => {
              setPrefs(notificationPrefDefaults)
              notify("Notification settings reset")
            }}
          >
            Reset
          </button>
          <button className="primary-button" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

function Notifications({
  notify,

  role,

  readIds,

  markRead,
}: {
  notify: (message: string) => void

  role: Role

  readIds: number[]

  markRead: (ids: number[]) => void
}) {
  const [filter, setFilter] = useState("All")

  const [notifSettings, setNotifSettings] = useState(false)

  const items =
    role === "owner"
      ? ownerNotifications
      : role === "developer"
        ? developerNotifications
        : notifications

  const visible = items.filter(
    (item) =>
      filter === "All" ||
      (filter === "Unread" && item.unread && !readIds.includes(item.id)),
  )

  const unreadCount = items.filter(
    (item) => item.unread && !readIds.includes(item.id),
  ).length

  return (
    <>
      <PageHeading
        eyebrow="Inbox"
        title="Notifications"
        description={
          role === "owner"
            ? "Updates from workspace modules, members, and billing."
            : role === "developer"
              ? "Builds, catalog reviews, and SDK updates for your modules."
              : "Updates from your modules, team, and account."
        }
        action={
          <button
            className="secondary-button"
            onClick={() => {
              markRead(items.map((item) => item.id))

              notify("All notifications marked as read")
            }}
          >
            <Icon name="check" size={14} />
            Mark all read
          </button>
        }
      />
      <section className="panel notification-panel">
        <div className="notification-toolbar">
          <div>
            {["All", "Unread"].map((item) => (
              <button
                className={filter === item ? "active" : ""}
                key={item}
                onClick={() => setFilter(item)}
              >
                {item}
                {item === "Unread" && <span>{unreadCount}</span>}
              </button>
            ))}
          </div>
          <button
            className="icon-button"
            aria-label="Notification settings"
            onClick={() => setNotifSettings(true)}
          >
            <Icon name="settings" size={15} />
          </button>
        </div>
        <div className="notification-list">
          {visible.map((item) => {
            const unread = item.unread && !readIds.includes(item.id)

            return (
              <button
                className={unread ? "unread" : ""}
                key={item.id}
                onClick={() => markRead([...readIds, item.id])}
              >
                <span className={`notification-kind ${item.kind}`}>
                  <Icon name={item.icon} size={17} />
                </span>
                <div>
                  <b>{item.title}</b>
                  <p>{item.text}</p>
                  <small>
                    <Icon name="clock" size={11} />
                    {item.time}
                  </small>
                </div>
                {unread && <i className="unread-dot" />}
                <Icon name="chevron" size={14} />
              </button>
            )
          })}
          {visible.length === 0 && (
            <div className="empty-notifications">
              <Icon name="check" size={24} />
              <b>You’re all caught up</b>
              <p>There are no unread notifications.</p>
            </div>
          )}
        </div>
      </section>
      {notifSettings && (
        <NotificationSettingsModal
          onClose={() => setNotifSettings(false)}
          notify={notify}
        />
      )}
    </>
  )
}

function NotificationsPopover({
  items,

  readIds,

  markRead,

  markAllRead,

  notify,

  onClose,

  openFull,
}: {
  items: NotificationItem[]

  readIds: number[]

  markRead: (ids: number[]) => void

  markAllRead: () => void

  notify: (message: string) => void

  onClose: () => void

  openFull: () => void
}) {
  const [filter, setFilter] = useState<"All" | "Unread">("All")

  const [notifSettings, setNotifSettings] = useState(false)

  const visible = items.filter(
    (item) => filter === "All" || (item.unread && !readIds.includes(item.id)),
  )

  const unreadCount = items.filter(
    (item) => item.unread && !readIds.includes(item.id),
  ).length

  return (
    <>
      <button
        className="notif-scrim"
        aria-label="Close notifications"
        onClick={onClose}
      />
      <div className="notif-popover" role="dialog" aria-label="Notifications">
        <header className="notif-popover-head">
          <b>
            Notifications
            {unreadCount > 0 && <span>{unreadCount} new</span>}
          </b>
          <div className="notif-filter">
            {(["All", "Unread"] as const).map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            className="icon-button"
            aria-label="Notification settings"
            onClick={() => setNotifSettings(true)}
          >
            <Icon name="settings" size={13} />
          </button>
        </header>
        <div className="notif-popover-list">
          {visible.slice(0, 6).map((item) => {
            const unread = item.unread && !readIds.includes(item.id)

            return (
              <button
                key={item.id}
                className={`notif-row ${unread ? "unread" : ""}`}
                onClick={() => markRead([...readIds, item.id])}
              >
                <span className={`notification-kind ${item.kind}`}>
                  <Icon name={item.icon} size={14} />
                </span>
                <div>
                  <b>{item.title}</b>
                  <p>{item.text}</p>
                  <small>
                    <Icon name="clock" size={10} />
                    {item.time}
                  </small>
                </div>
                {unread && <i className="unread-dot" />}
              </button>
            )
          })}
          {visible.length === 0 && (
            <div className="notif-empty">
              <Icon name="check" size={20} />
              <b>You’re all caught up</b>
              <p>New alerts from your modules will show here.</p>
            </div>
          )}
        </div>
        <footer className="notif-popover-foot">
          <button onClick={markAllRead}>
            <Icon name="check" size={12} />
            Mark all read
          </button>
          <button className="primary-link" onClick={openFull}>
            View all notifications <Icon name="chevron" size={11} />
          </button>
        </footer>
      </div>
      {notifSettings && (
        <NotificationSettingsModal
          onClose={() => setNotifSettings(false)}
          notify={notify}
        />
      )}
    </>
  )
}

function SearchPalette({
  query,

  setQuery,

  results,

  onSelect,

  onClose,
}: {
  query: string

  setQuery: (value: string) => void

  results: SearchResult[]

  onSelect: (result: SearchResult) => void

  onClose: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  useEffect(() => {
    setActiveIndex(0)
  }, [query, results.length])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown") {
        event.preventDefault()
        if (results.length > 0) {
          setActiveIndex((index) => Math.min(index + 1, results.length - 1))
        }
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        setActiveIndex((index) => Math.max(index - 1, 0))
      } else if (event.key === "Enter" && results[activeIndex]) {
        event.preventDefault()
        onSelect(results[activeIndex])
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [activeIndex, onSelect, results])

  return (
    <div className="modal-scrim search-scrim" onMouseDown={onClose}>
      <section
        className="search-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search workspace"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <label className="search-palette-input">
          <Icon name="search" size={17} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search modules, pages and workspace tools..."
          />
          <kbd>ESC</kbd>
        </label>
        <div className="search-results">
          {results.length > 0 ? (
            results.map((result, index) => (
              <button
                className="search-result"
                key={`${result.screen}-${result.label}`}
                aria-selected={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => onSelect(result)}
              >
                <span className="search-result-icon">
                  <Icon name={result.icon} size={15} />
                </span>
                <span>
                  <b>{result.label}</b>
                  <small>{result.description}</small>
                </span>
                <Icon name="chevron" size={13} />
              </button>
            ))
          ) : (
            <div className="search-empty">
              <Icon name="search" size={22} />
              <b>No matching workspace items</b>
              <small>Try a module name, page, or catalog entry.</small>
            </div>
          )}
        </div>
        <footer className="search-palette-foot">
          <span>
            <kbd>↑↓</kbd> Navigate
          </span>
          <span>
            <kbd>↵</kbd> Open
          </span>
          <span>
            <kbd>ESC</kbd> Close
          </span>
        </footer>
      </section>
    </div>
  )
}

function Profile({
  notify,
  role,
}: {
  notify: (message: string) => void
  role: Role
}) {
  const [tab, setTab] = useState("Profile")

  const [twoFactor, setTwoFactor] = useState(false)

  const [loginAlerts, setLoginAlerts] = useState(true)

  const [recoveryCodes, setRecoveryCodes] = useState(false)

  const [sessions, setSessions] = useState([
    {
      id: 1,
      device: "MacBook Pro · Chrome",
      icon: "monitor" as IconName,
      place: "Berlin, Germany",
      time: "Active now",
      current: true,
    },

    {
      id: 2,
      device: "iPhone 15 · Safari",
      icon: "phone" as IconName,
      place: "Berlin, Germany",
      time: "2 hours ago",
      current: false,
    },

    {
      id: 3,
      device: "Office PC · Edge",
      icon: "monitor" as IconName,
      place: "Munich, Germany",
      time: "Yesterday, 18:40",
      current: false,
    },

    {
      id: 4,
      device: "iPad Air · NEXUS app",
      icon: "globe" as IconName,
      place: "Lisbon, Portugal",
      time: "May 12 · unrecognised location",
      current: false,
      suspicious: true,
    },
  ])

  const revokeSession = (id: number) => {
    setSessions((current) => current.filter((session) => session.id !== id))

    notify("Session revoked — the device was signed out")
  }

  const signOutOthers = () => {
    setSessions((current) => current.filter((session) => session.current))

    notify("Signed out of all other sessions")
  }

  const account = demoAccounts[role]

  const [first, ...rest] = account.name.split(" ")

  const [firstName, setFirstName] = useState(first)
  const [lastName, setLastName] = useState(rest.join(" "))
  const [jobTitle, setJobTitle] = useState(account.jobTitle)

  return (
    <>
      <PageHeading
        eyebrow="Personal settings"
        title="Profile & settings"
        description="Manage your personal information, security, and active sessions."
      />
      <div className="profile-layout">
        <aside className="profile-summary panel">
          <span className={`large-avatar${role === "owner" ? " violet" : ""}`}>
            {account.initials}
            <i />
          </span>
          <h2>
            {firstName} {lastName}
          </h2>
          <p>{jobTitle}</p>
          <small>{account.email}</small>
          <span className="member-pill">
            <Icon
              name={
                role === "member"
                  ? "user"
                  : role === "developer"
                    ? "code"
                    : "shield"
              }
              size={12}
            />
            {role === "owner"
              ? "Owner · full access"
              : role === "developer"
                ? "Developer · build access"
                : "Team member"}
          </span>
          <div className="profile-meta">
            <div>
              <span>Member since</span>
              <b>{account.memberSince}</b>
            </div>
            <div>
              <span>
                {role === "member" ? "Assigned modules" : "Modules managed"}
              </span>
              <b>{account.moduleCount}</b>
            </div>
            <div>
              <span>Last active</span>
              <b>Now</b>
            </div>
          </div>
        </aside>
        <div className="profile-content">
          <div className="profile-tabs">
            {["Profile", "Security", "Sessions"].map((item) => (
              <button
                className={tab === item ? "active" : ""}
                key={item}
                onClick={() => setTab(item)}
              >
                {item}
              </button>
            ))}
          </div>
          {tab === "Profile" && (
            <section className="panel profile-form">
              <div className="settings-title">
                <div>
                  <h2>Personal information</h2>
                  <p>Update your name and contact details.</p>
                </div>
              </div>
              <div className="form-grid">
                <label>
                  <span>First name</span>
                  <input
                    onChange={(event) => setFirstName(event.target.value)}
                    value={firstName}
                  />
                </label>
                <label>
                  <span>Last name</span>
                  <input
                    onChange={(event) => setLastName(event.target.value)}
                    value={lastName}
                  />
                </label>
                <label className="full">
                  <span>Email address</span>
                  <input defaultValue={account.email} disabled />
                  <small>
                    {role === "owner"
                      ? "Workspace owners can change this in billing settings."
                      : "Contact an administrator to change your email."}
                  </small>
                </label>
                <label className="full">
                  <span>Job title</span>
                  <input
                    onChange={(event) => setJobTitle(event.target.value)}
                    value={jobTitle}
                  />
                </label>
              </div>
              <div className="form-actions">
                <button
                  className="primary-button"
                  onClick={() => notify("Profile changes saved")}
                >
                  Save changes
                </button>
              </div>
            </section>
          )}
          {tab === "Security" && (
            <div className="security-stack">
              <section className="panel security-card">
                <span className="security-icon">
                  <Icon name="key" />
                </span>
                <div>
                  <h2>Password</h2>
                  <p>
                    Last changed 84 days ago. We recommend updating it
                    regularly.
                  </p>
                </div>
                <button
                  className="secondary-button"
                  onClick={() => notify("Password change form opened")}
                >
                  Change password
                </button>
              </section>
              <section className="panel security-card">
                <span className="security-icon">
                  <Icon name="shield" />
                </span>
                <div>
                  <h2>Two-factor authentication</h2>
                  <p>
                    Add an extra layer of security using an authenticator app.
                  </p>
                  <span
                    className={
                      twoFactor ? "secure-status enabled" : "secure-status"
                    }
                  >
                    <i />
                    {twoFactor
                      ? "Enabled · TOTP app configured"
                      : "Not enabled"}
                  </span>
                </div>
                <button
                  className={twoFactor ? "secondary-button" : "primary-button"}
                  onClick={() => {
                    setTwoFactor(!twoFactor)

                    if (!twoFactor) {
                      notify(
                        "Scan the QR code in your authenticator app to finish 2FA setup",
                      )
                    } else {
                      setRecoveryCodes(false)

                      notify("Two-factor authentication disabled")
                    }
                  }}
                >
                  {twoFactor ? "Turn off" : "Set up 2FA"}
                </button>
              </section>
              {twoFactor && (
                <section className="panel twofa-panel">
                  <div className="settings-title">
                    <div>
                      <h2>Finish securing your account</h2>
                      <p>Extras unlocked once 2FA is on.</p>
                    </div>
                  </div>
                  <div className="twofa-row">
                    <div>
                      <b>Authenticator app</b>
                      <small>Google Authenticator ·•• 7F3A</small>
                    </div>
                    <button
                      className="text-button"
                      onClick={() =>
                        notify("QR code and setup key shown again")
                      }
                    >
                      Re-enrol device
                    </button>
                  </div>
                  <div className="twofa-row">
                    <div>
                      <b>Recovery codes</b>
                      <small>
                        {recoveryCodes
                          ? "8 single-use codes generated"
                          : "Generate backup codes in case you lose your phone"}
                      </small>
                    </div>
                    <button
                      className={
                        recoveryCodes ? "text-button" : "secondary-button"
                      }
                      onClick={() => {
                        setRecoveryCodes(true)

                        notify(
                          recoveryCodes
                            ? "New recovery codes generated — old ones are invalid"
                            : "Recovery codes generated — store them somewhere safe",
                        )
                      }}
                    >
                      {recoveryCodes ? "Regenerate codes" : "Generate codes"}
                    </button>
                  </div>
                  <div className="twofa-row">
                    <div>
                      <b>Alerts on new sign-in</b>
                      <small>
                        Email me whenever a device signs in without 2FA
                      </small>
                    </div>
                    <button
                      className={`toggle ${loginAlerts ? "on" : ""}`}
                      aria-pressed={loginAlerts}
                      onClick={() => {
                        setLoginAlerts(!loginAlerts)

                        notify(
                          loginAlerts
                            ? "New sign-in alerts turned off"
                            : "New sign-in alerts turned on",
                        )
                      }}
                    >
                      <span />
                    </button>
                  </div>
                </section>
              )}
              <section className="panel security-card">
                <span className="security-icon">
                  <Icon name="globe" />
                </span>
                <div>
                  <h2>Passkeys &amp; devices</h2>
                  <p>Sign in without a password using a saved passkey.</p>
                </div>
                <button
                  className="secondary-button"
                  onClick={() =>
                    notify("Passkey creation started — confirm with Touch ID")
                  }
                >
                  Add passkey
                </button>
              </section>
            </div>
          )}
          {tab === "Sessions" && (
            <section className="panel sessions-card">
              <div className="settings-title">
                <div>
                  <h2>Active sessions</h2>
                  <p>
                    Devices currently signed in to your account ·{" "}
                    {sessions.length} session{sessions.length === 1 ? "" : "s"}
                  </p>
                </div>
                <button className="danger-text" onClick={signOutOthers}>
                  Sign out all other sessions
                </button>
              </div>
              {sessions.map((session) => (
                <div className="session-row" key={session.id}>
                  <span className="security-icon">
                    <Icon name={session.icon} />
                  </span>
                  <div>
                    <b>{session.device}</b>
                    <p>
                      {session.place} · {session.time}
                    </p>
                    {session.suspicious && (
                      <span className="session-warning">
                        <Icon name="shield" size={10} />
                        Unrecognised location — review this activity
                      </span>
                    )}
                  </div>
                  {session.current ? (
                    <span className="current-session">
                      <i />
                      Current
                    </span>
                  ) : (
                    <button
                      className="secondary-button compact"
                      onClick={() => revokeSession(session.id)}
                    >
                      <Icon name="x" size={11} />
                      Revoke
                    </button>
                  )}
                </div>
              ))}
              {sessions.length === 1 && (
                <p className="sessions-note">
                  Only your current device remains signed in.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </>
  )
}

/* ---------- Owner (administrator) screens ---------- */

// SHDB HOME screen — port of the static shdb/index.html prototype (dark theme)

type ShdbModule = {
  icon: string

  tone: string

  name: string

  version: string

  status: string

  state: string

  desc: string

  tags: string[]
}

const shdbModules: ShdbModule[] = [
  {
    icon: "✉",

    tone: "blue",

    name: "Почта",

    version: "v1.4.2",

    status: "ЖИВОЙ",

    state: "ok",

    desc: "Корпоративная почта на своём домене: веб-клиент, алиасы, антиспам.",

    tags: ["smtp/imap", "dkim", "антиспам"],
  },

  {
    icon: "☁",

    tone: "green",

    name: "Облака",

    version: "v2.0.1",

    status: "ЖИВОЙ",

    state: "ok",

    desc: "Файловое хранилище компании: доступ по ссылкам, синхронизация папок.",

    tags: ["webdav", "квоты", "версии"],
  },

  {
    icon: "💬",

    tone: "amber",

    name: "Чаты",

    version: "v3.1.0",

    status: "ОБНОВА",

    state: "warn",

    desc: "Внутренний мессенджер: каналы по отделам, личные диалоги, webhook-боты.",

    tags: ["каналы", "личка", "боты"],
  },

  {
    icon: "📋",

    tone: "violet",

    name: "Учёт заявок",

    version: "v0.3.1",

    status: "СВОЙ",

    state: "own",

    desc: "Самописный модуль: заявки от клиентов, распределение по дежурным, отчёты.",

    tags: ["тикеты", "срочные", "отчёт"],
  },
]

function ShdbModuleCard({
  module,

  notify,

  canConfigure,
}: {
  module: ShdbModule

  notify: (message: string) => void

  canConfigure: boolean
}) {
  return (
    <div
      className={`sh-mod-card${
        module.state === "warn"
          ? " updating"
          : module.state === "own"
            ? " own"
            : ""
      }`}
    >
      <div className="sh-mod-head">
        <div className={`sh-module-icon ${module.tone}`}>{module.icon}</div>
        <div className="sh-mod-title">
          <b>{module.name}</b>
          <code>{module.version}</code>
        </div>
        <span className={`sh-badge mod-status ${module.state}`}>
          {module.status}
        </span>
      </div>
      <p className="sh-mod-desc">{module.desc}</p>
      <div className="sh-mod-tags">
        {module.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="sh-mod-foot">
        <button
          className="sh-btn sm primary"
          onClick={() => notify(`${module.name}: открытие интерфейса модуля`)}
        >
          Открыть
        </button>
        <button
          className="sh-btn sm ghost mod-gear"
          title={
            canConfigure ? "Настройка модуля" : "Настройка доступна владельцу"
          }
          onClick={() =>
            notify(
              canConfigure
                ? `${module.name}: настройки модуля (${module.version})`
                : "⛔ Настройку модуля видит только владелец",
            )
          }
        >
          ⚙
        </button>
      </div>
    </div>
  )
}

// HOME — один и тот же дашборд, но каждый видит только то, что разрешено его ролью

function ShdbHome({
  notify,

  navigate,

  role,
}: {
  notify: (message: string) => void

  navigate: (screen: Screen) => void

  role: Role
}) {
  const isOwner = role === "owner"

  const isDeveloper = role === "developer"

  const isMember = role === "member"

  // Модули, к которым у участника есть доступ (демо-назначение)

  return (
    <div className="shdb-home" data-shdb>
      {/* HEADER */}
      <div className="sh-page-head">
        <div>
          <h1>
            {isOwner
              ? "Обзор системы"
              : isDeveloper
                ? "Обзор платформы"
                : "Мой рабочий день"}
          </h1>
          <p>
            <code className="sh-inline-code">shdb.local</code> ·{" "}
            {isOwner
              ? "аптайм 42 дня · 4 модуля активно"
              : isDeveloper
                ? "аптайм 42 дня · 2 модуля в вашей ответственности"
                : `доступно ${memberAccess.length} из 4 модулей`}
          </p>
        </div>
        <div className="sh-page-actions">
          {(isOwner || isDeveloper) && (
            <button
              className="sh-btn ghost"
              onClick={() =>
                notify(
                  isOwner
                    ? "Проверка запущена: все модули, диск, бэкапы"
                    : "Проверка запущена: ваши модули (auth-core, ticketboard)",
                )
              }
            >
              ↻ Проверить всё
            </button>
          )}
          {(isOwner || isDeveloper) && (
            <button
              className="sh-btn primary"
              onClick={() => navigate("Builder")}
            >
              ⚒ Свой модуль
            </button>
          )}
          {isMember && (
            <button
              className="sh-btn primary"
              onClick={() => navigate("Notifications")}
            >
              🔔 Уведомления
            </button>
          )}
        </div>
      </div>

      {/* БЛОК АЛЕРТОВ — видят только владелец и разработчик; участник получает мягкий инфо-баннер */}
      {!isMember && (
        <div className="sh-alerts-row">
          <div className="sh-card sh-alert warn">
            <div className="sh-alert-icon">⚠</div>
            <div className="sh-alert-text">
              <b>Диск /var/data на 86%</b>
              <p>
                Чисти или расширяй. Осталось 72 ГБ — при текущем темпе место
                закончится через ~9 дней.
              </p>
            </div>
            <div className="sh-alert-actions">
              {isOwner ? (
                <button
                  className="sh-btn sm ghost"
                  onClick={() =>
                    notify("Настройки → Хранилище: очистка и ротация логов")
                  }
                >
                  Подробнее
                </button>
              ) : (
                <button
                  className="sh-btn sm ghost"
                  onClick={() =>
                    notify("Запрос на расширение диска отправлен владельцу")
                  }
                >
                  Запросить место
                </button>
              )}
            </div>
          </div>
          <div className="sh-card sh-alert err">
            <div className="sh-alert-icon">✗</div>
            <div className="sh-alert-text">
              <b>Ночной бэкап почты упал: нет места</b>
              <p>
                smtp-backup · 02:00 — ошибка записи на /var/data. Почта не
                резервировалась последнюю ночь.
              </p>
            </div>
            <div className="sh-alert-actions">
              {isOwner && (
                <button
                  className="sh-btn sm ghost"
                  onClick={() =>
                    notify("smtp-backup перезапущен в ручном режиме")
                  }
                >
                  Повторить
                </button>
              )}
              <button
                className="sh-btn sm ghost"
                onClick={() =>
                  notify("Аудит: запись syslog — ENOSPC на /var/data")
                }
              >
                Подробнее
              </button>
            </div>
          </div>
        </div>
      )}
      {isMember && (
        <div className="sh-card sh-alert info">
          <div className="sh-alert-icon">ℹ</div>
          <div className="sh-alert-text">
            <b>Чаты обновляются до v3.1.0</b>
            <p>
              Возможны краткие перерывы в течение часа. Всё остальное работает
              штатно.
            </p>
          </div>
          <div className="sh-alert-actions">
            <button
              className="sh-btn sm ghost"
              onClick={() => notify("Открыт журнал обновления модуля «Чаты»")}
            >
              Журнал
            </button>
          </div>
        </div>
      )}

      {/* СТАТИСТИКА — набор метрик зависит от роли */}
      <div className="sh-grid cols-4">
        {isOwner && (
          <>
            <div className="sh-card sh-stat">
              <div className="label">👥 Юзеры</div>
              <div className="value">
                24 <small>/ 50 мест</small>
              </div>
              <div className="foot">
                <span className="muted">за неделю</span>
                <span className="trend up">+3 новых</span>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">💾 Диск</div>
              <div className="value">
                412G <small>/ 500G</small>
              </div>
              <div className="sh-progress">
                <i className="warn" style={{ width: "86%" }} />
              </div>
              <div className="foot">
                <span>Занято 86%</span>
                <span className="trend down">требует внимания</span>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">📦 Свои модули</div>
              <div className="value">2</div>
              <div className="foot">
                <span>ticketboard, …</span>
                <a
                  className="trend flat"
                  href="#builder"
                  onClick={(event) => {
                    event.preventDefault()

                    navigate("Builder")
                  }}
                >
                  в конструктор →
                </a>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">💾 Последний бэкап</div>
              <div className="value">
                2ч <small>назад</small>
              </div>
              <div className="foot">
                <span className="sh-badge err" style={{ padding: "1px 8px" }}>
                  почта упала
                </span>
                <span className="trend flat">следующий 02:00</span>
              </div>
            </div>
          </>
        )}
        {isDeveloper && (
          <>
            <div className="sh-card sh-stat">
              <div className="label">📦 Мои модули</div>
              <div className="value">2</div>
              <div className="foot">
                <span>auth-core, ticketboard</span>
                <a
                  className="trend flat"
                  href="#builder"
                  onClick={(event) => {
                    event.preventDefault()

                    navigate("Builder")
                  }}
                >
                  в конструктор →
                </a>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">🧪 Сборки сегодня</div>
              <div className="value">
                3 <small>· 2 зелёные</small>
              </div>
              <div className="foot">
                <span>#c341 упала (lint)</span>
                <span className="trend down">починить</span>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">⏱ Тестовый стенд</div>
              <div className="value">
                up <small>staging</small>
              </div>
              <div className="sh-progress">
                <i className="ok" style={{ width: "100%" }} />
              </div>
              <div className="foot">
                <span>SSH-доступ активен</span>
                <span className="trend up">стабильно</span>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">🔔 Запросы к владельцу</div>
              <div className="value">1</div>
              <div className="foot">
                <span>расширить диск под билды</span>
                <span className="trend flat">в ожидании</span>
              </div>
            </div>
          </>
        )}
        {isMember && (
          <>
            <div className="sh-card sh-stat">
              <div className="label">🧩 Мне доступно</div>
              <div className="value">
                3 <small>модуля</small>
              </div>
              <div className="foot">
                <span>Почта · Облака · Чаты</span>
                <span className="trend up">все живые</span>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">📬 Непрочитано</div>
              <div className="value">3</div>
              <div className="foot">
                <span>упоминания и события</span>
                <a
                  className="trend flat"
                  href="#notifications"
                  onClick={(event) => {
                    event.preventDefault()

                    navigate("Notifications")
                  }}
                >
                  открыть →
                </a>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">📂 Моё хранилище</div>
              <div className="value">
                8.2G <small>/ 20G</small>
              </div>
              <div className="sh-progress">
                <i className="ok" style={{ width: "41%" }} />
              </div>
              <div className="foot">
                <span>занято 41%</span>
                <span className="trend flat">квота в норме</span>
              </div>
            </div>
            <div className="sh-card sh-stat">
              <div className="label">📋 Мои заявки</div>
              <div className="value">
                2 <small>открытые</small>
              </div>
              <div className="foot">
                <span>1 срочная · дедлайн сегодня</span>
                <span className="trend down">не просрочена</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* СЕТКА МОДУЛЕЙ — участник видит только назначенные ему модули, без шестерёнок и установки */}
      <section className="sh-card" style={{ marginBottom: 16 }}>
        <div className="sh-card-head">
          <h2>{isMember ? "Мои модули" : "Модули"}</h2>
          {!isMember && (
            <button
              className="sh-btn sm ghost"
              onClick={() => navigate(isOwner ? "Store" : "Catalog")}
            >
              Каталог модулей →
            </button>
          )}
        </div>
        <div className="sh-card-body">
          <div className="sh-module-grid">
            {(isMember
              ? shdbModules.filter((module) =>
                  memberAccess.includes(module.name),
                )
              : shdbModules
            ).map(
              (module) => (
                <ShdbModuleCard
                  key={module.name}
                  module={module}
                  notify={notify}
                  canConfigure={!isMember}
                />
              ),
            )}
            {isMember && (
              <div
                className="sh-empty-hint"
                style={{ display: "grid", gap: 8, placeContent: "center" }}
              >
                <b>«Учёт заявок» скрыт для вашей роли</b>
                <span>
                  Модуль назначен другим отделам. Нужен доступ? Попросите
                  владельца.
                </span>
                <button
                  className="sh-btn sm ghost"
                  onClick={() =>
                    notify(
                      "Запрос доступа к модулю «Учёт заявок» отправлен владельцу",
                    )
                  }
                >
                  Запросить доступ
                </button>
              </div>
            )}
            {!isMember && (
              <button
                className="sh-mod-card add"
                onClick={() =>
                  notify("Мастер установки модуля: каталог или свой манифест")
                }
              >
                <div className="add-plus">+</div>
                <b>Установить модуль</b>
                <span className="muted small">
                  {isOwner
                    ? "из каталога или свой манифест"
                    : "из каталога (публикация — через владельца)"}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* БЫСТРЫЕ ДЕЙСТВИЯ — только разрешённые ролью */}
      <section className="sh-card quick-card">
        <div className="sh-quick-actions">
          {isOwner && (
            <>
              <button
                className="sh-btn"
                onClick={() => notify("Пользователи → форма приглашения юзера")}
              >
                + Добавить юзера
              </button>
              <button
                className="sh-btn"
                onClick={() => notify("Мастер установки модуля запущен")}
              >
                + Установить модуль
              </button>
              <button
                className="sh-btn"
                onClick={() =>
                  notify(
                    "Ручной бэкап всех модулей выполнен (кроме почты — см. алерт)",
                  )
                }
              >
                ↻ Бэкап
              </button>
            </>
          )}
          {isDeveloper && (
            <>
              <button
                className="sh-btn"
                onClick={() => notify("Конструктор: новый манифест модуля")}
              >
                ⚒ Новый модуль
              </button>
              <button
                className="sh-btn"
                onClick={() => notify("Сборка auth-core запущена на staging")}
              >
                🧪 Собрать auth-core
              </button>
              <button
                className="sh-btn"
                onClick={() =>
                  notify("Запрос владельцу: перезапустить прод-контейнер почты")
                }
              >
                ✉ Запросить рестарт почты
              </button>
            </>
          )}
          {isMember && (
            <>
              <button
                className="sh-btn"
                onClick={() =>
                  notify("Почта: открыт входящий ящик alex@northstar.dev")
                }
              >
                ✉ Перейти в почту
              </button>
              <button
                className="sh-btn"
                onClick={() => notify("Облака: мои файлы (8.2G из 20G)")}
              >
                ☁ Мои файлы
              </button>
              <button
                className="sh-btn"
                onClick={() =>
                  notify("Профиль → Безопасность: управление сессиями")
                }
              >
                🔐 Мои сессии
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

// ── Экран «Бэкапы» — роли видят разный набор строк и действий ────────

const backupRows: BackupRecord[] = [
  {
    module: "✉ Почта",
    last: "—",
    size: "—",
    schedule: "03:00",
    status: "failed",
    ownerOnly: false,
  },

  {
    module: "☁ Облака",
    last: "02:14",
    size: "38G",
    schedule: "03:00",
    status: "ok" as const,
    ownerOnly: false,
  },

  {
    module: "💬 Чаты",
    last: "02:31",
    size: "2.1G",
    schedule: "03:00",
    status: "ok" as const,
    ownerOnly: false,
  },

  {
    module: "📋 Учёт заявок",
    last: "02:40",
    size: "12M",
    schedule: "03:00",
    status: "ok" as const,
    ownerOnly: true,
  },
]

function ShdbBackups({
  notify,

  role,

  rows: backupRowsState,

  onRun,

  onRestore,
}: {
  notify: (message: string) => void

  role: Role

  rows: BackupRecord[]

  onRun: () => void

  onRestore: (module: string) => void
}) {
  const isOwner = role === "owner"

  const isDeveloper = role === "developer"

  // Участник: только модули, к которым у него доступ (демо-назначение как на Home)

  const rows = backupRowsState.filter((row) => {
    if (isOwner || isDeveloper) return true

    return memberAccess.some((name) => row.module.includes(name))
  })

  return (
    <div className="shdb-home" data-shdb>
      {/* HEADER */}
      <div className="sh-page-head">
        <div>
          <h1>Бэкапы</h1>
          <p>
            <code className="sh-inline-code">/var/backups/shdb</code> ·{" "}
            {isOwner
              ? "4 модуля в расписании · последний прогон 02:00–02:40"
              : isDeveloper
                ? "расписание управляется владельцем · read-only + повтор своих"
                : "только ваши модули · восстановление — через администратора"}
          </p>
        </div>
        <div className="sh-page-actions">
          {(isOwner || isDeveloper) && (
            <button className="sh-btn primary" onClick={onRun}>
              ↻ Бэкапнуть щас
            </button>
          )}
        </div>
      </div>

      {/* АЛЕРТ для владельца — связан с HOME */}
      {isOwner && (
        <div className="sh-alerts-row">
          <div className="sh-card sh-alert err">
            <div className="sh-alert-icon">✗</div>
            <div className="sh-alert-text">
              <b>smtp-backup упал в 02:00: ENOSPC на /var/data</b>
              <p>
                Почта не резервировалась последнюю ночь. Освободите место или
                расширьте том, затем повторите.
              </p>
            </div>
            <div className="sh-alert-actions">
              <button className="sh-btn sm ghost" onClick={onRun}>
                Повторить
              </button>
              <button
                className="sh-btn sm ghost"
                onClick={() => notify("syslog: nightly@02:00 exit=70 (ENOSPC)")}
              >
                Подробнее
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ТАБЛИЦА */}
      <section className="sh-card" style={{ marginBottom: 16 }}>
        <div className="sh-card-head">
          <h2>Расписание и состояние</h2>
          {!isOwner && (
            <span className="muted small">
              {isDeveloper ? "откат — по запросу владельца" : "просмотр"}
            </span>
          )}
        </div>
        <div className="sh-card-body flush">
          <table className="sh-table">
            <thead>
              <tr>
                <th>Модуль</th>
                <th>Последний</th>
                <th>Размер</th>
                <th>Расписание</th>
                <th>Статус</th>
                <th className="right">Действия</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const failed = row.status === "failed"

                const running = row.status === "running"

                return (
                  <tr key={row.module}>
                    <td>{row.module}</td>
                    <td>
                      <code className="sh-inline-code">{row.last}</code>
                    </td>
                    <td>
                      <code className="sh-inline-code">{row.size}</code>
                    </td>
                    <td>
                      <code className="sh-inline-code">{row.schedule}</code>
                    </td>
                    <td>
                      {failed ? (
                        <span
                          className={`sh-badge ${running ? "warn" : "err"}`}
                        >
                          <i />
                          {running ? "В ПРОЦЕССЕ" : "СДОХ"}
                        </span>
                      ) : (
                        <span className="sh-badge ok">
                          <i />
                          {row.status === "restored" ? "ВОССТАНОВЛЕН" : "ОК"}
                        </span>
                      )}
                    </td>
                    <td className="right">
                      {failed ? (
                        <button
                          className="sh-btn sm ghost"
                          disabled={!isOwner}
                          title={
                            isOwner
                              ? undefined
                              : "Повтор ночных бэкапов — только владелец"
                          }
                          onClick={() => onRun()}
                        >
                          Повторить
                        </button>
                      ) : isOwner ? (
                        <button
                          className="sh-btn sm ghost"
                          onClick={() => onRestore(row.module)}
                        >
                          Откатить
                        </button>
                      ) : (
                        <button
                          className="sh-btn sm ghost"
                          onClick={() =>
                            notify(
                              `Запрос на откат ${row.module} отправлен владельцу`,
                            )
                          }
                        >
                          Запросить откат
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ПРАВИЛО 3-2-1 */}
      <section className="sh-card rule-card">
        <div className="sh-card-body">
          <div className="rule-321">
            <div className="rule-num">3·2·1</div>
            <div>
              <b>Три копии, два носителя, одна вне площадки.</b>
              <p>
                Шифрование AES-256. Ключи — только у владельца; разработчик и
                участник работают через запросы.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function Overview({ navigate }: { navigate: (screen: Screen) => void }) {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("7d")

  const activity =
    period === "7d"
      ? [38, 52, 44, 67, 58, 76, 64]
      : period === "30d"
        ? [44, 61, 48, 72, 66, 81, 70]
        : [52, 68, 61, 78, 71, 88, 82]

  return (
    <>
      <PageHeading
        eyebrow="Administration"
        title="Workspace overview"
        description="Health, storage, and activity across all Northstar Labs modules."
      />
      <section className="stat-grid">
        <article className="stat-card">
          <span className="stat-icon">
            <Icon name="apps" size={16} />
          </span>
          <p>Modules running</p>
          <b>
            6<small>/7</small>
          </b>
          <span className="micro-label positive">+1 this week</span>
        </article>
        <article className="stat-card">
          <span className="stat-icon">
            <Icon name="user" size={16} />
          </span>
          <p>Active members</p>
          <b>
            4<small>/6</small>
          </b>
          <span className="micro-label">2 inactive</span>
        </article>
        <article className="stat-card">
          <span className="stat-icon">
            <Icon name="cloud" size={16} />
          </span>
          <p>Storage used</p>
          <b>
            41.2<small>GB</small>
          </b>
          <span className="micro-label">82% of quota</span>
        </article>
        <article className="stat-card">
          <span className="stat-icon">
            <Icon name="shield" size={16} />
          </span>
          <p>Open incidents</p>
          <b>1</b>
          <span className="micro-label">Backup degraded</span>
        </article>
      </section>
      <section className="overview-bottom metrics-widgets">
        <article className="panel activity-panel">
          <div className="panel-header">
            <div>
              <h2>Workspace activity</h2>
              <p>Module events across the selected period</p>
            </div>
            <div className="filter-pills compact-pills">
              {(["7d", "30d", "90d"] as const).map((value) => (
                <button
                  key={value}
                  className={period === value ? "active" : ""}
                  onClick={() => setPeriod(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
          <div className="metric-chart" aria-label={`Activity for ${period}`}>
            {activity.map((value, index) => (
              <span
                key={index}
                style={{ height: `${value}%` }}
                title={`${value} events`}
              />
            ))}
          </div>
          <div className="chart-labels">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </article>
        <article className="panel health-panel">
          <div className="panel-header">
            <div>
              <h2>Resource forecast</h2>
              <p>Current usage and recommended limits</p>
            </div>
          </div>
          <div className="forecast-row">
            <span>Storage</span>
            <b>82%</b>
            <div className="usage-track">
              <span style={{ width: "82%" }} />
            </div>
          </div>
          <div className="forecast-row">
            <span>Memory</span>
            <b>61%</b>
            <div className="usage-track">
              <span style={{ width: "61%" }} />
            </div>
          </div>
          <div className="forecast-row">
            <span>CPU</span>
            <b>34%</b>
            <div className="usage-track">
              <span style={{ width: "34%" }} />
            </div>
          </div>
        </article>
      </section>

      <div className="section-title">
        <div>
          <h2>Module health</h2>
          <p>Status of every module installed in the workspace</p>
        </div>
        <button className="text-button" onClick={() => navigate("Store")}>
          Manage modules <Icon name="chevron" size={13} />
        </button>
      </div>
      <section className="module-grid">
        {[...modules, ...ownerModules].map((module) => {
          const cls =
            module.status === "Online" || module.status === "Healthy"
              ? "healthy"
              : module.status === "Syncing" || module.status === "Warning"
                ? "warning"
                : "offline"

          return (
            <article className="module-card" key={module.name}>
              <div className="module-card-top">
                <span className={`app-icon ${module.color}`}>
                  <Icon name={module.icon} size={21} />
                </span>
                <span className={`status-label ${cls}`}>
                  <i />
                  {module.status}
                </span>
              </div>
              <h3>{module.name}</h3>
              <div className="module-meta">
                <span>{"version" in module ? module.version : "v28.0.4"}</span>
                <b>{"usage" in module ? module.usage : "8.4 GB"}</b>
              </div>
              <div className="metric-track">
                <span
                  style={{ width: `${"load" in module ? module.load : 45}%` }}
                />
              </div>
            </article>
          )
        })}
      </section>

      <section className="overview-bottom">
        <article className="panel activity-panel">
          <div className="panel-header">
            <div>
              <h2>Recent activity</h2>
              <p>Administrative events across the workspace</p>
            </div>
            <span className="live-pill">
              <i />
              Live
            </span>
          </div>
          <div className="activity-list">
            <div>
              <span className="event-icon warning">
                <Icon name="download" size={14} />
              </span>
              <p>
                <b>Backup snapshot exceeded its window</b>
                <small>Files · nightly job took 42 min longer</small>
              </p>
              <code>09:42</code>
            </div>
            <div>
              <span className="event-icon info">
                <Icon name="user" size={14} />
              </span>
              <p>
                <b>Elena invited Priya Nair to the workspace</b>
                <small>Members · pending acceptance</small>
              </p>
              <code>09:07</code>
            </div>
            <div>
              <span className="event-icon success">
                <Icon name="refresh" size={14} />
              </span>
              <p>
                <b>Files updated to 28.0.4</b>
                <small>Modules · rolling update finished</small>
              </p>
              <code>08:15</code>
            </div>
            <div>
              <span className="event-icon danger">
                <Icon name="lock" size={14} />
              </span>
              <p>
                <b>Tom Fischer suspended</b>
                <small>Members · sessions revoked on all devices</small>
              </p>
              <code>May 19</code>
            </div>
          </div>
        </article>
        <article className="panel health-panel">
          <div className="panel-header">
            <div>
              <h2>Server health</h2>
              <p>Northstar host · nexus-01</p>
            </div>
          </div>
          <div className="health-item">
            <div>
              <span>CPU load</span>
              <b>34%</b>
            </div>
            <div className="usage-track">
              <span style={{ width: "34%" }} />
            </div>
            <small>4 cores · avg over 15 min</small>
          </div>
          <div className="health-item">
            <div>
              <span>Memory</span>
              <b>61%</b>
            </div>
            <div className="usage-track">
              <span style={{ width: "61%" }} />
            </div>
            <small>9.8 / 16 GB available to modules</small>
          </div>
          <div className="health-item">
            <div>
              <span>Disk</span>
              <b>82%</b>
            </div>
            <div className="usage-track">
              <span style={{ width: "82%" }} />
            </div>
            <small>Consider raising the storage plan</small>
          </div>
        </article>
      </section>
    </>
  )
}

function ModuleStore({
  notify,

  catalog,
}: {
  notify: (message: string) => void

  catalog: CatalogEntry[]
}) {
  const [query, setQuery] = useState("")

  const [filter, setFilter] = useState("All")

  const [installed, setInstalled] = useState<Record<string, boolean>>(
    () =>
      readStored(
        "nexus-installed-modules",
        Object.fromEntries(storeApps.map((app) => [app.name, app.installed])),
      ),
  )

  const [installing, setInstalling] = useState<string | null>(null)

  const [sort, setSort] = useState<StoreSort>("popularity")

  useEffect(() => {
    writeStored("nexus-installed-modules", installed)
  }, [installed])

  // Custom packages published from the local catalog appear as store entries

  const customApps: StoreApp[] = catalog

    .filter(
      (entry) => entry.status === "Published" || entry.status === "Deployed",
    )

    .map((entry) => ({
      name: entry.name,

      icon: entry.icon,

      color: entry.color,

      category: entry.kind === "Sub-module" ? "Custom add-on" : "Custom",

      description: `${entry.description} Built in-house · v${entry.version}`,

      installed: true,

      custom: true,
    }))

  const allApps: StoreApp[] = [...customApps, ...storeApps]
  const isInstalled = (app: StoreApp) => installed[app.name] ?? app.installed
  const visible = allApps
    .filter(
      (app) =>
        (filter === "All" ||
          (filter === "Installed" && isInstalled(app)) ||
          (filter === "Available" && !isInstalled(app))) &&
        (app.name.toLowerCase().includes(query.toLowerCase()) ||
          app.description.toLowerCase().includes(query.toLowerCase())),
    )
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name)
      if (sort === "installed") {
        return Number(isInstalled(b)) - Number(isInstalled(a))
      }
      return (b.popularity ?? 0) - (a.popularity ?? 0)
    })

  const sortLabels: Record<StoreSort, string> = {
    popularity: "Sorted by popularity",
    name: "Sorted by name",
    installed: "Installed first",
  }

  return (
    <>
      <PageHeading
        eyebrow="Administration"
        title="Module store"
        description="Install and manage the tools available to your team."
      />
      <div className="market-toolbar">
        <div
          style={{
            display: "flex",
            gap: 14,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <label className="search-field compact">
            <Icon name="search" size={14} />
            <input
              placeholder="Search modules"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="filter-pills">
            {["All", "Installed", "Available"].map((item) => (
              <button
                className={filter === item ? "active" : ""}
                key={item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <button
          className="sort-button"
          onClick={() => {
            const order: StoreSort[] = ["popularity", "name", "installed"]
            const next = order[(order.indexOf(sort) + 1) % order.length]
            setSort(next)
            notify(sortLabels[next])
          }}
        >
          {sortLabels[sort]} <Icon name="chevron" size={12} />
        </button>
      </div>

      <section className="featured-app">
        <div>
          <span className="featured-tag">Featured</span>
          <h2>
            Video — meetings without
            <br />
            leaving your workspace.
          </h2>
          <p>
            Host calls with screen sharing and automatic recordings that are
            stored directly in Files. Available to every member once installed.
          </p>
          <button
            className="install-button"
            onClick={() => {
              setInstalled((current) => ({ ...current, Video: true }))

              notify("Video installation started")
            }}
          >
            <Icon name="download" size={13} />
            Install for team
          </button>
        </div>
        <div className="featured-visual">
          <span>
            <Icon name="monitor" size={44} />
          </span>
          <i className="orbit one" />
          <i className="orbit two" />
        </div>
      </section>

      <div className="section-title">
        <div>
          <h2>All modules</h2>
          <p>
            {visible.length} of {allApps.length} shown
          </p>
        </div>
      </div>
      <section className="store-grid">
        {visible.map((app) => (
          <article className="store-card" key={app.name}>
            <div className="store-card-head">
              <span className={`app-icon large ${app.color}`}>
                <Icon name={app.icon} size={24} />
              </span>
              {isInstalled(app) ? (
                <span className="installed">
                  <Icon name="check" size={12} />
                  Installed
                </span>
              ) : null}
            </div>
            <small>{app.category}</small>
            <h3>{app.name}</h3>
            <p>{app.description}</p>
            <button
              className={
                isInstalled(app) ? "secondary-button" : "install-button"
              }
              onClick={() => {
                if (isInstalled(app)) {
                  notify(`${app.name} opened`)
                } else {
                  setInstalling(app.name)

                  notify(`${app.name} installation started`)

                  window.setTimeout(() => {
                    setInstalled((current) => ({
                      ...current,
                      [app.name]: true,
                    }))

                    setInstalling(null)

                    notify(`${app.name} installed and ready for the team`)
                  }, 900)
                }
              }}
            >
              {installing === app.name
                ? "Installing…"
                : isInstalled(app)
                  ? "Manage"
                  : "Install"}
            </button>
          </article>
        ))}
        {visible.length === 0 && (
          <div className="empty-notifications" style={{ gridColumn: "1 / -1" }}>
            <Icon name="search" size={24} />
            <b>No modules found</b>
            <p>Try a different search term or filter.</p>
          </div>
        )}
      </section>
    </>
  )
}

function InviteMemberModal({
  onClose,

  invite,
}: {
  onClose: () => void

  invite: (member: Member) => void
}) {
  const [email, setEmail] = useState("")

  const [role, setRole] = useState<MemberRole>("Member")

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const trimmed = email.trim()

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)

  const submit = () => {
    if (!valid) return

    const local = trimmed.split("@")[0]

    const parts = local.split(/[._-]+/).filter(Boolean)

    const name =
      parts.map((part) => part[0].toUpperCase() + part.slice(1)).join(" ") ||
      local

    const initials =
      parts
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("") || trimmed[0].toUpperCase()

    const palettes = ["violet", "blue", "orange", "green", "pink"] as const

    invite({
      name,

      email: trimmed,

      initials,

      avatar: palettes[name.length % palettes.length],

      role,

      status: "invited",

      lastActive: "Invite pending",
    })
  }

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div
        className="modal narrow"
        role="dialog"
        aria-label="Invite member"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <span className="stat-icon">
            <Icon name="user" size={16} />
          </span>
          <div>
            <h2>Invite member</h2>
            <p>Send an invitation to join the Northstar Labs workspace.</p>
          </div>
          <button className="icon-button" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={15} />
          </button>
        </div>
        <div className="modal-body">
          <label className="field">
            <span>Email address</span>
            <input
              autoFocus
              placeholder="name@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && submit()}
            />
          </label>
          <label className="field">
            <span>Role</span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as MemberRole)}
            >
              <option value="Member">Member — use modules</option>
              <option value="Admin">Admin — manage modules and members</option>
            </select>
          </label>
          {trimmed.length > 0 && !valid && (
            <p className="field-error">Enter a valid email address.</p>
          )}
        </div>
        <div className="modal-foot">
          <button className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" disabled={!valid} onClick={submit}>
            Send invitation
          </button>
        </div>
      </div>
    </div>
  )
}

function Members({ notify }: { notify: (message: string) => void }) {
  const [page, setPage] = useState(0)
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<"Everyone" | "Admins" | "Members">(
    "Everyone",
  )

  const [members, setMembers] = useState<Member[]>(() =>
    readStored("nexus-members", teamMembers),
  )

  const [inviting, setInviting] = useState(false)

  const [openRole, setOpenRole] = useState<string | null>(null)

  const [openActions, setOpenActions] = useState<string | null>(null)

  useEffect(() => {
    writeStored("nexus-members", members)
  }, [members])

  useEffect(() => {
    if (openRole === null && openActions === null) return

    const close = () => {
      setOpenRole(null)
      setOpenActions(null)
    }

    window.addEventListener("click", close)

    return () => window.removeEventListener("click", close)
  }, [openRole, openActions])

  const updateMember = (email: string, patch: Partial<Member>) =>
    setMembers((current) =>
      current.map((member) =>
        member.email === email ? { ...member, ...patch } : member,
      ),
    )

  const changeRole = (member: Member, role: MemberRole) => {
    updateMember(member.email, { role })

    notify(`${member.name} is now ${role}`)
  }

  const toggleSuspend = (member: Member) => {
    const next = member.status === "suspended" ? "active" : "suspended"

    updateMember(member.email, {
      status: next,

      lastActive: next === "active" ? "Now" : member.lastActive,
    })

    notify(
      next === "suspended"
        ? `${member.name} suspended`
        : `${member.name} reactivated`,
    )
  }

  const removeMember = (member: Member) => {
    setMembers((current) => current.filter((m) => m.email !== member.email))

    notify(`${member.name} removed from workspace`)
  }

  const resendInvite = (member: Member) =>
    notify(`Invitation re-sent to ${member.email}`)

  const perPage = 4
  const visibleMembers = members.filter((member) => {
    const matchesQuery = `${member.name} ${member.email}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
    const matchesFilter =
      filter === "Everyone" ||
      (filter === "Admins" &&
        ["admin", "owner"].includes(member.role.toLowerCase())) ||
      (filter === "Members" && !member.role.toLowerCase().includes("admin"))
    return matchesQuery && matchesFilter
  })
  const pages = Math.max(1, Math.ceil(visibleMembers.length / perPage))

  const safePage = Math.min(page, pages - 1)
  const slice = visibleMembers.slice(
    safePage * perPage,
    safePage * perPage + perPage,
  )

  const totalMembers = members.length

  const activeNow = members.filter((member) => member.status === "active").length

  const pendingInvites = members.filter(
    (member) => member.status === "invited",
  ).length

  return (
    <>
      <PageHeading
        eyebrow="Administration"
        title="Team members"
        description="Invite people and control their access to workspace modules."
        action={
          <button className="primary-button" onClick={() => setInviting(true)}>
            <Icon name="user" size={14} />
            Invite member
          </button>
        }
      />
      <div className="user-stats">
        <div>
          <span className="stat-icon">
            <Icon name="user" size={16} />
          </span>
          <p>
            <b>{totalMembers}</b>
            <small>Total members</small>
          </p>
        </div>
        <div>
          <span className="stat-icon">
            <Icon name="check" size={16} />
          </span>
          <p>
            <b>{activeNow}</b>
            <small>Active now</small>
          </p>
        </div>
        <div>
          <span className="stat-icon">
            <Icon name="clock" size={16} />
          </span>
          <p>
            <b>{pendingInvites}</b>
            <small>Pending invites</small>
          </p>
        </div>
      </div>
      <section className="panel users-panel">
        <div className="table-toolbar">
          <label className="search-field compact">
            <Icon name="search" size={14} />
            <input
              placeholder="Search members"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(0)
              }}
            />
          </label>
          <div className="filter-pills">
            {(["Everyone", "Admins", "Members"] as const).map((item) => (
              <button
                className={filter === item ? "active" : ""}
                key={item}
                onClick={() => {
                  setFilter(item)
                  setPage(0)
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="user-table">
          <div className="table-head">
            <span>Member</span>
            <span>Role</span>
            <span>Status</span>
            <span>Last active</span>
            <span />
          </div>
          {slice.map((member) => (
            <div className="user-row" key={member.email}>
              <div className="user-name">
                <span className={`user-avatar ${member.avatar}`}>
                  {member.initials}
                </span>
                <p>
                  <b>{member.name}</b>
                  <small>{member.email}</small>
                </p>
              </div>
              <span className="row-popover-wrap">
                <button
                  className="role-button"
                  onClick={(event) => {
                    event.stopPropagation()

                    setOpenActions(null)

                    setOpenRole((current) =>
                      current === member.email ? null : member.email,
                    )
                  }}
                >
                  {member.role} <Icon name="chevron" size={11} />
                </button>
                {openRole === member.email && (
                  <div
                    className="row-popover"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {(["Owner", "Admin", "Member"] as const).map((role) => (
                      <button
                        key={role}
                        className={member.role === role ? "active" : ""}
                        onClick={() => {
                          changeRole(member, role)

                          setOpenRole(null)
                        }}
                      >
                        <span>{role}</span>
                        {member.role === role && (
                          <Icon name="check" size={12} />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </span>
              <span className={`member-status ${member.status}`}>
                <i />
                {member.status === "invited"
                  ? "Invited"
                  : member.status === "suspended"
                    ? "Suspended"
                    : "Active"}
              </span>
              <span className="last-active">{member.lastActive}</span>
              <span className="row-popover-wrap">
                <button
                  className="icon-button"
                  aria-label={`More options for ${member.name}`}
                  onClick={(event) => {
                    event.stopPropagation()

                    setOpenRole(null)

                    setOpenActions((current) =>
                      current === member.email ? null : member.email,
                    )
                  }}
                >
                  <Icon name="more" size={15} />
                </button>
                {openActions === member.email && (
                  <div
                    className="row-popover right"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {member.status === "invited" ? (
                      <button
                        onClick={() => {
                          resendInvite(member)

                          setOpenActions(null)
                        }}
                      >
                        <Icon name="mail" size={12} />
                        <span>Resend invite</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          toggleSuspend(member)

                          setOpenActions(null)
                        }}
                      >
                        <Icon
                          name={member.status === "suspended" ? "check" : "lock"}
                          size={12}
                        />
                        <span>
                          {member.status === "suspended"
                            ? "Reactivate"
                            : "Suspend"}
                        </span>
                      </button>
                    )}
                    <button
                      className="danger"
                      onClick={() => {
                        removeMember(member)

                        setOpenActions(null)
                      }}
                    >
                      <Icon name="trash" size={12} />
                      <span>Remove</span>
                    </button>
                  </div>
                )}
              </span>
            </div>
          ))}
          {slice.length === 0 && (
            <div className="empty-notifications">
              <Icon name="search" size={22} />
              <b>No members found</b>
              <p>Try a different name, email, or role filter.</p>
            </div>
          )}
        </div>
        <div className="table-footer">
          <span>
            {visibleMembers.length === 0
              ? "No members found"
              : `Showing ${safePage * perPage + 1}–${Math.min(
                  (safePage + 1) * perPage,
                  visibleMembers.length,
                )} of ${visibleMembers.length} members`}
          </span>
          <div>
            <button
              disabled={safePage === 0}
              onClick={() => setPage(safePage - 1)}
            >
              Previous
            </button>
            <button
              disabled={safePage >= pages - 1}
              onClick={() => setPage(safePage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>
      {inviting && (
        <InviteMemberModal
          onClose={() => setInviting(false)}
          invite={(member) => {
            setInviting(false)

            if (members.some((m) => m.email === member.email)) {
              notify(`${member.email} is already a member`)

              return
            }

            setMembers((current) => [...current, member])

            notify(`Invitation sent to ${member.email}`)
          }}
        />
      )}
    </>
  )
}

const WORKSPACE_NAME = "Northstar Labs"

function ConfirmDeleteModal({
  onClose,

  onConfirm,
}: {
  onClose: () => void

  onConfirm: () => void
}) {
  const [typed, setTyped] = useState("")

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const matches = typed.trim() === WORKSPACE_NAME

  return (
    <div className="modal-scrim" onClick={onClose}>
      <div
        className="modal narrow"
        role="dialog"
        aria-label="Delete workspace"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <span className="stat-icon danger">
            <Icon name="trash" size={16} />
          </span>
          <div>
            <h2>Delete workspace</h2>
            <p>This action is permanent and cannot be undone.</p>
          </div>
          <button className="icon-button" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={15} />
          </button>
        </div>
        <div className="modal-body">
          <p className="danger-copy">
            Deleting <b>{WORKSPACE_NAME}</b> removes all modules, members, and
            backups. Type the workspace name to confirm.
          </p>
          <label className="field">
            <span>Workspace name</span>
            <input
              autoFocus
              placeholder={WORKSPACE_NAME}
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && matches && onConfirm()}
            />
          </label>
        </div>
        <div className="modal-foot">
          <button className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="danger-button"
            disabled={!matches}
            onClick={onConfirm}
          >
            Delete workspace
          </button>
        </div>
      </div>
    </div>
  )
}

function WorkspaceSettings({ notify }: { notify: (message: string) => void }) {
  const [tab, setTab] = useState("General")

  const [toggles, setToggles] = useState<Record<string, boolean>>({
    registrations: false,

    sharedLinks: true,

    weeklyDigest: true,

    enforce2fa: false,

    autoUpdates: true,

    maintenance: false,
  })

  const [transferEmail, setTransferEmail] = useState("")

  const [deleting, setDeleting] = useState(false)

  const [backupRunning, setBackupRunning] = useState(false)

  const [lastBackup, setLastBackup] = useState("today 01:00 · 41.2 GB")

  const [moduleAccess, setModuleAccess] = useState("Standard (read)")

  const [updateWindow, setUpdateWindow] = useState("02:00 – 04:00 CET")

  const toggle = (key: string, label: string) => {
    setToggles((current) => ({ ...current, [key]: !current[key] }))

    notify(`${label} ${toggles[key] ? "disabled" : "enabled"}`)
  }

  const transferValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(transferEmail.trim())

  const requestTransfer = () => {
    if (!transferValid) return

    notify(`Ownership transfer requested for ${transferEmail.trim()}`)

    setTransferEmail("")
  }

  const runManualBackup = () => {
    if (backupRunning) return

    setBackupRunning(true)

    notify("Manual backup started")

    window.setTimeout(() => {
      setBackupRunning(false)

      setLastBackup("just now · 41.4 GB")

      notify("Manual backup completed")
    }, 1600)
  }

  const exportAuditLog = () => {
    const rows = [
      ["Timestamp", "Actor", "Action", "Target"],
      [new Date().toISOString(), "owner", "Sign in", "Workspace"],
      [new Date(Date.now() - 3600_000).toISOString(), "owner", "Module installed", "Analytics"],
      [new Date(Date.now() - 7200_000).toISOString(), "developer", "Backup completed", "System"],
      [new Date(Date.now() - 86400_000).toISOString(), "owner", "Member invited", "alex@northstar.dev"],
    ]
    const win = window.open("", "_blank", "noopener,noreferrer")
    if (!win) {
      notify("Pop-up blocked — allow pop-ups to export")
      return
    }
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Audit log</title>
<style>body{font-family:system-ui;margin:40px}h1{margin:0 0 16px;font-size:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #888;padding:6px 10px;text-align:left;font-size:13px}th{background:#eee}</style>
</head><body><h1>Audit log — Northstar Labs</h1><table>
${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 && r === rows[0] ? `<th>${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}
</table></body></html>`
    win.document.write(html)
    win.document.close()
    win.focus()
    win.print()
    notify("Audit log opened in print dialog — save as PDF")
  }

  return (
    <>
      <PageHeading
        eyebrow="Administration"
        title="Workspace settings"
        description="Organization-wide preferences for Northstar Labs."
      />
      <div className="settings-layout">
        <nav className="settings-nav" aria-label="Settings sections">
          {[
            { name: "General", icon: "settings" as IconName },

            { name: "Security", icon: "shield" as IconName },

            { name: "Modules", icon: "apps" as IconName },

            { name: "Backups", icon: "download" as IconName },

            { name: "Danger zone", icon: "lock" as IconName },
          ].map((item) => (
            <button
              className={tab === item.name ? "active" : ""}
              key={item.name}
              onClick={() => setTab(item.name)}
            >
              <Icon name={item.icon} size={14} />
              {item.name}
            </button>
          ))}
        </nav>
        <div className="settings-content">
          {tab === "General" && (
            <section className="panel settings-card">
              <div className="settings-title">
                <div>
                  <h2>Workspace identity</h2>
                  <p>How your organization appears to members.</p>
                </div>
              </div>
              <div className="form-grid">
                <label>
                  <span>Organization name</span>
                  <input defaultValue="Northstar Labs" />
                </label>
                <label>
                  <span>Plan</span>
                  <input defaultValue="Team · 50 GB" readOnly />
                </label>
                <label className="full">
                  <span>Workspace URL</span>
                  <span className="input-prefix">
                    <code>nexus.app/</code>
                    <input defaultValue="northstar-labs" />
                  </span>
                </label>
              </div>
              <div className="toggle-row">
                <div>
                  <b>New member registrations</b>
                  <p>Allow people to join the workspace without an invite.</p>
                </div>
                <button
                  className={`toggle ${toggles.registrations ? "on" : ""}`}
                  aria-pressed={toggles.registrations}
                  onClick={() => toggle("registrations", "Registrations")}
                >
                  <span />
                </button>
              </div>
              <div className="toggle-row">
                <div>
                  <b>Public shared links</b>
                  <p>
                    Members can create links that work outside the workspace.
                  </p>
                </div>
                <button
                  className={`toggle ${toggles.sharedLinks ? "on" : ""}`}
                  aria-pressed={toggles.sharedLinks}
                  onClick={() => toggle("sharedLinks", "Public shared links")}
                >
                  <span />
                </button>
              </div>
              <div className="settings-actions">
                <span>Changes apply immediately</span>
                <button
                  className="primary-button"
                  onClick={() => notify("Settings saved")}
                >
                  Save changes
                </button>
              </div>
            </section>
          )}
          {tab === "Security" && (
            <section className="panel settings-card">
              <div className="settings-title">
                <div>
                  <h2>Access & security</h2>
                  <p>Enforce security policies across all accounts.</p>
                </div>
              </div>
              <div className="toggle-row">
                <div>
                  <b>Require two-factor authentication</b>
                  <p>Every member must set up 2FA within 7 days of joining.</p>
                </div>
                <button
                  className={`toggle ${toggles.enforce2fa ? "on" : ""}`}
                  aria-pressed={toggles.enforce2fa}
                  onClick={() => toggle("enforce2fa", "Required 2FA")}
                >
                  <span />
                </button>
              </div>
              <div className="toggle-row">
                <div>
                  <b>Weekly security digest</b>
                  <p>
                    Email owners a summary of sign-ins and permission changes.
                  </p>
                </div>
                <button
                  className={`toggle ${toggles.weeklyDigest ? "on" : ""}`}
                  aria-pressed={toggles.weeklyDigest}
                  onClick={() => toggle("weeklyDigest", "Weekly digest")}
                >
                  <span />
                </button>
              </div>
              <div className="form-grid">
                <label>
                  <span>Password rotation</span>
                  <input defaultValue="Every 90 days" />
                </label>
                <label>
                  <span>Session timeout</span>
                  <input defaultValue="12 hours" />
                </label>
              </div>
              <div className="settings-actions">
                <button
                  className="secondary-button"
                  onClick={exportAuditLog}
                >
                  <Icon name="eye" size={13} />
                  Export audit log (PDF)
                </button>
                <button
                  className="primary-button"
                  onClick={() => notify("Security policy saved")}
                >
                  Save policy
                </button>
              </div>
            </section>
          )}
          {tab === "Modules" && (
            <section className="panel settings-card">
              <div className="settings-title">
                <div>
                  <h2>Module defaults</h2>
                  <p>Policies applied to every module in the workspace.</p>
                </div>
              </div>
              <div className="toggle-row">
                <div>
                  <b>Automatic updates</b>
                  <p>Install minor module updates during the nightly window.</p>
                </div>
                <button
                  className={`toggle ${toggles.autoUpdates ? "on" : ""}`}
                  aria-pressed={toggles.autoUpdates}
                  onClick={() => toggle("autoUpdates", "Automatic updates")}
                >
                  <span />
                </button>
              </div>
              <div className="toggle-row">
                <div>
                  <b>Maintenance mode</b>
                  <p>Temporarily hide all modules from members.</p>
                </div>
                <button
                  className={`toggle ${toggles.maintenance ? "on" : ""}`}
                  aria-pressed={toggles.maintenance}
                  onClick={() => toggle("maintenance", "Maintenance mode")}
                >
                  <span />
                </button>
              </div>
              <div className="form-grid">
                <label>
                  <span>Default member access</span>
                  <input
                    onChange={(event) => setModuleAccess(event.target.value)}
                    value={moduleAccess}
                  />
                </label>
                <label>
                  <span>Update window</span>
                  <input
                    onChange={(event) => setUpdateWindow(event.target.value)}
                    value={updateWindow}
                  />
                </label>
              </div>
              <div className="settings-actions">
                <button
                  className="primary-button"
                  onClick={() => notify("Module defaults saved")}
                >
                  Save defaults
                </button>
              </div>
            </section>
          )}
          {tab === "Backups" && (
            <section className="panel settings-card">
              <div className="settings-title">
                <div>
                  <h2>Backup schedule</h2>
                  <p>Snapshots of files, mail, and configuration data.</p>
                </div>
              </div>
              <div className="form-grid">
                <label>
                  <span>Frequency</span>
                  <input defaultValue="Nightly at 01:00" />
                </label>
                <label>
                  <span>Retention</span>
                  <input defaultValue="30 days" />
                </label>
                <label className="full">
                  <span>Off-site destination</span>
                  <span className="input-prefix">
                    <code>s3://</code>
                    <input defaultValue="northstar-backups/eu-central" />
                  </span>
                </label>
              </div>
              <div className="toggle-row">
                <div>
                  <b>Include Chat attachments</b>
                  <p>Media files increase snapshot size by ~18%.</p>
                </div>
                <button
                  className="toggle on"
                  aria-pressed="true"
                  onClick={() => notify("Chat attachments setting toggled")}
                >
                  <span />
                </button>
              </div>
              <div className="settings-actions">
                <span>Last backup: {lastBackup}</span>
                <button
                  className="secondary-button"
                  onClick={() => notify("Restored from May 18 snapshot")}
                >
                  <Icon name="refresh" size={13} />
                  Restore
                </button>
                <button
                  className="primary-button"
                  disabled={backupRunning}
                  onClick={runManualBackup}
                >
                  {backupRunning ? "Backing up…" : "Back up now"}
                </button>
              </div>
            </section>
          )}
          {tab === "Danger zone" && (
            <>
              <section className="panel settings-card">
                <div className="settings-title">
                  <div>
                    <h2>Workspace transfer</h2>
                    <p>Move ownership to another account.</p>
                  </div>
                </div>
                <div className="form-grid">
                  <label className="full">
                    <span>New owner email</span>
                    <input
                      placeholder="name@northstar.dev"
                      value={transferEmail}
                      onChange={(event) => setTransferEmail(event.target.value)}
                      onKeyDown={(event) =>
                        event.key === "Enter" && requestTransfer()
                      }
                    />
                  </label>
                </div>
                <div className="settings-actions">
                  <button
                    className="secondary-button"
                    disabled={!transferValid}
                    onClick={requestTransfer}
                  >
                    Request transfer
                  </button>
                </div>
              </section>
              <section className="panel danger-zone">
                <div>
                  <h2>Delete workspace</h2>
                  <p>
                    Permanently remove Northstar Labs, all modules, and all
                    member data. This cannot be undone.
                  </p>
                </div>
                <div>
                  <button
                    className="secondary-button"
                    onClick={() => notify("Deletion cancelled")}
                  >
                    Keep workspace
                  </button>
                  <button
                    className="danger-button"
                    onClick={() => setDeleting(true)}
                  >
                    Delete workspace
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
      {deleting && (
        <ConfirmDeleteModal
          onClose={() => setDeleting(false)}
          onConfirm={() => {
            setDeleting(false)

            notify("Demo only — deletion is disabled")
          }}
        />
      )}
    </>
  )
}

// Login screen — email + password form, and quick sign-in buttons for the

// demo accounts you've used before (recent ones are highlighted).

function Login({
  accounts,

  email,

  setEmail,

  error,

  onSubmitEmail,

  quickSignIn,
}: {
  accounts: Record<Role, {
    name: string
    email: string
    initials: string
    title: string
  }>

  email: string

  setEmail: (value: string) => void

  error: string

  onSubmitEmail: () => void

  quickSignIn: (role: Role) => void
}) {
  const [password, setPassword] = useState("")

  // Remember which accounts were signed into recently (persisted session)

  const recent = (() => {
    try {
      const raw = window.localStorage.getItem("nexus-session")

      return (raw ? JSON.parse(raw)?.recent : null) ?? {}
    } catch {
      return {}
    }
  })() as Partial<Record<Role, number>>

  const agoLabel = (ts?: number) => {
    if (!ts) return ""

    const minutes = Math.max(1, Math.round((Date.now() - ts) / 60000))

    if (minutes < 60) return `signed in ${minutes} min ago`

    const hours = Math.round(minutes / 60)

    if (hours < 24) return `signed in ${hours} h ago`

    return `signed in ${Math.round(hours / 24)} d ago`
  }

  const roles = Object.keys(accounts) as Role[]

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-brand">
          <span className="brand-symbol">
            <i />
            <i />
            <i />
          </span>
          <div>
            <b>NEXUS OS</b>
            <small>Northstar Labs workspace</small>
          </div>
        </div>
        <h1>Sign in</h1>
        <p className="login-sub">
          Use your Northstar Labs account to open your workspace.
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault()

            onSubmitEmail()
          }}
        >
          <label>
            <span>Email</span>
            <input
              type="email"
              placeholder="you@northstar.dev"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoFocus
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && <div className="login-error">{error}</div>}
          <button className="login-submit" type="submit">
            <Icon name="lock" size={14} />
            Sign in
          </button>
        </form>
        <div className="login-divider">
          <span>or enter an account you used recently</span>
        </div>
        <div className="login-accounts">
          {roles.map((key) => {
            const account = accounts[key]

            const wasRecent = Boolean(recent[key])

            return (
              <button
                key={key}
                className={`login-account ${wasRecent ? "recent" : ""}`}
                onClick={() => quickSignIn(key)}
              >
                <span>{account.initials}</span>
                <div>
                  <b>{account.name}</b>
                  <small>
                    {account.title} · {account.email}
                  </small>
                  {wasRecent && (
                    <em>
                      <i />
                      {agoLabel(recent[key])}
                    </em>
                  )}
                </div>
                <Icon name="chevron" size={13} />
              </button>
            )
          })}
        </div>
        <p className="login-note">
          Interactive prototype — any password works; pick a demo account to
          explore its role.
        </p>
      </div>
    </div>
  )
}

// Sign-in helpers — remember which demo accounts were used recently (login screen)

const persistSession = (next: Role) => {
  try {
    const raw = window.localStorage.getItem("nexus-session")

    const session = raw ? JSON.parse(raw) : {}

    const recent: Record<string, number> = session.recent ?? {}

    recent[next] = Date.now()

    window.localStorage.setItem(
      "nexus-session",

      JSON.stringify({ current: next, recent }),
    )
  } catch {
    /* demo storage is best-effort */
  }
}

export default function App() {
  // Demo session — persisted so a reload keeps you signed in (Figma preview friendly)

  const [signedIn, setSignedIn] = useState(() => {
    try {
      const raw = window.localStorage.getItem("nexus-session")

      return raw ? Boolean(JSON.parse(raw).current) : false
    } catch {
      return false
    }
  })

  const [theme, setTheme] = useState<ColorTheme>(() => {
    try {
      const saved = window.localStorage.getItem("nexus-theme")

      if (saved === "light" || saved === "dark") return saved

      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    } catch {
      return "light"
    }
  })

  const [role, setRole] = useState<Role>(() => {
    try {
      const raw = window.localStorage.getItem("nexus-session")

      const current = raw ? JSON.parse(raw)?.current : null

      return current === "owner" || current === "developer" ? current : "member"
    } catch {
      return "member"
    }
  })

  const [screen, setScreen] = useState<Screen>(
    () => demoAccounts[role].homeScreen,
  )

  const [mobileNav, setMobileNav] = useState(false)

  const [profileMenu, setProfileMenu] = useState(false)

  const [notifOpen, setNotifOpen] = useState(false)

  const [searchOpen, setSearchOpen] = useState(false)

  const [searchQuery, setSearchQuery] = useState("")

  const [notice, setNotice] = useState("")

  const [readIds, setReadIds] = useState<number[]>([])

  // Local module catalog — shared so builder, store and member views stay in sync

  const [catalog, setCatalog] = useState<CatalogEntry[]>(() =>
    readStored("nexus-catalog", seedCatalog),
  )

  const [backupState, setBackupState] = useState<BackupRecord[]>(() =>
    readStored("nexus-backups", backupRows),
  )

  const [creatingModule, setCreatingModule] = useState(false)

  // Login screen form state (demo — any password works)

  const [loginEmail, setLoginEmail] = useState("")

  const [loginError, setLoginError] = useState("")

  const noticeTimer = useRef(0)

  const notify = (message: string) => {
    window.clearTimeout(noticeTimer.current)

    setNotice(message)

    noticeTimer.current = window.setTimeout(() => setNotice(""), 2600)
  }

  useEffect(() => () => window.clearTimeout(noticeTimer.current), [])

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)

    try {
      window.localStorage.setItem("nexus-theme", theme)
    } catch {
      /* theme preference is best-effort */
    }
  }, [theme])

  useEffect(() => {
    writeStored("nexus-catalog", catalog)
  }, [catalog])

  useEffect(() => {
    writeStored("nexus-backups", backupState)
  }, [backupState])

  // Close notification popover / profile menu with Escape

  useEffect(() => {
    if (!notifOpen && !profileMenu) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return

      setNotifOpen(false)

      setProfileMenu(false)
    }

    window.addEventListener("keydown", onKey)

    return () => window.removeEventListener("keydown", onKey)
  }, [notifOpen, profileMenu])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()

        setSearchOpen(true)
      }

      if (event.key === "Escape") setSearchOpen(false)
    }

    window.addEventListener("keydown", onKey)

    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const navigate = (next: Screen) => {
    setScreen(next)
    setMobileNav(false)
    setProfileMenu(false)
    setNotifOpen(false)
    setSearchOpen(false)
    setSearchQuery("")
  }

  // Demo accounts — switching resets navigation and read state, like signing in as someone else

  const switchRole = (next: Role) => {
    if (next === role) return

    setRole(next)

    setScreen(demoAccounts[next].homeScreen)

    setReadIds([])
    setProfileMenu(false)
    setNotifOpen(false)
    setSearchOpen(false)
    setSearchQuery("")

    setMobileNav(false)

    persistSession(next)

    notify(
      `Signed in as ${demoAccounts[next].name.split(" ")[0]} · ${demoAccounts[next].title}`,
    )
  }

  // Sign out — returns to the login screen; recent account is remembered

  const signOut = () => {
    try {
      const raw = window.localStorage.getItem("nexus-session")

      const session = raw ? JSON.parse(raw) : {}

      window.localStorage.setItem(
        "nexus-session",

        JSON.stringify({ ...session, current: null }),
      )
    } catch {
      /* demo storage is best-effort */
    }

    setSignedIn(false)

    setProfileMenu(false)

    setNotifOpen(false)

    notify("Signed out of demo session")
  }

  const isOwner = role === "owner"

  const isDeveloper = role === "developer"

  // SHDB HOME — scoped dark theme (port of the static shdb/ prototype)

  useEffect(() => {
    if (screen !== "Home") return

    document.documentElement.setAttribute("data-shdb", "")

    return () => document.documentElement.removeAttribute("data-shdb")
  }, [screen])

  // Catalog actions — publish → local catalog → deploy (visible to members) / add to store

  const publishModule = (entry: CatalogEntry) => {
    setCatalog((current) => [entry, ...current])

    notify(`${entry.name} published to the local module catalog`)
  }

  const deployModule = (id: string) => {
    const entry = catalog.find((item) => item.id === id)

    if (!entry) return

    setCatalog((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: "Deployed", downloads: item.downloads + 1 }
          : item,
      ),
    )

    notify(
      entry.kind === "Sub-module"
        ? `${entry.name} deployed as an add-on to ${entry.parent}`
        : `${entry.name} deployed — now visible in member workspaces`,
    )
  }

  const addToStore = (id: string) => {
    const entry = catalog.find((item) => item.id === id)

    if (!entry) return

    setCatalog((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "Published" } : item,
      ),
    )

    notify(`${entry.name} listed in the Module Store for your team`)
  }

  const runBackup = () => {
    setBackupState((current) =>
      current.map((row) =>
        row.ownerOnly && role === "member"
          ? row
          : { ...row, status: "running" },
      ),
    )

    notify(
      role === "owner"
        ? "Ручной прогон бэкапа запущен"
        : "Бэкап доступных модулей запущен",
    )

    window.setTimeout(() => {
      setBackupState((current) =>
        current.map((row) =>
          row.status === "running"
            ? {
                ...row,
                status: row.module.includes("Почта") ? "failed" : "ok",
                last: "сейчас",
              }
            : row,
        ),
      )

      notify("Бэкап завершён: почта требует дополнительного места")
    }, 1400)
  }

  const restoreBackup = (module: string) => {
    setBackupState((current) =>
      current.map((row) =>
        row.module === module ? { ...row, status: "restored" } : row,
      ),
    )

    notify(`${module} восстановлен из последнего снапшота`)
  }

  const user = demoAccounts[role]

  const searchableScreens: SearchResult[] = [
    {
      label: "Overview",
      description: "Workspace dashboard",
      icon: "grid" as IconName,
      screen: "Home",
    },

    ...(isOwner
      ? [
          {
            label: "Workspace Health",
            description: "Server and module health",
            icon: "monitor" as IconName,
            screen: "Overview" as Screen,
          },

          {
            label: "Module Store",
            description: "Install tools for your team",
            icon: "cloud" as IconName,
            screen: "Store" as Screen,
          },

          {
            label: "Members",
            description: "Manage workspace access",
            icon: "user" as IconName,
            screen: "Members" as Screen,
          },

          {
            label: "Workspace Settings",
            description: "Configure Northstar Labs",
            icon: "settings" as IconName,
            screen: "Settings" as Screen,
          },
        ]
      : []),

    ...(isDeveloper
      ? [
          {
            label: "My Workspace",
            description: "Your developer workspace",
            icon: "apps" as IconName,
            screen: "DevWorkspace" as Screen,
          },
        ]
      : !isOwner
        ? [
            {
              label: "My Workspace",
              description: "Your assigned modules",
              icon: "apps" as IconName,
              screen: "Workspace" as Screen,
            },

            {
              label: "My Modules",
              description: "Installed workspace modules",
              icon: "cloud" as IconName,
              screen: "Modules" as Screen,
            },
          ]
        : []),

    {
      label: "Notifications",
      description: "Workspace alerts and activity",
      icon: "bell" as IconName,
      screen: "Notifications",
    },

    {
      label: "Profile & Settings",
      description: "Account preferences",
      icon: "user" as IconName,
      screen: "Profile",
    },

    ...catalog.map((entry) => ({
      label: entry.name,

      description: `${entry.kind} · ${entry.status} · Local catalog`,

      icon: entry.icon,

      screen: "Catalog" as Screen,
    })),
  ]

  const visibleSearchResults = searchableScreens
    .filter((result) =>
      `${result.label} ${result.description}`
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase()),
    )
    .slice(0, 8)

  const feed = isOwner
    ? ownerNotifications
    : isDeveloper
      ? developerNotifications
      : notifications

  const unreadCount = feed.filter(
    (item) => item.unread && !readIds.includes(item.id),
  ).length

  const breadcrumb =
    screen === "Home"
      ? "Обзор"
      : screen === "Backups"
        ? "Бэкапы"
        : isOwner
          ? screen === "Overview"
            ? "Overview"
            : screen === "Store"
              ? "Module Store"
              : screen === "Catalog"
                ? "Local Module Catalog"
                : screen === "Builder"
                  ? "Module Builder"
                  : screen === "Members"
                    ? "Members"
                    : screen === "Settings"
                      ? "Workspace Settings"
                      : screen === "Profile"
                        ? "Profile & Settings"
                        : screen
          : isDeveloper
            ? screen === "DevWorkspace"
              ? "My Workspace"
              : screen === "Builder"
                ? "Module Builder"
                : screen === "Catalog"
                  ? "Local Module Catalog"
                  : screen === "Profile"
                    ? "Profile & Settings"
                    : screen
            : screen === "Workspace"
              ? "My Workspace"
              : screen === "Modules"
                ? "My Modules"
                : screen === "Profile"
                  ? "Profile & Settings"
                  : screen

  // Sign in from the login screen — quick buttons or email match on demo accounts

  const signIn = (next: Role) => {
    persistSession(next)

    setRole(next)

    setScreen(demoAccounts[next].homeScreen)

    setReadIds([])

    setSignedIn(true)

    setLoginError("")

    notify(
      `Signed in as ${demoAccounts[next].name} · ${demoAccounts[next].title}`,
    )
  }

  const submitLoginForm = () => {
    const match = (Object.keys(demoAccounts) as Role[]).find(
      (key) =>
        demoAccounts[key].email.toLowerCase() ===
        loginEmail.trim().toLowerCase(),
    )

    if (match) {
      signIn(match)
    } else {
      setLoginError(
        "No demo account matches this email. Use one of the quick sign-in buttons below.",
      )
    }
  }

  if (!signedIn) {
    return (
      <Login
        accounts={demoAccounts}
        onSubmitEmail={submitLoginForm}
        email={loginEmail}
        setEmail={setLoginEmail}
        error={loginError}
        quickSignIn={signIn}
      />
    )
  }

  return (
    <div className={`app-shell ${isOwner ? "admin-app" : "user-app"}`}>
      {searchOpen && (
        <SearchPalette
          query={searchQuery}
          setQuery={setSearchQuery}
          results={visibleSearchResults}
          onSelect={(result) => {
            navigate(result.screen)

            setSearchOpen(false)

            setSearchQuery("")
          }}
          onClose={() => {
            setSearchOpen(false)

            setSearchQuery("")
          }}
        />
      )}
      {mobileNav && (
        <button
          className="nav-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileNav(false)}
        />
      )}
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-symbol">
            <i />
            <i />
            <i />
          </span>
          <b>NEXUS</b>
          <small>OS</small>
          <button
            className="mobile-close"
            onClick={() => setMobileNav(false)}
            aria-label="Close navigation"
          >
            <Icon name="x" />
          </button>
        </div>
        <div className="workspace-switcher">
          <span>NS</span>
          <div>
            <b>Northstar Labs</b>
            <small>
              {isOwner
                ? "Owner workspace"
                : isDeveloper
                  ? "Developer workspace"
                  : "Team workspace"}
            </small>
          </div>
          <Icon name={isOwner ? "shield" : "lock"} size={14} />
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          {isOwner ? (
            <>
              <p>Administration</p>
              <button
                className={screen === "Home" ? "active" : ""}
                onClick={() => navigate("Home")}
              >
                <Icon name="grid" />
                Обзор
              </button>
              <button
                className={screen === "Overview" ? "active" : ""}
                onClick={() => navigate("Overview")}
              >
                <Icon name="monitor" />
                Workspace Health
              </button>
              <button
                className={screen === "Store" ? "active" : ""}
                onClick={() => navigate("Store")}
              >
                <Icon name="cloud" />
                Module Store<span className="new-pill">New</span>
              </button>
              <p>Development</p>
              <button
                className={screen === "Builder" ? "active" : ""}
                onClick={() => navigate("Builder")}
              >
                <Icon name="puzzle" />
                Module Builder
              </button>
              <button
                className={screen === "Catalog" ? "active" : ""}
                onClick={() => navigate("Catalog")}
              >
                <Icon name="book" />
                Local Catalog
                <span className="nav-count">{catalog.length}</span>
              </button>
              <button
                className={screen === "Backups" ? "active" : ""}
                onClick={() => navigate("Backups")}
              >
                <Icon name="download" />
                Бэкапы
                <span className="nav-count err-count">1</span>
              </button>
              <button
                className={screen === "Members" ? "active" : ""}
                onClick={() => navigate("Members")}
              >
                <Icon name="user" />
                Members
                <span className="nav-count">
                  {readStored<Member[]>("nexus-members", teamMembers).length}
                </span>
              </button>
              <button
                className={screen === "Settings" ? "active" : ""}
                onClick={() => navigate("Settings")}
              >
                <Icon name="settings" />
                Workspace Settings
              </button>
              <p>Account</p>
              <button
                className={screen === "Notifications" ? "active" : ""}
                onClick={() => navigate("Notifications")}
              >
                <Icon name="bell" />
                Notifications
                <span className="nav-count blue-count">{unreadCount}</span>
              </button>
              <button
                className={screen === "Profile" ? "active" : ""}
                onClick={() => navigate("Profile")}
              >
                <Icon name="key" />
                Profile & Settings
              </button>
            </>
          ) : isDeveloper ? (
            <>
              <p>Development</p>
              <button
                className={screen === "Builder" ? "active" : ""}
                onClick={() => navigate("Builder")}
              >
                <Icon name="puzzle" />
                Module Builder
              </button>
              <button
                className={screen === "Catalog" ? "active" : ""}
                onClick={() => navigate("Catalog")}
              >
                <Icon name="book" />
                Local Catalog
                <span className="nav-count">{catalog.length}</span>
              </button>
              <p>My space</p>
              <button
                className={screen === "Home" ? "active" : ""}
                onClick={() => navigate("Home")}
              >
                <Icon name="grid" />
                Обзор
              </button>
              <button
                className={screen === "DevWorkspace" ? "active" : ""}
                onClick={() => navigate("DevWorkspace")}
              >
                <Icon name="apps" />
                My Workspace
              </button>
              <button
                className={screen === "Backups" ? "active" : ""}
                onClick={() => navigate("Backups")}
              >
                <Icon name="download" />
                Бэкапы
              </button>
              <button
                className={screen === "Notifications" ? "active" : ""}
                onClick={() => navigate("Notifications")}
              >
                <Icon name="bell" />
                Notifications
                <span className="nav-count blue-count">{unreadCount}</span>
              </button>
              <button
                className={screen === "Profile" ? "active" : ""}
                onClick={() => navigate("Profile")}
              >
                <Icon name="user" />
                Profile & Settings
              </button>
            </>
          ) : (
            <>
              <p>My space</p>
              <button
                className={screen === "Home" ? "active" : ""}
                onClick={() => navigate("Home")}
              >
                <Icon name="grid" />
                Обзор
              </button>
              <button
                className={screen === "Workspace" ? "active" : ""}
                onClick={() => navigate("Workspace")}
              >
                <Icon name="apps" />
                My Workspace
              </button>
              <button
                className={screen === "Modules" ? "active" : ""}
                onClick={() => navigate("Modules")}
              >
                <Icon name="cloud" />
                My Modules<span className="nav-count">{modules.length}</span>
              </button>
              <button
                className={screen === "Backups" ? "active" : ""}
                onClick={() => navigate("Backups")}
              >
                <Icon name="download" />
                Бэкапы
              </button>
              <button
                className={screen === "Notifications" ? "active" : ""}
                onClick={() => navigate("Notifications")}
              >
                <Icon name="bell" />
                Notifications
                <span className="nav-count blue-count">{unreadCount}</span>
              </button>
              <p>Account</p>
              <button
                className={screen === "Profile" ? "active" : ""}
                onClick={() => navigate("Profile")}
              >
                <Icon name="user" />
                Profile & Settings
              </button>
            </>
          )}
        </nav>
        <div className="sidebar-footer">
          {isOwner ? (
            <div className="server-status">
              <span className="server-icon">
                <i />
              </span>
              <div>
                <b>nexus-01</b>
                <small>
                  <i />
                  All systems operational
                </small>
              </div>
              <button
                className="icon-button"
                aria-label="Server details"
                onClick={() => notify("nexus-01 · uptime 99.98%")}
              >
                <Icon name="more" size={14} />
              </button>
            </div>
          ) : (
            <div className="member-access">
              <Icon name={isDeveloper ? "puzzle" : "lock"} size={14} />
              <div>
                <b>{isDeveloper ? "Developer access" : "Team member access"}</b>
                <small>
                  {isDeveloper
                    ? `${catalog.length} modules in catalog`
                    : `${modules.length} modules assigned`}
                </small>
              </div>
            </div>
          )}
          <button onClick={() => notify("Help center opened")}>
            <Icon name="help" />
            Help & support
          </button>
          <button className="sidebar-user" onClick={() => navigate("Profile")}>
            <span>
              {user.initials}
              <i />
            </span>
            <div>
              <b>{user.name}</b>
              <small>{user.email}</small>
            </div>
            <Icon name="chevron" size={13} />
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <button
              className="mobile-menu"
              onClick={() => setMobileNav(true)}
              aria-label="Open navigation"
            >
              <Icon name="menu" />
            </button>
            <span className="breadcrumb">Northstar Labs</span>
            <Icon name="chevron" size={12} />
            <b>{breadcrumb}</b>
          </div>
          <div className="top-actions">
            {/* Demo account switcher — simulates signing in as Owner / Developer / Member */}
            <div
              className="account-switch"
              role="group"
              aria-label="Demo account switcher"
            >
              {(Object.keys(demoAccounts) as Role[]).map((key) => {
                const account = demoAccounts[key]

                return (
                  <button
                    key={key}
                    className={`account-option ${role === key ? "active" : ""}`}
                    onClick={() => switchRole(key)}
                  >
                    <span>{account.initials}</span>
                    <div>
                      <b>{account.name}</b>
                      <small>{account.title}</small>
                    </div>
                  </button>
                )
              })}
            </div>
            <button className="top-search" onClick={() => setSearchOpen(true)}>
              <Icon name="search" size={16} />
              <span>Search workspace</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="icon-button theme-toggle"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
            >
              <Icon name={theme === "light" ? "moon" : "sun"} size={17} />
            </button>
            <div className="notif-wrap">
              <button
                className="icon-button notification"
                aria-label="Notifications"
                aria-haspopup="dialog"
                aria-expanded={notifOpen}
                onClick={() => setNotifOpen(!notifOpen)}
              >
                <Icon name="bell" size={17} />
                {unreadCount > 0 && (
                  <span className="bell-badge">{unreadCount}</span>
                )}
              </button>
              {notifOpen && (
                <NotificationsPopover
                  items={feed}
                  readIds={readIds}
                  markRead={setReadIds}
                  markAllRead={() => {
                    setReadIds(feed.map((item) => item.id))

                    notify("All notifications marked as read")
                  }}
                  notify={notify}
                  onClose={() => setNotifOpen(false)}
                  openFull={() => {
                    setNotifOpen(false)

                    navigate("Notifications")
                  }}
                />
              )}
            </div>
            <div className="profile-dropdown-wrap">
              <button
                className="profile-button"
                aria-haspopup="menu"
                aria-expanded={profileMenu}
                onClick={() => setProfileMenu(!profileMenu)}
              >
                <span>{user.initials}</span>
                <Icon name="chevron" size={12} />
              </button>
              {profileMenu && (
                <div className="profile-menu">
                  <div>
                    <span>{user.initials}</span>
                    <p>
                      <b>{user.name}</b>
                      <small>{user.title}</small>
                    </p>
                  </div>
                  <button onClick={() => navigate("Profile")}>
                    <Icon name="user" size={14} />
                    My profile
                  </button>
                  <button onClick={() => navigate("Profile")}>
                    <Icon name="settings" size={14} />
                    Account settings
                  </button>
                  {isOwner && (
                    <button onClick={() => navigate("Settings")}>
                      <Icon name="shield" size={14} />
                      Workspace settings
                    </button>
                  )}
                  <button
                    onClick={() => switchRole(isOwner ? "developer" : "owner")}
                  >
                    <Icon name="refresh" size={14} />
                    Switch account
                  </button>
                  <button className="danger-item" onClick={signOut}>
                    <Icon name="logout" size={14} />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page">
          {screen === "Home" && (
            <ShdbHome notify={notify} navigate={navigate} role={role} />
          )}
          {screen === "Backups" && (
            <ShdbBackups
              notify={notify}
              role={role}
              rows={backupState}
              onRun={runBackup}
              onRestore={restoreBackup}
            />
          )}
          {!isOwner &&
            (screen === "Workspace" || screen === "DevWorkspace") && (
              <Workspace notify={notify} navigate={navigate} />
            )}
          {!isOwner && screen === "Modules" && (
            <MyModules notify={notify} catalog={catalog} />
          )}
          {isOwner && screen === "Overview" && <Overview navigate={navigate} />}
          {isOwner && screen === "Store" && (
            <ModuleStore notify={notify} catalog={catalog} />
          )}
          {(isOwner || isDeveloper) && screen === "Builder" && (
            <ModuleBuilder
              catalog={catalog}
              notify={notify}
              onPublish={publishModule}
              navigate={navigate}
              creating={creatingModule}
              setCreating={setCreatingModule}
            />
          )}
          {(isOwner || isDeveloper) && screen === "Catalog" && (
            <>
              <PageHeading
                eyebrow="Development"
                title="Local module catalog"
                description="Every custom module and sub-module you build lands here — download packages, deploy them to the workspace or list them in the store."
                action={
                  <button
                    className="install-button"
                    onClick={() => setCreatingModule(true)}
                  >
                    <Icon name="plus" size={13} />
                    Create module
                  </button>
                }
              />
              <LocalCatalog
                entries={catalog}
                notify={notify}
                onAddToStore={addToStore}
                onDeploy={deployModule}
              />
            </>
          )}
          {creatingModule && (
            <CreateModuleModal
              onClose={() => setCreatingModule(false)}
              publish={(entry) => {
                setCreatingModule(false)

                publishModule(entry)
              }}
            />
          )}
          {isOwner && screen === "Members" && <Members notify={notify} />}
          {isOwner && screen === "Settings" && (
            <WorkspaceSettings notify={notify} />
          )}
          {screen === "Notifications" && (
            <Notifications
              notify={notify}
              role={role}
              readIds={readIds}
              markRead={setReadIds}
            />
          )}
          {screen === "Profile" && <Profile notify={notify} role={role} />}
        </div>
      </main>
      {notice && (
        <div className="toast" role="status">
          <Icon name="check" size={14} />
          {notice}
        </div>
      )}
    </div>
  )
}
