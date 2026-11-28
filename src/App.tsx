import { useEffect, useRef, useState, type ReactNode } from "react"

type Role = "member" | "developer" | "owner"

type MemberScreen = "Home" | "Workspace" | "Modules" | "Docs" | "Install" | "Files" | "Mail" | "Chat" | "Calendar" | "Backups" | "Notifications" | "Profile"

type DeveloperScreen = "DevWorkspace" | "Builder" | "CreateModule" | "CreateModuleBasic" | "CreateModuleAdvanced" | "Catalog" | "Docs" | "Install" | "Backups" | "Notifications" | "Profile"

type OwnerScreen = "Overview" | "Store" | "Catalog" | "Builder" | "CreateModule" | "CreateModuleBasic" | "CreateModuleAdvanced" | "Docs" | "Install" | "Audit" | "Backups" | "Members" | "Settings" | "Notifications" | "Profile"

type Screen = MemberScreen | DeveloperScreen | OwnerScreen

// Screens that render in the SHDB design language and therefore need the

// SHDB shell (full-bleed page + shell colors) activated on <html>.

const SHDB_SCREENS: readonly Screen[] = ["Home", "Backups"]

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

    email: "elena@shdb.local",

    initials: "EV",

    title: "Владелец",

    jobTitle: "Основатель и владелец",

    homeScreen: "Home",

    memberSince: "Март 2022",

    moduleCount: 7,
  },

  developer: {
    name: "Marcus Chen",

    email: "marcus@shdb.local",

    initials: "MC",

    title: "Разработчик модулей",

    jobTitle: "Платформенный инженер",

    homeScreen: "Home",

    memberSince: "Сентябрь 2023",

    moduleCount: 5,
  },

  member: {
    name: "Alex Rivera",

    email: "alex@shdb.local",

    initials: "AR",

    title: "Участник команды",

    jobTitle: "Продуктовый дизайнер",

    homeScreen: "Home",

    memberSince: "Январь 2024",

    moduleCount: 4,
  },
}

type IconName = "activity" | "apps" | "bell" | "blocks" | "book" | "calendar" | "chat" | "check" | "chevron" | "clock" | "cloud" | "code" | "download" | "eye" | "files" | "filter" | "gauge" | "globe" | "grid" | "help" | "key" | "lock" | "logout" | "mail" | "map" | "menu" | "monitor" | "more" | "phone" | "plus" | "puzzle" | "refresh" | "rocket" | "search" | "settings" | "shield" | "star" | "trash" | "upload" | "user" | "wand" | "x"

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
}

const storeApps: StoreApp[] = [
  {
    name: "Video",

    icon: "monitor" as IconName,

    color: "pink",

    category: "Communication",

    description:
      "Meetings, screen sharing and call recordings for the whole team.",

    installed: false,
  },

  {
    name: "Notes",

    icon: "files" as IconName,

    color: "violet",

    category: "Productivity",

    description: "Collaborative notes, wikis and shared knowledge base.",

    installed: true,
  },

  {
    name: "Tasks",

    icon: "check" as IconName,

    color: "cyan",

    category: "Productivity",

    description: "Boards, sprints and assignments across projects.",

    installed: false,
  },

  {
    name: "Drive Vault",

    icon: "lock" as IconName,

    color: "green",

    category: "Security",

    description: "End-to-end encrypted vault for sensitive files and secrets.",

    installed: false,
  },

  {
    name: "Voice",

    icon: "chat" as IconName,

    color: "orange",

    category: "Communication",

    description: "Push-to-talk channels and voice rooms for fast standups.",

    installed: true,
  },

  {
    name: "Reports",

    icon: "star" as IconName,

    color: "blue",

    category: "Insights",

    description: "Automated weekly digests of workspace activity and storage.",

    installed: false,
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

const statusClass: Record<CatalogStatus, string> = {
  Draft: "draft",

  Validated: "validated",

  Published: "published",

  Deployed: "deployed",
}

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
            type="button"
            className={mode === "Quick" ? "active" : ""}
            onClick={() => setMode("Quick")}
          >
            <Icon name="wand" size={13} />
            Quick build
          </button>
          <button
            type="button"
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
            <span className={`status-label ${statusClass[entry.status]}`}>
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

function CreateModule({ navigate }: { navigate: (screen: Screen) => void }) {
  const modes = [
    {
      icon: "puzzle" as IconName,
      eyebrow: "Базовый режим",
      title: "Без кода",
      description: "Для пользователей без навыков программирования",
      features: [
        "Веб-хуки (триггеры → действия)",
        "Конструктор форм (drag-and-drop)",
        "Расписания (cron без кода)",
        "Интеграции между модулями",
      ],
      hint: "💡 Начните с этого, если не уверены",
      className: "create-mode-card no-code",
    },
    {
      icon: "code" as IconName,
      eyebrow: "Расширенный режим",
      title: "Для разработчиков",
      description: "Полный контроль: код, хуки, UI-слоты, API",
      features: [
        "manifest.yml",
        "Кастомные хуки (bash/python)",
        "UI-слоты (HTML/CSS/JS)",
        "Интеграции с внешними API",
      ],
      hint: null,
      className: "create-mode-card code",
    },
  ]

  return (
    <div className="create-module-page">
      <div className="create-module-hero">
        <p className="eyebrow">Development / New module</p>
        <h1>Создание модуля</h1>
        <p className="page-description">
          Выберите подходящий режим. Начать можно без кода, а затем перейти к
          расширенным настройкам.
        </p>
      </div>
      <div className="create-mode-grid">
        {modes.map((mode) => (
          <article className={mode.className} key={mode.title}>
            <div className="create-mode-icon">
              <Icon name={mode.icon} size={22} />
            </div>
            <div className="create-mode-heading">
              <div>
                <span>{mode.eyebrow}</span>
                <h2>{mode.title}</h2>
              </div>
              <Icon name="chevron" size={15} />
            </div>
            <p className="create-mode-description">{mode.description}</p>
            <ul>
              {mode.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={13} />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="install-button create-mode-button"
              onClick={() =>
                navigate(
                  mode.title === "Без кода"
                    ? "CreateModuleBasic"
                    : "CreateModuleAdvanced",
                )
              }
            >
              Выбрать <Icon name="chevron" size={14} />
            </button>
            {mode.hint && <p className="create-mode-hint">{mode.hint}</p>}
          </article>
        ))}
      </div>
      <aside className="create-module-note">
        <span>💡</span>
        <p>
          <b>Начните с базового.</b> Потом можно перейти в расширенный — все
          настройки сохранятся и конвертируются в код.
        </p>
      </aside>
    </div>
  )
}

function BasicModuleBuilder({
  notify,
  navigate,
}: {
  notify: (message: string) => void
  navigate: (screen: Screen) => void
}) {
  type FormField = {
    id: number
    icon: string
    name: string
    type: string
  }
  const fieldTypes = [
    { label: "Текст", icon: "📝" },
    { label: "Число", icon: "🔢" },
    { label: "Дата", icon: "📅" },
    { label: "Файл", icon: "📎" },
    { label: "Выбор", icon: "☷" },
  ]
  const [name, setName] = useState("Учёт заявок")
  const [description, setDescription] = useState(
    "Управление входящими заявками и сроками их выполнения.",
  )
  const [selectedIcon, setSelectedIcon] = useState("📋")
  const [fields, setFields] = useState<FormField[]>([
    { id: 1, icon: "📝", name: "Название заявки", type: "Текст" },
    { id: 2, icon: "🔢", name: "Приоритет", type: "Число" },
    { id: 3, icon: "📅", name: "Срок", type: "Дата" },
    { id: 4, icon: "📎", name: "Вложения", type: "Файл" },
  ])
  const [scheduleEnabled, setScheduleEnabled] = useState(false)
  const [integrations, setIntegrations] = useState({
    chat: true,
    mail: true,
    calendar: false,
    cloud: false,
  })

  const addField = (fieldType: (typeof fieldTypes)[number]) => {
    setFields((current) => [
      ...current,
      {
        id: Date.now(),
        icon: fieldType.icon,
        name: `Новое поле (${fieldType.label.toLowerCase()})`,
        type: fieldType.label,
      },
    ])
    notify(`Добавлено поле «${fieldType.label}»`)
  }

  const removeField = (id: number) => {
    setFields((current) => current.filter((field) => field.id !== id))
    notify("Поле удалено")
  }

  const publish = () => {
    if (!name.trim()) {
      notify("Укажите имя модуля перед публикацией")
      return
    }
    notify(`Модуль «${name.trim()}» опубликован`)
  }

  return (
    <div className="basic-builder-page">
      <div className="basic-builder-breadcrumb">
        <button type="button" onClick={() => navigate("CreateModule")}>
          Конструктор
        </button>
        <Icon name="chevron" size={12} />
        <b>Базовый режим</b>
      </div>
      <div className="basic-builder-head">
        <div>
          <p className="eyebrow">No-code module builder</p>
          <h1>Базовый конструктор модуля</h1>
          <p className="page-description">
            Соберите рабочий модуль без кода — шаг за шагом.
          </p>
        </div>
        <span className="basic-builder-status">
          <i /> Черновик сохраняется автоматически
        </span>
      </div>

      <div className="basic-builder-steps">
        <section className="basic-builder-step">
          <div className="basic-step-heading">
            <span>01</span>
            <div>
              <p>Шаг 1</p>
              <h2>Основная информация</h2>
            </div>
          </div>
          <div className="basic-form-grid">
            <label>
              <span>Имя модуля</span>
              <input value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label className="basic-description-field">
              <span>Описание</span>
              <textarea
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </label>
            <div>
              <span className="basic-field-label">Иконка</span>
              <div className="basic-icon-picker">
                {["📋", "✉", "☁", "💬", "📊", "⚙"].map((icon) => (
                  <button
                    type="button"
                    className={selectedIcon === icon ? "selected" : ""}
                    key={icon}
                    onClick={() => setSelectedIcon(icon)}
                    aria-label={`Выбрать иконку ${icon}`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="basic-builder-step">
          <div className="basic-step-heading">
            <span>02</span>
            <div>
              <p>Шаг 2</p>
              <h2>Конструктор формы</h2>
            </div>
          </div>
          <div className="basic-field-toolbar">
            {fieldTypes.map((fieldType) => (
              <button type="button" key={fieldType.label} onClick={() => addField(fieldType)}>
                <b>+</b> {fieldType.icon} {fieldType.label}
              </button>
            ))}
          </div>
          <div className="basic-field-list">
            {fields.map((field) => (
              <div className="basic-form-field" key={field.id}>
                <span className="basic-form-field-icon">{field.icon}</span>
                <div>
                  <b>{field.name}</b>
                  <small>{field.type}</small>
                </div>
                <div className="basic-form-field-actions">
                  <button type="button" aria-label={`Редактировать ${field.name}`} onClick={() => notify("Редактирование поля доступно в следующем шаге")}>✎</button>
                  <button type="button" aria-label={`Удалить ${field.name}`} onClick={() => removeField(field.id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="basic-builder-step">
          <div className="basic-step-heading">
            <span>03</span>
            <div>
              <p>Шаг 3</p>
              <h2>Веб-хуки</h2>
            </div>
          </div>
          <div className="basic-webhook-card">
            <div>
              <small>КОГДА</small>
              <b>Новая заявка создана</b>
              <span>→</span>
              <small>ТО</small>
              <b>Уведомление в чат #urgent</b>
            </div>
            <div className="basic-card-actions">
              <button type="button" onClick={() => notify("Редактор веб-хука открыт")}>✎ Редактировать</button>
              <button type="button" onClick={() => notify("Веб-хук удалён")}>🗑 Удалить</button>
            </div>
          </div>
          <button type="button" className="basic-add-button" onClick={() => notify("Новый веб-хук добавлен")}>
            <Icon name="plus" size={13} /> Добавить хук
          </button>
        </section>

        <section className="basic-builder-step">
          <div className="basic-step-heading">
            <span>04</span>
            <div>
              <p>Шаг 4</p>
              <h2>Расписание <small>(опционально)</small></h2>
            </div>
          </div>
          <label className="basic-schedule-toggle">
            <input type="checkbox" checked={scheduleEnabled} onChange={(event) => setScheduleEnabled(event.target.checked)} />
            <span>Запускать по расписанию</span>
          </label>
          <div className={`basic-schedule-row ${scheduleEnabled ? "" : "disabled"}`}>
            <span>Каждый день</span>
            <span>в</span>
            <input type="time" defaultValue="09:00" disabled={!scheduleEnabled} />
            <span>→</span>
            <input defaultValue="Собрать статистику" disabled={!scheduleEnabled} />
          </div>
        </section>

        <section className="basic-builder-step">
          <div className="basic-step-heading">
            <span>05</span>
            <div>
              <p>Шаг 5</p>
              <h2>Интеграции</h2>
            </div>
          </div>
          <div className="basic-integrations">
            {[
              ["chat", "💬", "Чат"],
              ["mail", "✉", "Почта"],
              ["calendar", "📅", "Календарь"],
              ["cloud", "☁", "Облака"],
            ].map(([key, icon, label]) => (
              <label className="basic-integration" key={key}>
                <input
                  type="checkbox"
                  checked={integrations[key as keyof typeof integrations]}
                  onChange={() =>
                    setIntegrations((current) => ({
                      ...current,
                      [key]: !current[key as keyof typeof integrations],
                    }))
                  }
                />
                <span>{icon}</span> {label}
              </label>
            ))}
          </div>
        </section>
      </div>

      <aside className="basic-advanced-note">
        <span>💻</span>
        <p><b>Нужно больше контроля?</b> Все настройки сохранятся.</p>
        <button type="button" onClick={() => navigate("Builder")}>
          Перейти в расширенный режим <Icon name="chevron" size={13} />
        </button>
      </aside>
      <div className="basic-builder-footer">
        <button type="button" className="text-button" onClick={() => navigate("CreateModule")}>
          ← Назад
        </button>
        <div>
          <button type="button" className="secondary-button" onClick={() => notify("Черновик сохранён")}>Черновик</button>
          <button type="button" className="secondary-button" onClick={() => notify("Тестовый запуск выполнен")}>Тест</button>
          <button type="button" className="install-button" onClick={publish}>Опубликовать</button>
        </div>
      </div>
    </div>
  )
}

function AdvancedModuleBuilder({
  notify,
  navigate,
}: {
  notify: (message: string) => void
  navigate: (screen: Screen) => void
}) {
  const files = {
    "manifest.yml": `name: my-module
slug: my-module
version: 0.1.0
type: module
hooks:
  on_create: hooks/on_create.sh
  on_update: hooks/on_update.sh`,
    "hooks/on_create.sh": `#!/usr/bin/env bash

set -euo pipefail

echo "Creating module resource..."
./scripts/notify.sh "$MODULE_ID"`,
    "ui/widget.html": `<article class="module-widget">
  <span class="module-widget__label">Заявки</span>
  <strong data-bind="open-count">12</strong>
  <small>открытых заявок</small>
</article>`,
  }
  const tabs = Object.keys(files) as Array<keyof typeof files>
  const [activeFile, setActiveFile] = useState<keyof typeof files>("manifest.yml")
  const [fileContents, setFileContents] = useState(files)
  const [previewVisible, setPreviewVisible] = useState(true)

  const lineCount = fileContents[activeFile].split("\n").length

  return (
    <div className="advanced-builder-page">
      <div className="advanced-builder-breadcrumb">
        <button type="button" onClick={() => navigate("CreateModule")}>
          Конструктор
        </button>
        <Icon name="chevron" size={12} />
        <b>Расширенный режим</b>
      </div>
      <div className="advanced-builder-head">
        <div>
          <p className="eyebrow">Code-first module builder</p>
          <h1>Расширенный конструктор</h1>
          <p className="page-description">
            Управляйте файлами, хуками и UI-слотами напрямую в коде.
          </p>
        </div>
        <button
          type="button"
          className="advanced-preview-toggle"
          onClick={() => setPreviewVisible((visible) => !visible)}
        >
          <Icon name="eye" size={14} />
          {previewVisible ? "Скрыть превью" : "Показать превью"}
        </button>
      </div>
      <div className={`advanced-workspace ${previewVisible ? "" : "preview-hidden"}`}>
        <aside className="advanced-files">
          <div className="advanced-panel-heading">
            <div>
              <span>Файлы модуля</span>
              <b>my-module/</b>
            </div>
            <div className="advanced-file-actions">
              <button type="button" onClick={() => notify("Создание файла доступно в редакторе")}>
                + Файл
              </button>
              <button type="button" onClick={() => notify("Создание папки доступно в редакторе")}>
                + Папка
              </button>
            </div>
          </div>
          <div className="advanced-file-tree">
            <button type="button" className="advanced-tree-root">📁 my-module/</button>
            <button type="button" className={`advanced-tree-file ${activeFile === "manifest.yml" ? "active" : ""}`} onClick={() => setActiveFile("manifest.yml")}>
              📄 manifest.yml
            </button>
            <span className="advanced-tree-folder">📁 hooks/</span>
            <button type="button" className={`advanced-tree-file nested ${activeFile === "hooks/on_create.sh" ? "active" : ""}`} onClick={() => setActiveFile("hooks/on_create.sh")}>
              📄 on_create.sh
            </button>
            <button type="button" className="advanced-tree-file nested" onClick={() => notify("Файл on_update.sh выбран")}>
              📄 on_update.sh
            </button>
            <span className="advanced-tree-folder">📁 ui/</span>
            <button type="button" className={`advanced-tree-file nested ${activeFile === "ui/widget.html" ? "active" : ""}`} onClick={() => setActiveFile("ui/widget.html")}>
              📄 widget.html
            </button>
            <button type="button" className="advanced-tree-file">📄 README.md</button>
          </div>
        </aside>
        <section className="advanced-editor-panel">
          <div className="advanced-tabs">
            {tabs.map((tab) => (
              <button type="button" className={activeFile === tab ? "active" : ""} key={tab} onClick={() => setActiveFile(tab)}>
                {tab}
              </button>
            ))}
          </div>
          <div className="advanced-editor">
            <div className="advanced-line-numbers" aria-hidden="true">
              {Array.from({ length: lineCount }, (_, index) => <span key={index}>{index + 1}</span>)}
            </div>
            <textarea
              spellCheck={false}
              value={fileContents[activeFile]}
              onChange={(event) =>
                setFileContents((current) => ({
                  ...current,
                  [activeFile]: event.target.value,
                }))
              }
              aria-label={`Редактор ${activeFile}`}
            />
          </div>
        </section>
        {previewVisible && (
          <aside className="advanced-preview">
            <div className="advanced-preview-heading">
              <div>
                <span>Превью</span>
                <h2>Превью UI-слота</h2>
              </div>
              <Icon name="eye" size={15} />
            </div>
            <div className="advanced-dashboard-preview">
              <div className="advanced-preview-topbar">
                <b>SHDB</b>
                <span>Дашборд</span>
                <span>Модули</span>
              </div>
              <div className="advanced-widget">
                <small>ЗАЯВКИ</small>
                <strong>12</strong>
                <span>открытых заявок</span>
                <div className="advanced-widget-chart"><i /><i /><i /><i /><i /></div>
              </div>
            </div>
            <p className="advanced-preview-caption">
              Так UI-слот будет выглядеть внутри рабочего дашборда.
            </p>
          </aside>
        )}
      </div>
      <aside className="advanced-basic-note">
        <span>🧩</span>
        <p><b>Хотите вернуться в визуальный режим?</b> Код сохранится.</p>
        <button type="button" onClick={() => navigate("CreateModuleBasic")}>
          Вернуться в базовый режим <span>←</span>
        </button>
      </aside>
      <div className="advanced-builder-footer">
        <div>
          {["Сохранить", "Проверить", "▶ Собрать", "Тест", "Опубликовать"].map((label) => (
            <button
              type="button"
              className={label === "Опубликовать" ? "install-button" : "secondary-button"}
              key={label}
              onClick={() => notify(`${label.replace("▶ ", "")}: операция выполнена`)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Docs({ notify }: { notify: (message: string) => void }) {
  const sections = [
    ["quick-start", "Быстрый старт"],
    ["module-structure", "Структура модуля"],
    ["manifest", "manifest.yml"],
    ["hooks", "Хуки и события"],
    ["submodules", "Подмодули"],
    ["ui-slots", "UI-слоты"],
    ["permissions", "Права и безопасность"],
    ["build", "Сборка и публикация"],
    ["api", "API панели"],
  ] as const
  const [activeSection, setActiveSection] = useState("quick-start")
  const activeTitle =
    sections.find(([id]) => id === activeSection)?.[1] ?? "Быстрый старт"

  const downloadPdf = () => {
    window.print()
    notify("Открыто окно печати — выберите «Сохранить как PDF»")
  }

  return (
    <div className="docs-page">
      <aside className="docs-sidebar">
        <div className="docs-sidebar-heading">
          <Icon name="book" size={16} />
          <div>
            <span>SHDB</span>
            <b>Документация</b>
          </div>
        </div>
        <nav aria-label="Разделы документации">
          {sections.map(([id, label]) => (
            <button
              type="button"
              className={activeSection === id ? "active" : ""}
              key={id}
              onClick={() => setActiveSection(id)}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="docs-content">
        <div className="docs-content-head">
          <div>
            <p className="eyebrow">Module platform / Documentation</p>
            <h1>{activeTitle}</h1>
            <p className="page-description">
              Свой модуль — это папка. Кинул в modules/, описал в манифесте,
              собрал. Панель сама подхватит.
            </p>
          </div>
          <button type="button" className="secondary-button docs-download" onClick={downloadPdf}>
            📥 Скачать PDF
          </button>
        </div>
        {activeSection === "quick-start" ? (
          <div className="docs-article">
            <DocsStep number="1" title="Создай скелет">
              <pre>{`my-module/
  manifest.yml
  hooks/
    on_create.sh
  ui/
    widget.html
  README.md`}</pre>
            </DocsStep>
            <DocsStep number="2" title="Опиши манифест">
              <pre>{`name: Учёт заявок
slug: tickets
version: 0.3.1
type: module
depends_on: [chat, mail]
permissions: [chat:write, mail:send]`}</pre>
            </DocsStep>
            <DocsStep number="3" title="Подмодули">
              <pre>{`name: Срочные заявки
slug: urgent
type: submodule
parent: tickets`}</pre>
            </DocsStep>
            <DocsStep number="4" title="Хуки">
              <p>
                <code>on_install</code> выполняется при установке,{" "}
                <code>on_create</code> — при создании записи, а <code>cron</code>{" "}
                запускает задачу по расписанию.
              </p>
            </DocsStep>
            <DocsStep number="5" title="UI-слоты">
              <p>
                UI-слот — HTML-шаблон виджета, который панель разместит в
                выбранной области дашборда. Стили и скрипты можно хранить рядом.
              </p>
            </DocsStep>
            <DocsStep number="6" title="Сборка">
              <pre className="docs-command">{`shdb build my-module/
shdb publish my-module/`}</pre>
            </DocsStep>
          </div>
        ) : (
          <div className="docs-article docs-placeholder">
            <div className="docs-placeholder-icon"><Icon name="book" size={20} /></div>
            <h2>{activeTitle}</h2>
            <p>
              Здесь будут подробные правила, примеры конфигурации и рекомендации
              по безопасной публикации модулей.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

function DocsStep({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="docs-step">
      <div className="docs-step-number">{number}</div>
      <div className="docs-step-body">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Install({ notify, navigate }: { notify: (message: string) => void; navigate: (screen: Screen) => void }) {
  const modules = [
    { key: "mail", icon: "✉", name: "Почта", description: "Входящие, рассылки и автоответы", checked: true },
    { key: "cloud", icon: "☁", name: "Облака", description: "WebDAV-хранилище для команды", checked: true },
    { key: "chat", icon: "💬", name: "Чаты", description: "Командные каналы и уведомления", checked: false },
    { key: "calendar", icon: "📅", name: "Календарь", description: "События, встречи и напоминания", checked: false },
    { key: "passwords", icon: "🔐", name: "Пароли", description: "Безопасное хранение доступов", checked: false },
    { key: "wiki", icon: "📖", name: "Вики", description: "База знаний рабочего пространства", checked: false },
  ]
  const [selected, setSelected] = useState(
    () => Object.fromEntries(modules.map((module) => [module.key, module.checked])),
  )

  const toggleModule = (key: string) => {
    setSelected((current) => ({ ...current, [key]: !current[key] }))
  }

  const saveDraft = () => notify("Черновик установки сохранён")
  const start = () => {
    const count = Object.values(selected).filter(Boolean).length
    notify(`Запуск установки: выбрано модулей — ${count}`)
  }

  return (
    <div className="install-page">
      <div className="install-progress">
        {[
          ["✓", "Проверка", true],
          ["✓", "Домен", true],
          ["3", "Модули", false],
          ["4", "Почта", false],
          ["5", "Готово", false],
        ].map(([step, label, complete], index) => (
          <div className={`install-progress-step ${complete ? "complete" : ""} ${index === 2 ? "current" : ""}`} key={label as string}>
            <span>{step}</span>
            <b>{label}</b>
          </div>
        ))}
      </div>
      <div className="install-card">
        <div className="install-heading">
          <p className="eyebrow">Первый запуск · шаг 3 из 5</p>
          <h1>Выбирай чё надо</h1>
          <p>Подключи нужные модули сейчас — остальные можно добавить позже.</p>
        </div>
        <div className="install-module-grid">
          {modules.map((module) => (
            <label className={`install-module ${selected[module.key] ? "selected" : ""}`} key={module.key}>
              <input
                type="checkbox"
                checked={Boolean(selected[module.key])}
                onChange={() => toggleModule(module.key)}
              />
              <span className="install-module-icon">{module.icon}</span>
              <span className="install-module-copy">
                <b>{module.name}</b>
                <small>{module.description}</small>
              </span>
              <span className="install-check">✓</span>
            </label>
          ))}
        </div>
        <div className="install-footer">
          <button type="button" className="text-button" onClick={() => navigate("Home")}>
            ← Назад
          </button>
          <div>
            <button type="button" className="secondary-button" onClick={saveDraft}>
              Сохранить черновик
            </button>
            <button type="button" className="install-button" onClick={start}>
              <Icon name="rocket" size={13} /> Запустить
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Audit({ notify }: { notify: (message: string) => void }) {
  type AuditEntry = {
    time: string
    user: string
    action: string
    object: string
    ip: string
    event: string
  }
  const initialEntries: AuditEntry[] = [
    { time: "10:32", user: "ilmel", action: "вход", object: "—", ip: "192.168.1.10", event: "auth" },
    { time: "10:15", user: "raina", action: "создал заявку", object: "#142", ip: "192.168.1.25", event: "request" },
    { time: "09:58", user: "sova", action: "обновил модуль", object: "Чаты v3.1.0", ip: "192.168.1.30", event: "module" },
    { time: "09:41", user: "ilmel", action: "изменил права", object: "Команда", ip: "192.168.1.10", event: "security" },
    { time: "09:20", user: "raina", action: "вышел", object: "—", ip: "192.168.1.25", event: "auth" },
  ]
  const [entries, setEntries] = useState(initialEntries)
  const [eventFilter, setEventFilter] = useState("all")
  const [userFilter, setUserFilter] = useState("all")
  const [period, setPeriod] = useState("7")

  const visibleEntries = entries.filter(
    (entry) =>
      (eventFilter === "all" || entry.event === eventFilter) &&
      (userFilter === "all" || entry.user === userFilter),
  )

  const exportCsv = () => {
    const header = "Время,Пользователь,Действие,Объект,IP"
    const body = visibleEntries
      .map((entry) =>
        [entry.time, entry.user, entry.action, entry.object, entry.ip]
          .map((value) => `"${value.replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n")
    const blob = new Blob([`${header}\n${body}`], {
      type: "text/csv;charset=utf-8",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "shdb-audit.csv"
    link.click()
    URL.revokeObjectURL(url)
    notify(`Экспортировано событий: ${visibleEntries.length}`)
  }

  const clearOld = () => {
    setEntries([])
    notify("Старые записи аудита очищены")
  }

  return (
    <div className="audit-page">
      <div className="audit-head">
        <div>
          <p className="eyebrow">Administration / Security</p>
          <h1>Аудит</h1>
          <p className="page-description">
            История действий пользователей и изменений в рабочем пространстве.
          </p>
        </div>
        <div className="audit-actions">
          <button type="button" className="secondary-button" onClick={exportCsv}>
            📥 Экспорт CSV
          </button>
          <button type="button" className="danger-button" onClick={clearOld}>
            🗑 Очистить старые
          </button>
        </div>
      </div>
      <div className="audit-toolbar">
        <label>
          <span>Событие</span>
          <select value={eventFilter} onChange={(event) => setEventFilter(event.target.value)}>
            <option value="all">Все события</option>
            <option value="auth">Вход и выход</option>
            <option value="request">Заявки</option>
            <option value="module">Модули</option>
            <option value="security">Безопасность</option>
          </select>
        </label>
        <label>
          <span>Пользователь</span>
          <select value={userFilter} onChange={(event) => setUserFilter(event.target.value)}>
            <option value="all">Все пользователи</option>
            <option value="ilmel">ilmel</option>
            <option value="raina">raina</option>
            <option value="sova">sova</option>
          </select>
        </label>
        <label>
          <span>Период</span>
          <select value={period} onChange={(event) => setPeriod(event.target.value)}>
            <option value="7">За 7 дней</option>
            <option value="30">За 30 дней</option>
            <option value="all">За всё время</option>
          </select>
        </label>
      </div>
      <div className="audit-table-wrap">
        <table className="audit-table">
          <thead>
            <tr>
              <th>Время</th>
              <th>Пользователь</th>
              <th>Действие</th>
              <th>Объект</th>
              <th>IP</th>
            </tr>
          </thead>
          <tbody>
            {visibleEntries.map((entry) => (
              <tr key={`${entry.time}-${entry.user}-${entry.action}`}>
                <td><span className="audit-time">{entry.time}</span></td>
                <td><b className="audit-user">{entry.user}</b></td>
                <td>{entry.action}</td>
                <td><span className="audit-object">{entry.object}</span></td>
                <td><code>{entry.ip}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleEntries.length === 0 && (
          <div className="audit-empty">
            <Icon name="files" size={20} />
            <p>Записей по выбранным фильтрам нет.</p>
          </div>
        )}
      </div>
      <p className="audit-summary">Показано событий: {visibleEntries.length} · период: {period === "all" ? "за всё время" : `${period} дней`}</p>
    </div>
  )
}

function SystemSettings({ notify }: { notify: (message: string) => void }) {
  type Tab = "security" | "global" | "backups" | "core"
  const defaults = {
    require2fa: false,
    lockout: false,
    auditLog: false,
    passwordLength: "8",
    domain: "shdb.local",
    timezone: "Europe/Moscow",
    language: "Русский",
    dailyBackup: true,
    preUpdateSnapshot: true,
    storage: "Локальное",
    updateChannel: "Стабильный",
  }
  const [tab, setTab] = useState<Tab>("security")
  const [settings, setSettings] = useState(defaults)
  const update = <K extends keyof typeof defaults>(key: K, value: (typeof defaults)[K]) =>
    setSettings((current) => ({ ...current, [key]: value }))
  const toggle = (key: "require2fa" | "lockout" | "auditLog" | "dailyBackup" | "preUpdateSnapshot") =>
    update(key, !settings[key])

  const save = () => notify("Системные настройки сохранены")
  const reset = () => {
    setSettings(defaults)
    notify("Системные настройки сброшены")
  }

  return (
    <div className="system-settings-page">
      <div className="system-settings-head">
        <div>
          <p className="eyebrow">Administration / System</p>
          <h1>Системные настройки</h1>
          <p className="page-description">Глобальные параметры панели, безопасности и обновлений.</p>
        </div>
        <div className="system-settings-actions">
          <button type="button" className="secondary-button" onClick={reset}>Сбросить</button>
          <button type="button" className="install-button" onClick={save}>Сохранить</button>
        </div>
      </div>
      <div className="system-settings-tabs" role="tablist">
        {[
          ["security", "Безопасность", "shield"],
          ["global", "Глобальная", "globe"],
          ["backups", "Бэкапы", "download"],
          ["core", "Ядро", "settings"],
        ].map(([key, label, icon]) => (
          <button type="button" role="tab" aria-selected={tab === key} className={tab === key ? "active" : ""} key={key} onClick={() => setTab(key as Tab)}>
            <Icon name={icon as IconName} size={14} /> {label}
          </button>
        ))}
      </div>
      <section className="system-settings-card">
        {tab === "security" && (
          <>
            <div className="system-section-title"><h2>Безопасность</h2><p>Защитите доступ к рабочему пространству.</p></div>
            <div className="system-toggle-list">
              {[
                ["require2fa", "Требовать 2FA для всех"],
                ["lockout", "Блокировать после 5 неудачных входов"],
                ["auditLog", "Логировать все действия"],
              ].map(([key, label]) => (
                <label className="system-toggle-row" key={key}>
                  <span>{label}</span>
                  <input type="checkbox" checked={settings[key as keyof typeof settings] as boolean} onChange={() => toggle(key as "require2fa" | "lockout" | "auditLog")} />
                </label>
              ))}
              <label className="system-setting-field">
                <span>Минимальная длина пароля</span>
                <input type="number" min="6" max="64" value={settings.passwordLength} onChange={(event) => update("passwordLength", event.target.value)} />
              </label>
            </div>
          </>
        )}
        {tab === "global" && (
          <>
            <div className="system-section-title"><h2>Глобальная</h2><p>Параметры, общие для всех пользователей.</p></div>
            <div className="system-form-grid">
              <label><span>Домен</span><input value={settings.domain} onChange={(event) => update("domain", event.target.value)} /></label>
              <label><span>Часовой пояс</span><select value={settings.timezone} onChange={(event) => update("timezone", event.target.value)}><option value="Europe/Moscow">Европа/Москва (UTC+3)</option><option value="Europe/London">Европа/Лондон (UTC+0)</option><option value="Asia/Tokyo">Азия/Токио (UTC+9)</option></select></label>
              <label><span>Язык</span><select value={settings.language} onChange={(event) => update("language", event.target.value)}><option>Русский</option><option>English</option></select></label>
            </div>
          </>
        )}
        {tab === "backups" && (
          <>
            <div className="system-section-title"><h2>Бэкапы</h2><p>Расписание резервного копирования и место хранения.</p></div>
            <div className="system-toggle-list">
              <label className="system-toggle-row"><span>Ежедневный бэкап в <input className="inline-time" type="time" value="03:00" readOnly /></span><input type="checkbox" checked={settings.dailyBackup} onChange={() => toggle("dailyBackup")} /></label>
              <label className="system-toggle-row"><span>Делать снапшот перед обновлением</span><input type="checkbox" checked={settings.preUpdateSnapshot} onChange={() => toggle("preUpdateSnapshot")} /></label>
              <label className="system-setting-field"><span>Хранилище</span><select value={settings.storage} onChange={(event) => update("storage", event.target.value)}><option>Локальное</option><option>S3-совместимое</option><option>WebDAV</option></select></label>
            </div>
          </>
        )}
        {tab === "core" && (
          <>
            <div className="system-section-title"><h2>Ядро</h2><p>Версия платформы и канал обновлений.</p></div>
            <div className="system-core-version"><span>Версия</span><b>1.2.0</b><small>Установлена</small></div>
            <div className="system-form-grid"><label><span>Канал обновлений</span><select value={settings.updateChannel} onChange={(event) => update("updateChannel", event.target.value)}><option>Стабильный</option><option>Предварительный</option></select></label></div>
            <button type="button" className="secondary-button" onClick={() => notify("Проверка обновлений завершена: установлена последняя версия")}>Проверить обновления</button>
          </>
        )}
      </section>
      <div className="system-settings-bottom">
        <button type="button" className="secondary-button" onClick={reset}>Сбросить</button>
        <button type="button" className="install-button" onClick={save}>Сохранить</button>
      </div>
    </div>
  )
}

function MemberDashboard({
  notify,
  navigate,
}: {
  notify: (message: string) => void
  navigate: (screen: Screen) => void
}) {
  const quickAccess = [
    { icon: "✉", title: "Почта", value: "14", detail: "непрочитанных", color: "blue" },
    { icon: "📁", title: "Файлы", value: "2.3", detail: "GB", color: "violet" },
    { icon: "💬", title: "Чат", value: "3", detail: "новых", color: "green" },
    { icon: "📅", title: "Календарь", value: "2", detail: "события", color: "orange" },
  ]
  const activity = [
    ["10:32", "✉", "Письмо от", "sova@shdb.local"],
    ["09:15", "📁", "Файл", "report.pdf в /Документы"],
    ["Вчера", "📅", "Событие", "«Встреча с командой»"],
  ]
  const alerts = [
    ["🔄", "Обновление модуля Чаты", "Модуль обновлён до версии 3.1.0", "blue"],
    ["⚠", "Диск почти заполнен", "Свободно 12% места", "warning"],
    ["✅", "Бэкап выполнен", "Сегодня, 03:00", "success"],
  ]

  return (
    <div className="member-dashboard">
      <div className="member-dashboard-head">
        <div>
          <p className="eyebrow">Личный кабинет</p>
          <h1>Добро пожаловать, Иван!</h1>
          <p>Среда, 21 октября 2026</p>
        </div>
        <button type="button" className="member-dashboard-avatar" onClick={() => navigate("Profile")}>
          ИВ
        </button>
      </div>
      <section>
        <div className="member-section-heading">
          <div><p className="eyebrow">Быстрый доступ</p><h2>Всё нужное под рукой</h2></div>
        </div>
        <div className="member-quick-grid">
          {quickAccess.map((item) => (
            <button type="button" className={`member-quick-card ${item.color}`} key={item.title} onClick={() => notify(`${item.title}: раздел откроется в рабочей области`)}>
              <span className="member-quick-icon">{item.icon}</span>
              <span className="member-quick-copy"><b>{item.title}</b><strong>{item.value} <small>{item.detail}</small></strong></span>
              <Icon name="chevron" size={14} />
            </button>
          ))}
        </div>
      </section>
      <div className="member-dashboard-columns">
        <section className="member-dashboard-panel">
          <div className="member-section-heading"><div><p className="eyebrow">Последняя активность</p><h2>Что происходило</h2></div><Icon name="activity" size={16} /></div>
          <div className="member-activity-list">
            {activity.map(([time, icon, label, text]) => (
              <div className="member-activity-row" key={`${time}-${text}`}><time>{time}</time><span>{icon}</span><div><small>{label}</small><b>{text}</b></div></div>
            ))}
          </div>
        </section>
        <section className="member-dashboard-panel">
          <div className="member-section-heading"><div><p className="eyebrow">Уведомления</p><h2>Важные события</h2></div><button type="button" className="member-panel-link" onClick={() => navigate("Notifications")}>Все</button></div>
          <div className="member-alert-list">
            {alerts.map(([icon, title, text, tone]) => (
              <button type="button" className={`member-alert-row ${tone}`} key={title} onClick={() => notify(title)}><span>{icon}</span><div><b>{title}</b><small>{text}</small></div><Icon name="chevron" size={12} /></button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function ModuleBuilder({ notify, navigate }: { notify: (message: string) => void; navigate: (screen: Screen) => void }) {
  type ManifestType = "module" | "submodule" | "widget"
  type HookName = "on_install" | "on_create" | "on_update" | "on_delete" | "ui_slot" | "cron"
  type ManifestDraft = {
    name: string
    slug: string
    version: string
    type: ManifestType
    description: string
    dependsOn: string[]
    hooks: Record<HookName, boolean>
  }
  const hookOptions: Array<{
    key: HookName
    label: string
    file: string
  }> = [
    { key: "on_install", label: "on_install", file: "install.sh" },
    { key: "on_create", label: "on_create", file: "notify.sh" },
    { key: "on_update", label: "on_update", file: "migrate.sh" },
    { key: "on_delete", label: "on_delete", file: "cleanup.sh" },
    { key: "ui_slot", label: "ui_slot", file: "widgets/module.html" },
    { key: "cron", label: "cron", file: "jobs/nightly.sh" },
  ]
  const createDraft = (
    name = "Новый модуль",
    type: ManifestType = "module",
  ): ManifestDraft => ({
    name,
    slug: slugify(name),
    version: "0.1.0",
    type,
    description: "",
    dependsOn: type === "submodule" ? ["chat"] : [],
    hooks: {
      on_install: false,
      on_create: true,
      on_update: false,
      on_delete: false,
      ui_slot: type === "widget",
      cron: false,
    },
  })
  const [selected, setSelected] = useState("tickets")
  const [draft, setDraft] = useState<ManifestDraft>(() =>
    createDraft("Учёт заявок"),
  )
  const [saved, setSaved] = useState(true)
  const [validation, setValidation] = useState<string | null>(null)
  const updateDraft = <K extends keyof ManifestDraft,>(
    key: K,
    value: ManifestDraft[K],
  ) => {
    setDraft((current) => ({ ...current, [key]: value }))
    setSaved(false)
    setValidation(null)
  }
  const yaml = [
    `name: ${draft.name || "untitled"}`,
    `slug: ${draft.slug || "untitled"}`,
    `version: ${draft.version || "0.0.0"}`,
    `type: ${draft.type}`,
    `depends_on: [${draft.dependsOn.join(", ")}]`,
    "hooks:",
    ...hookOptions
      .filter(({ key }) => draft.hooks[key])
      .map(({ key, file }) => `  ${key}: ${file}`),
    "permissions: [chat:write, mail:send]",
  ].join("\n")
  const selectModule = (
    name: string,
    slug: string,
    type: ManifestType = "module",
  ) => {
    setSelected(slug)
    setDraft(createDraft(name, type))
    setSaved(true)
    setValidation(null)
  }
  const validate = () => {
    if (!draft.name.trim() || !draft.slug.trim()) {
      setValidation("Укажите имя и slug модуля.")
      return
    }
    if (!/^[a-z0-9-]+$/.test(draft.slug)) {
      setValidation(
        "Slug должен содержать только латинские буквы, цифры и дефисы.",
      )
      return
    }
    if (!/^\d+\.\d+\.\d+$/.test(draft.version)) {
      setValidation("Версия должна быть в формате semver, например 0.3.1.")
      return
    }
    setValidation("Manifest корректен: обязательные поля заполнены.")
    notify("Manifest проверен успешно")
  }
  return (
    <div className="constructor-page">
      <div className="constructor-head">
        <div>
          <p className="eyebrow">Development / Constructor</p>
          <h1>Конструктор модулей</h1>
          <p className="page-description">
            Соберите manifest.yml, хуки и UI-слот в одном рабочем пространстве.
          </p>
        </div>
        <div className="constructor-head-actions">
          <button type="button" className="text-button" onClick={() => navigate("CreateModule")}>
            <Icon name="plus" size={13} /> Новый модуль
          </button>
          <span className={`constructor-save-state ${saved ? "saved" : ""}`}>
            <i /> {saved ? "Сохранено локально" : "Есть несохранённые изменения"}
          </span>
        </div>
      </div>
      <div className="constructor-split">
        <aside className="constructor-tree">
          <div className="constructor-panel-head">
            <h2>Структура</h2>
            <span>4 модуля</span>
          </div>
          <div className="constructor-actions">
            <button
              type="button"
              onClick={() => selectModule("Новый модуль", "new-module")}
            >
              <Icon name="plus" size={13} /> Новый модуль
            </button>
            <button
              type="button"
              onClick={() =>
                selectModule("Новый подмодуль", "new-submodule", "submodule")
              }
            >
              <Icon name="blocks" size={13} /> Подмодуль
            </button>
          </div>
          <div
            className="module-tree"
            role="tree"
            aria-label="Структура модулей"
          >
            <div
              className={`tree-node root ${
                selected === "tickets" ? "selected" : ""
              }`}
              onClick={() => selectModule("Учёт заявок", "tickets")}
            >
              <span>📋</span>
              <b>Учёт заявок</b>
              <small>module</small>
            </div>
            <button
              type="button"
              className="tree-node child"
              onClick={() => notify("Открыт хук срочных заявок")}
            >
              └ <span>срочные</span>
              <small>hook</small>
            </button>
            <button
              type="button"
              className="tree-node child"
              onClick={() => notify("Открыт шаблон отчёта")}
            >
              └ <span>отчёт</span>
              <small>ui-slot</small>
            </button>
            <div
              className={`tree-node root ${
                selected === "mail" ? "selected" : ""
              }`}
              onClick={() => selectModule("Почта", "mail")}
            >
              <span>✉</span>
              <b>Почта</b>
              <small>module</small>
            </div>
            <button
              type="button"
              className="tree-node child"
              onClick={() => notify("Открыт хук рассылок")}
            >
              └ <span>рассылки</span>
              <small>hook</small>
            </button>
            <button
              type="button"
              className="tree-node child"
              onClick={() => notify("Открыт шаблон автоответов")}
            >
              └ <span>автоответы</span>
              <small>ui-slot</small>
            </button>
            <div
              className={`tree-node root ${
                selected === "cloud" ? "selected" : ""
              }`}
              onClick={() => selectModule("Облака", "cloud")}
            >
              <span>☁</span>
              <b>Облака</b>
              <small>module</small>
            </div>
            <div
              className={`tree-node root ${
                selected === "chat" ? "selected" : ""
              }`}
              onClick={() => selectModule("Чаты", "chat")}
            >
              <span>💬</span>
              <b>Чаты</b>
              <small>module</small>
            </div>
          </div>
          <div className="constructor-tip">
            <Icon name="help" size={15} />
            <span>
              Свой модуль — папка с <code>manifest.yml</code> + хуки + ui-слот
            </span>
          </div>
        </aside>
        <section className="constructor-editor">
          <div className="constructor-breadcrumb">
            <span>Модули</span>
            <Icon name="chevron" size={12} />
            <b>{draft.name}</b>
            <Icon name="chevron" size={12} />
            <span>manifest.yml</span>
          </div>
          <div className="constructor-editor-grid">
            <div className="manifest-form">
              <div className="constructor-section-title">
                <div>
                  <h2>Параметры модуля</h2>
                  <p>Основные поля manifest.yml</p>
                </div>
                <span className="manifest-type">{draft.type}</span>
              </div>
              <div className="manifest-fields">
                <label>
                  <span>Имя</span>
                  <input
                    value={draft.name}
                    onChange={(event) =>
                      updateDraft("name", event.target.value)
                    }
                  />
                </label>
                <label>
                  <span>Слаг</span>
                  <input
                    value={draft.slug}
                    onChange={(event) =>
                      updateDraft("slug", event.target.value)
                    }
                  />
                </label>
                <label>
                  <span>Версия</span>
                  <input
                    value={draft.version}
                    onChange={(event) =>
                      updateDraft("version", event.target.value)
                    }
                  />
                </label>
                <label>
                  <span>Тип</span>
                  <select
                    value={draft.type}
                    onChange={(event) =>
                      updateDraft("type", event.target.value as ManifestType)
                    }
                  >
                    <option value="module">Модуль</option>
                    <option value="submodule">Подмодуль</option>
                    <option value="widget">Виджет</option>
                  </select>
                </label>
                <label className="full">
                  <span>Описание</span>
                  <textarea
                    rows={3}
                    value={draft.description}
                    onChange={(event) =>
                      updateDraft("description", event.target.value)
                    }
                    placeholder="Что делает этот модуль?"
                  />
                </label>
              </div>
              <div className="constructor-section-title compact">
                <div>
                  <h2>Хуки и точки интеграции</h2>
                  <p>Выберите файлы, которые войдут в пакет.</p>
                </div>
              </div>
              <div className="hook-grid">
                {hookOptions.map(({ key, label }) => (
                  <label
                    className={`hook-option ${
                      draft.hooks[key] ? "active" : ""
                    }`}
                    key={key}
                  >
                    <input
                      type="checkbox"
                      checked={draft.hooks[key]}
                      onChange={(event) =>
                        updateDraft("hooks", {
                          ...draft.hooks,
                          [key]: event.target.checked,
                        })
                      }
                    />
                    <span>
                      <b>{label}</b>
                      <small>
                        {key === "ui_slot"
                          ? "HTML slot"
                          : key === "cron"
                            ? "Планировщик"
                            : "Lifecycle hook"}
                      </small>
                    </span>
                  </label>
                ))}
              </div>
              {validation && (
                <div
                  className={`constructor-validation ${
                    validation.startsWith("Manifest") ? "success" : "error"
                  }`}
                >
                  <Icon
                    name={validation.startsWith("Manifest") ? "check" : "help"}
                    size={14}
                  />
                  {validation}
                </div>
              )}
              <div className="constructor-buttons">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setSaved(true)
                    notify("Изменения сохранены локально")
                  }}
                >
                  <Icon name="check" size={13} /> Сохранить
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={validate}
                >
                  <Icon name="shield" size={13} /> Проверить
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    validate()
                    notify("Сборка модуля запущена")
                  }}
                >
                  <Icon name="rocket" size={13} /> Собрать
                </button>
              </div>
            </div>
            <aside className="manifest-preview constructor-preview">
              <div className="preview-head">
                <b>manifest.yml</b>
                <span>YAML</span>
              </div>
              <pre>{yaml}</pre>
              <small>Превью обновляется после каждого изменения формы.</small>
            </aside>
          </div>
        </section>
      </div>
    </div>
  )
}

function Workspace({
  notify,

  navigate,

  role,
}: {
  notify: (message: string) => void

  navigate: (screen: Screen) => void

  role: Role
}) {
  const account = demoAccounts[role]

  return (
    <>
      <PageHeading
        eyebrow="My workspace"
        title={`Good morning, ${account.name.split(" ")[0]}`}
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
              <p>Today · workspace schedule</p>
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
            onClick={() => notify("Notification settings opened")}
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
            onClick={() => notify("Notification settings opened")}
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
    </>
  )
}

function MemberProfile({ notify }: { notify: (message: string) => void }) {
  const [twoFactor, setTwoFactor] = useState(true)
  const [phone, setPhone] = useState("+7 999 123-45-67")
  const [department, setDepartment] = useState("Разработка")
  const [sessions, setSessions] = useState([
    { id: 1, device: "Chrome · Windows", place: "Москва", time: "сейчас", current: true },
    { id: 2, device: "Safari · iPhone", place: "Москва", time: "2 часа назад", current: false },
  ])
  const [passwords, setPasswords] = useState({ old: "", next: "", confirm: "" })

  const saveProfile = () => notify("Профиль сохранён")
  const changePassword = () => {
    if (!passwords.old || !passwords.next || passwords.next !== passwords.confirm) {
      notify("Проверьте поля нового пароля")
      return
    }
    setPasswords({ old: "", next: "", confirm: "" })
    notify("Пароль изменён")
  }
  const signOutOthers = () => {
    setSessions((current) => current.filter((session) => session.current))
    notify("Все остальные сессии завершены")
  }

  return (
    <div className="member-profile-page">
      <div className="member-profile-head">
        <div>
          <p className="eyebrow">Личный кабинет / Безопасность</p>
          <h1>Профиль и безопасность</h1>
          <p className="page-description">Управляйте личными данными и доступом к аккаунту.</p>
        </div>
      </div>
      <div className="member-profile-grid">
        <section className="member-profile-card">
          <div className="member-profile-card-title"><h2>Личные данные</h2><p>Информация вашего аккаунта</p></div>
          <div className="member-avatar-editor">
            <span>ИП</span>
            <button type="button" aria-label="Изменить аватар" onClick={() => notify("Выбор аватара открыт")}><Icon name="upload" size={12} /></button>
          </div>
          <div className="member-profile-form">
            <label><span>Имя</span><input defaultValue="Иван Петров" /></label>
            <label><span>Email</span><input value="ivan@shdb.local" readOnly /></label>
            <label><span>Телефон</span><input value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
            <label><span>Отдел</span><select value={department} onChange={(event) => setDepartment(event.target.value)}><option>Разработка</option><option>Поддержка</option><option>Продажи</option></select></label>
          </div>
          <button type="button" className="install-button" onClick={saveProfile}>Сохранить</button>
        </section>
        <div className="member-security-column">
          <section className="member-profile-card">
            <div className="member-profile-card-title"><h2>Сменить пароль</h2><p>Используйте сложный пароль длиной от 8 символов.</p></div>
            <div className="member-profile-form password-fields">
              <label><span>Старый пароль</span><input type="password" value={passwords.old} onChange={(event) => setPasswords({ ...passwords, old: event.target.value })} /></label>
              <label><span>Новый пароль</span><input type="password" value={passwords.next} onChange={(event) => setPasswords({ ...passwords, next: event.target.value })} /></label>
              <label><span>Подтвердить пароль</span><input type="password" value={passwords.confirm} onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })} /></label>
            </div>
            <button type="button" className="secondary-button" onClick={changePassword}>Изменить пароль</button>
          </section>
          <section className="member-profile-card member-twofa-card">
            <div><h2>Двухфакторная аутентификация</h2><p>Дополнительная защита при входе в аккаунт.</p></div>
            <label className="member-check-toggle"><input type="checkbox" checked={twoFactor} onChange={(event) => { setTwoFactor(event.target.checked); notify(event.target.checked ? "2FA включена" : "2FA отключена") }} /><span /></label>
          </section>
          <section className="member-profile-card sessions-card member-sessions-card">
            <div className="member-profile-card-title"><h2>Активные сессии</h2><p>Устройства, на которых открыт ваш аккаунт.</p></div>
            <div className="member-session-list">
              {sessions.map((session) => (
                <div className="member-session-row" key={session.id}><span className="member-session-icon"><Icon name={session.device.startsWith("Safari") ? "phone" : "monitor"} size={15} /></span><div><b>{session.device}</b><small>{session.place} · {session.time}</small></div>{session.current && <em>Эта сессия</em>}</div>
              ))}
            </div>
            <button type="button" className="danger-text" onClick={signOutOthers}>Завершить все кроме этой</button>
          </section>
        </div>
      </div>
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
          <h2>{account.name}</h2>
          <p>{account.jobTitle}</p>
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
                  <input defaultValue={first} />
                </label>
                <label>
                  <span>Last name</span>
                  <input defaultValue={rest.join(" ")} />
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
                  <input defaultValue={account.jobTitle} />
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

  const memberAccess = ["Почта", "Облака", "Чаты"]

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
            ).map((module) => (
              <ShdbModuleCard
                key={module.name}
                module={module}
                notify={notify}
                canConfigure={!isMember}
              />
            ))}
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

const backupRows = [
  {
    module: "✉ Почта",
    last: "—",
    size: "—",
    schedule: "03:00",
    status: "error" as const,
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
}: {
  notify: (message: string) => void

  role: Role
}) {
  const isOwner = role === "owner"

  const isDeveloper = role === "developer"

  // Участник: только модули, к которым у него доступ (демо-назначение как на Home)

  const memberAccess = ["Почта", "Облака", "Чаты"]

  const rows = backupRows.filter((row) => {
    if (isOwner) return true

    if (isDeveloper) return !row.ownerOnly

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
            <button
              className="sh-btn primary"
              onClick={() =>
                notify(
                  isOwner
                    ? "Ручной прогон бэкапа запущен: все модули (почта — приоритет)"
                    : "Прогон бэкапа ваших модулей (auth-core, ticketboard) запущен",
                )
              }
            >
              ↻ Запустить бэкап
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
              <button
                className="sh-btn sm ghost"
                onClick={() => notify("smtp-backup перезапущен вручную")}
              >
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
                const failed = row.status === "error"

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
                        <span className="sh-badge err">
                          <i />
                          Ошибка
                        </span>
                      ) : (
                        <span className="sh-badge ok">
                          <i />
                          ОК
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
                          onClick={() =>
                            notify("smtp-backup перезапущен вручную")
                          }
                        >
                          Повторить
                        </button>
                      ) : isOwner ? (
                        <button
                          className="sh-btn sm ghost"
                          onClick={() =>
                            notify(
                              `Откат ${row.module} на снапшот ${row.last} требует подтверждения в Настройках → Безопасность`,
                            )
                          }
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
    Object.fromEntries(storeApps.map((app) => [app.name, app.installed])),
  )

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

  const visible = allApps.filter(
    (app) =>
      (filter === "All" ||
        (filter === "Installed" && isInstalled(app)) ||
        (filter === "Available" && !isInstalled(app))) &&
      (app.name.toLowerCase().includes(query.toLowerCase()) ||
        app.description.toLowerCase().includes(query.toLowerCase())),
  )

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
          onClick={() => notify("Sorted by popularity")}
        >
          Sorted by popularity <Icon name="chevron" size={12} />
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
            className={
              isInstalled(storeApps[0]) ? "secondary-button" : "install-button"
            }
            onClick={() => {
              setInstalled((current) => ({ ...current, Video: true }))

              notify(
                isInstalled(storeApps[0])
                  ? "Video opened"
                  : "Video installation started",
              )
            }}
          >
            <Icon
              name={isInstalled(storeApps[0]) ? "eye" : "download"}
              size={13}
            />
            {isInstalled(storeApps[0]) ? "Open Video" : "Install for team"}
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
                  setInstalled((current) => ({ ...current, [app.name]: true }))

                  notify(`${app.name} installation started`)
                }
              }}
            >
              {isInstalled(app) ? "Manage" : "Install"}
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

function Members({ notify }: { notify: (message: string) => void }) {
  const [page, setPage] = useState(0)

  const [query, setQuery] = useState("")

  const [filter, setFilter] = useState<"Everyone" | "Admins" | "Members">(
    "Everyone",
  )

  const perPage = 4

  const filteredMembers = teamMembers.filter((member) => {
    const matchesQuery =
      member.name.toLowerCase().includes(query.toLowerCase()) ||
      member.email.toLowerCase().includes(query.toLowerCase())

    const matchesFilter =
      filter === "Everyone" ||
      (filter === "Admins" &&
        (member.role === "Admin" || member.role === "Owner")) ||
      (filter === "Members" && member.role === "Member")

    return matchesQuery && matchesFilter
  })

  const pages = Math.max(1, Math.ceil(filteredMembers.length / perPage))

  const currentPage = Math.min(page, pages - 1)

  const slice = filteredMembers.slice(
    currentPage * perPage,
    currentPage * perPage + perPage,
  )

  const activeCount = teamMembers.filter(
    (member) => member.status === "active",
  ).length

  const pendingCount = teamMembers.filter(
    (member) => member.status === "invited",
  ).length

  return (
    <>
      <PageHeading
        eyebrow="Administration"
        title="Team members"
        description="Invite people and control their access to workspace modules."
        action={
          <button
            className="primary-button"
            onClick={() => notify("Invitation sent")}
          >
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
            <b>{teamMembers.length}</b>
            <small>Total members</small>
          </p>
        </div>
        <div>
          <span className="stat-icon">
            <Icon name="check" size={16} />
          </span>
          <p>
            <b>{activeCount}</b>
            <small>Active now</small>
          </p>
        </div>
        <div>
          <span className="stat-icon">
            <Icon name="clock" size={16} />
          </span>
          <p>
            <b>{pendingCount}</b>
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
              <span>
                <button
                  className="role-button"
                  onClick={() => notify(`${member.name} is ${member.role}`)}
                >
                  {member.role} <Icon name="chevron" size={11} />
                </button>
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
              <button
                className="icon-button"
                aria-label={`More options for ${member.name}`}
                onClick={() => notify(`Actions for ${member.name}`)}
              >
                <Icon name="more" size={15} />
              </button>
            </div>
          ))}
        </div>
        <div className="table-footer">
          <span>
            {filteredMembers.length === 0
              ? "No members found"
              : `Showing ${currentPage * perPage + 1}–${Math.min(
                  (currentPage + 1) * perPage,

                  filteredMembers.length,
                )} of ${filteredMembers.length} members`}
          </span>
          <div>
            <button
              disabled={currentPage === 0}
              onClick={() => setPage(currentPage - 1)}
            >
              Previous
            </button>
            <button
              disabled={currentPage >= pages - 1}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </>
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

  const toggle = (key: string, label: string) => {
    setToggles((current) => ({ ...current, [key]: !current[key] }))

    notify(`${label} ${toggles[key] ? "disabled" : "enabled"}`)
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
                  onClick={() => notify("Audit log exported")}
                >
                  <Icon name="eye" size={13} />
                  Export audit log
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
                  <input defaultValue="Standard (read)" />
                </label>
                <label>
                  <span>Update window</span>
                  <input defaultValue="02:00 – 04:00 CET" />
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
                <span>Last backup: today 01:00 · 41.2 GB</span>
                <button
                  className="secondary-button"
                  onClick={() => notify("Restoring from May 18…")}
                >
                  <Icon name="refresh" size={13} />
                  Restore
                </button>
                <button
                  className="primary-button"
                  onClick={() => notify("Manual backup started")}
                >
                  Back up now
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
                    <input placeholder="name@northstar.dev" />
                  </label>
                </div>
                <div className="settings-actions">
                  <button
                    className="secondary-button"
                    onClick={() => notify("Transfer request sent")}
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
                    onClick={() => notify("Demo only — deletion is disabled")}
                  >
                    Delete workspace
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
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

      const current = raw ? JSON.parse(raw)?.current : null

      return (
        current === "owner" || current === "developer" || current === "member"
      )
    } catch {
      return false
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

  const [commandOpen, setCommandOpen] = useState(false)

  const [commandQuery, setCommandQuery] = useState("")

  const [notice, setNotice] = useState("")

  const [readIds, setReadIds] = useState<number[]>([])

  // Local module catalog — shared so builder, store and member views stay in sync

  const [catalog, setCatalog] = useState<CatalogEntry[]>(seedCatalog)

  const [creatingModule, setCreatingModule] = useState(false)

  // Login screen form state (demo — any password works)

  const [loginEmail, setLoginEmail] = useState("")

  const [loginError, setLoginError] = useState("")

  const noticeTimer = useRef(0)

  const commandInputRef = useRef<HTMLInputElement>(null)

  const notify = (message: string) => {
    window.clearTimeout(noticeTimer.current)

    setNotice(message)

    noticeTimer.current = window.setTimeout(() => setNotice(""), 2600)
  }

  useEffect(() => () => window.clearTimeout(noticeTimer.current), [])

  // Close notification popover / profile menu with Escape

  useEffect(() => {
    const onGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()

        setCommandOpen(true)

        setNotifOpen(false)

        setProfileMenu(false)
      }
    }

    window.addEventListener("keydown", onGlobalKey)

    return () => window.removeEventListener("keydown", onGlobalKey)
  }, [])

  useEffect(() => {
    if (!commandOpen) return

    commandInputRef.current?.focus()
  }, [commandOpen])

  useEffect(() => {
    if (!notifOpen && !profileMenu && !commandOpen) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return

      setNotifOpen(false)

      setProfileMenu(false)

      setCommandOpen(false)
    }

    window.addEventListener("keydown", onKey)

    return () => window.removeEventListener("keydown", onKey)
  }, [notifOpen, profileMenu, commandOpen])

  const navigate = (next: Screen) => {
    setScreen(next)

    setMobileNav(false)

    setProfileMenu(false)
  }

  // Demo accounts — switching resets navigation and read state, like signing in as someone else

  const switchRole = (next: Role) => {
    if (next === role) return

    setRole(next)

    setScreen(demoAccounts[next].homeScreen)

    setReadIds([])

    setProfileMenu(false)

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

  const isMember = role === "member"

  // SHDB theme — scoped dark theme (port of the static shdb/ prototype)

  // Screens rendered with the SHDB design language must also get the SHDB shell

  // (full-bleed .page + shell colors), otherwise they fall back to the NEXUS

  // 1260px column while their content is styled for the wider shell.

  useEffect(() => {
    if (!SHDB_SCREENS.includes(screen)) return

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

  const user = demoAccounts[role]

  const feed = isOwner
    ? ownerNotifications
    : isDeveloper
      ? developerNotifications
      : notifications

  const unreadCount = feed.filter(
    (item) => item.unread && !readIds.includes(item.id),
  ).length

  const commands = [
    { label: "Открыть обзор", hint: "Главная", screen: "Home" as Screen },

    ...(isOwner
      ? [
          {
            label: "Состояние системы",
            hint: "Мониторинг",
            screen: "Overview" as Screen,
          },

          { label: "Модули", hint: "Store", screen: "Store" as Screen },

          {
            label: "Пользователи",
            hint: "Команда",
            screen: "Members" as Screen,
          },

          {
            label: "Настройки",
            hint: "Workspace",
            screen: "Settings" as Screen,
          },
        ]
      : []),

    ...(isDeveloper
      ? [
          {
            label: "Конструктор",
            hint: "Developer",
            screen: "Builder" as Screen,
          },

          {
            label: "Каталог модулей",
            hint: "Packages",
            screen: "Catalog" as Screen,
          },
        ]
      : []),

    { label: "Бэкапы", hint: "Система", screen: "Backups" as Screen },

    { label: "Документация", hint: "Модули", screen: "Docs" as Screen },

    { label: "Мастер установки", hint: "Первый запуск", screen: "Install" as Screen },

    { label: "Аудит", hint: "Безопасность", screen: "Audit" as Screen },

    { label: "Уведомления", hint: "Inbox", screen: "Notifications" as Screen },

    {
      label: "Профиль и настройки",
      hint: "Аккаунт",
      screen: "Profile" as Screen,
    },
  ].filter((command) =>
    `${command.label} ${command.hint}`
      .toLowerCase()
      .includes(commandQuery.toLowerCase()),
  )

  const breadcrumb =
    screen === "Home"
      ? "Обзор"
      : screen === "Backups"
        ? "Бэкапы"
        : isOwner
          ? screen === "Overview"
            ? "Состояние системы"
            : screen === "Store"
              ? "Модули"
              : screen === "Catalog"
                ? "Каталог модулей"
                : screen === "CreateModule"
                  ? "Создание модуля"
                  : screen === "CreateModuleBasic"
                    ? "Базовый конструктор"
                    : screen === "CreateModuleAdvanced"
                      ? "Расширенный конструктор"
                            : screen === "Docs"
                              ? "Документация"
                              : screen === "Install"
                                ? "Мастер установки"
                              : screen === "Audit"
                                ? "Аудит"
                            : screen === "Builder"
                  ? "Конструктор"
                  : screen === "Members"
                    ? "Пользователи"
                    : screen === "Settings"
                      ? "Настройки"
                      : screen === "Notifications"
                        ? "Уведомления"
                        : screen === "Profile"
                          ? "Профиль и настройки"
                          : screen
          : isDeveloper
            ? screen === "DevWorkspace"
              ? "Моё пространство"
              : screen === "Builder"
                ? "Конструктор"
                : screen === "CreateModule"
                  ? "Создание модуля"
                  : screen === "CreateModuleBasic"
                    ? "Базовый конструктор"
                    : screen === "CreateModuleAdvanced"
                      ? "Расширенный конструктор"
                      : screen === "Docs"
                        ? "Документация"
                        : screen === "Install"
                          ? "Мастер установки"
                : screen === "Catalog"
                  ? "Каталог модулей"
                  : screen === "Profile"
                    ? "Профиль и настройки"
                    : screen === "Notifications"
                      ? "Уведомления"
                        : screen
            : screen === "Workspace"
              ? "Моё пространство"
              : screen === "Modules"
                ? "Мои модули"
                : screen === "Docs"
                    ? "Документация"
                    : screen === "Install"
                      ? "Мастер установки"
                : screen === "Profile"
                  ? "Профиль и настройки"
                  : screen === "Notifications"
                    ? "Уведомления"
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
          <b>SHDB</b>
          <small>Self-Hosted Dashboard</small>
          <button
            className="mobile-close"
            onClick={() => setMobileNav(false)}
            aria-label="Close navigation"
          >
            <Icon name="x" />
          </button>
        </div>
        <div className="workspace-switcher">
          <span>{user.initials}</span>
          <div>
            <b>SHDB</b>
            <small>
              {isOwner
                ? "Владелец · root"
                : isDeveloper
                  ? "Разработчик"
                  : "Участник команды"}
            </small>
          </div>
          <Icon name={isOwner ? "shield" : "lock"} size={14} />
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          {isOwner ? (
            <>
              <p>Администрирование</p>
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
                Состояние системы
              </button>
              <button
                className={screen === "Store" ? "active" : ""}
                onClick={() => navigate("Store")}
              >
                <Icon name="cloud" />
                Модули<span className="new-pill">New</span>
              </button>
              <p>Система</p>
              <button
                className={screen === "Builder" ? "active" : ""}
                onClick={() => navigate("Builder")}
              >
                <Icon name="puzzle" />
                Конструктор
              </button>
              <button
                className={screen === "Catalog" ? "active" : ""}
                onClick={() => navigate("Catalog")}
              >
                <Icon name="book" />
                Каталог модулей
                <span className="nav-count">{catalog.length}</span>
              </button>
              <button
                className={screen === "Docs" ? "active" : ""}
                onClick={() => navigate("Docs")}
              >
                <Icon name="book" />
                Документация
              </button>
              <button
                className={screen === "Install" ? "active" : ""}
                onClick={() => navigate("Install")}
              >
                <Icon name="rocket" />
                Мастер установки
              </button>
              <button
                className={screen === "Audit" ? "active" : ""}
                onClick={() => navigate("Audit")}
              >
                <Icon name="shield" />
                Аудит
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
                Пользователи
                <span className="nav-count">{teamMembers.length}</span>
              </button>
              <button
                className={screen === "Settings" ? "active" : ""}
                onClick={() => navigate("Settings")}
              >
                <Icon name="settings" />
                Настройки
              </button>
              <p>Аккаунт</p>
              <button
                className={screen === "Notifications" ? "active" : ""}
                onClick={() => navigate("Notifications")}
              >
                <Icon name="bell" />
                Уведомления
                <span className="nav-count blue-count">{unreadCount}</span>
              </button>
              <button
                className={screen === "Profile" ? "active" : ""}
                onClick={() => navigate("Profile")}
              >
                <Icon name="key" />
                Профиль и настройки
              </button>
            </>
          ) : isDeveloper ? (
            <>
              <p>Система</p>
              <button
                className={screen === "Builder" ? "active" : ""}
                onClick={() => navigate("Builder")}
              >
                <Icon name="puzzle" />
                Конструктор
              </button>
              <button
                className={screen === "Catalog" ? "active" : ""}
                onClick={() => navigate("Catalog")}
              >
                <Icon name="book" />
                Каталог модулей
                <span className="nav-count">{catalog.length}</span>
              </button>
              <button
                className={screen === "Docs" ? "active" : ""}
                onClick={() => navigate("Docs")}
              >
                <Icon name="book" />
                Документация
              </button>
              <button
                className={screen === "Install" ? "active" : ""}
                onClick={() => navigate("Install")}
              >
                <Icon name="rocket" />
                Мастер установки
              </button>
              <p>Моё пространство</p>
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
                Моё пространство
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
                Уведомления
                <span className="nav-count blue-count">{unreadCount}</span>
              </button>
              <button
                className={screen === "Profile" ? "active" : ""}
                onClick={() => navigate("Profile")}
              >
                <Icon name="user" />
                Профиль и настройки
              </button>
            </>
          ) : (
            <>
              <p>Личный кабинет</p>
              <button
                className={screen === "Home" ? "active" : ""}
                onClick={() => navigate("Home")}
              >
                <Icon name="grid" />
                Главная
              </button>
              <button
                className={screen === "Modules" ? "active" : ""}
                onClick={() => navigate("Modules")}
              >
                <Icon name="cloud" />
                Мои модули
              </button>
              <button
                onClick={() => notify("Раздел файлов откроется в рабочей области")}
              >
                <Icon name="files" />
                Файлы
              </button>
              <button
                onClick={() => notify("Раздел почты откроется в рабочей области")}
              >
                <Icon name="mail" />
                Почта
              </button>
              <button
                onClick={() => notify("Раздел чата откроется в рабочей области")}
              >
                <Icon name="chat" />
                Чат
              </button>
              <button
                onClick={() => notify("Раздел календаря откроется в рабочей области")}
              >
                <Icon name="calendar" />
                Календарь
              </button>
              <p>Аккаунт</p>
              <button
                className={screen === "Profile" ? "active" : ""}
                onClick={() => navigate("Profile")}
              >
                <Icon name="user" />
                Профиль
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
                <b>shdb.local</b>
                <small>
                  <i />
                  Все системы работают
                </small>
              </div>
              <button
                className="icon-button"
                aria-label="Сведения о сервере"
                onClick={() => notify("shdb.local · аптайм 99.98%")}
              >
                <Icon name="more" size={14} />
              </button>
            </div>
          ) : (
            <div className="member-access">
              <Icon name={isDeveloper ? "puzzle" : "lock"} size={14} />
              <div>
                <b>
                  {isDeveloper ? "Доступ разработчика" : "Доступ участника"}
                </b>
                <small>
                  {isDeveloper
                    ? `${catalog.length} модулей в каталоге`
                    : `${modules.length} модулей назначено`}
                </small>
              </div>
            </div>
          )}
          <button onClick={() => notify("Открыт центр помощи")}>
            <Icon name="help" />
            Помощь и поддержка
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
              aria-label="Открыть навигацию"
            >
              <Icon name="menu" />
            </button>
            <span className="breadcrumb">SHDB</span>
            <Icon name="chevron" size={12} />
            <b>{breadcrumb}</b>
          </div>
          <div className="top-actions">
            {/* Demo account switcher — simulates signing in as Owner / Developer / Member */}
            <div
              className="account-switch"
              role="group"
              aria-label="Переключатель демо-аккаунтов"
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
            <button
              className="top-search"
              onClick={() => {
                setCommandOpen(true)

                setNotifOpen(false)

                setProfileMenu(false)
              }}
              aria-label="Открыть командный поиск"
            >
              <Icon name="search" size={16} />
              <span>Поиск по системе</span>
              <kbd>Ctrl K</kbd>
            </button>
            <div className="notif-wrap">
              <button
                className="icon-button notification"
                aria-label="Уведомления"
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

                    notify("Все уведомления отмечены прочитанными")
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
            isMember ? (
              <MemberDashboard notify={notify} navigate={navigate} />
            ) : (
              <ShdbHome notify={notify} navigate={navigate} role={role} />
            )
          )}
          {screen === "Backups" && <ShdbBackups notify={notify} role={role} />}
          {!isOwner &&
            (screen === "Workspace" || screen === "DevWorkspace") && (
              <Workspace notify={notify} navigate={navigate} role={role} />
            )}
          {!isOwner && screen === "Modules" && (
            <MyModules notify={notify} catalog={catalog} />
          )}
          {isOwner && screen === "Overview" && <Overview navigate={navigate} />}
          {isOwner && screen === "Store" && (
            <ModuleStore notify={notify} catalog={catalog} />
          )}
          {(isOwner || isDeveloper) && screen === "CreateModule" && (
            <CreateModule navigate={navigate} />
          )}
          {(isOwner || isDeveloper) && screen === "CreateModuleBasic" && (
            <BasicModuleBuilder notify={notify} navigate={navigate} />
          )}
          {(isOwner || isDeveloper) && screen === "CreateModuleAdvanced" && (
            <AdvancedModuleBuilder notify={notify} navigate={navigate} />
          )}
          {screen === "Docs" && <Docs notify={notify} />}
          {screen === "Install" && <Install notify={notify} navigate={navigate} />}
          {isOwner && screen === "Audit" && <Audit notify={notify} />}
          {(isOwner || isDeveloper) && screen === "Builder" && (
            <ModuleBuilder notify={notify} navigate={navigate} />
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
                    onClick={() => navigate("CreateModule")}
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
          {isOwner && screen === "Settings" && <SystemSettings notify={notify} />}
          {screen === "Notifications" && (
            <Notifications
              notify={notify}
              role={role}
              readIds={readIds}
              markRead={setReadIds}
            />
          )}
          {screen === "Profile" &&
            (isMember ? (
              <MemberProfile notify={notify} />
            ) : (
              <Profile notify={notify} role={role} />
            ))}
        </div>
      </main>
      {notice && (
        <div className="toast" role="status">
          <Icon name="check" size={14} />
          {notice}
        </div>
      )}
      {commandOpen && (
        <div className="command-scrim" onClick={() => setCommandOpen(false)}>
          <div
            className="command-palette"
            role="dialog"
            aria-modal="true"
            aria-label="Командный поиск"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="command-search">
              <Icon name="search" size={16} />
              <input
                ref={commandInputRef}
                value={commandQuery}
                onChange={(event) => setCommandQuery(event.target.value)}
                placeholder="Найти раздел или действие…"
                aria-label="Поиск по разделам"
              />
              <kbd>Esc</kbd>
            </div>
            <div className="command-list">
              {commands.map((command) => (
                <button
                  type="button"
                  key={command.screen}
                  onClick={() => {
                    navigate(command.screen)

                    setCommandOpen(false)

                    setCommandQuery("")
                  }}
                >
                  <Icon
                    name={
                      command.screen === "Profile"
                        ? "user"
                        : command.screen === "Backups"
                          ? "download"
                          : "grid"
                    }
                    size={15}
                  />
                  <span>{command.label}</span>
                  <small>{command.hint}</small>
                  <Icon name="chevron" size={13} />
                </button>
              ))}
              {commands.length === 0 && (
                <div className="command-empty">
                  <Icon name="search" size={20} />
                  <span>Ничего не найдено</span>
                </div>
              )}
            </div>
            <footer>
              <span>
                <kbd>Ctrl K</kbd> открыть поиск
              </span>
              <span>
                <kbd>Esc</kbd> закрыть
              </span>
            </footer>
          </div>
        </div>
      )}
    </div>
  )
}
