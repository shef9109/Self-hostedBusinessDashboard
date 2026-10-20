import { useEffect, useRef, useState, type ReactNode } from "react"

type Role = "member" | "owner"
type MemberScreen = "Workspace" | "Modules" | "Notifications" | "Profile"
type OwnerScreen =
  | "Overview"
  | "Store"
  | "Members"
  | "Settings"
  | "Notifications"
  | "Profile"
type Screen = MemberScreen | OwnerScreen
type IconName = "apps" | "bell" | "calendar" | "chat" | "check" | "chevron" | "clock" | "cloud" | "download" | "eye" | "files" | "help" | "key" | "lock" | "mail" | "menu" | "monitor" | "more" | "refresh" | "search" | "settings" | "shield" | "star" | "user" | "x"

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

const storeApps = [
  {
    name: "Video",
    icon: "monitor" as IconName,
    color: "pink",
    category: "Communication",
    description: "Meetings, screen sharing and call recordings for the whole team.",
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

function MyModules({ notify }: { notify: (message: string) => void }) {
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
  const items = role === "owner" ? ownerNotifications : notifications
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

function Profile({ notify, role }: { notify: (message: string) => void; role: Role }) {
  const [tab, setTab] = useState("Profile")
  const [twoFactor, setTwoFactor] = useState(false)
  return (
    <>
      <PageHeading
        eyebrow="Personal settings"
        title="Profile & settings"
        description="Manage your personal information, security, and active sessions."
      />
      <div className="profile-layout">
        <aside className="profile-summary panel">
          <span className="large-avatar">
            {role === "owner" ? "EV" : "AR"}
            <i />
          </span>
          <h2>{role === "owner" ? "Elena Vasquez" : "Alex Rivera"}</h2>
          <p>{role === "owner" ? "Workspace Owner" : "Product Designer"}</p>
          <small>
            {role === "owner" ? "elena@northstar.dev" : "alex@northstar.dev"}
          </small>
          <span className="member-pill">
            <Icon name={role === "owner" ? "shield" : "user"} size={12} />
            {role === "owner" ? "Owner · full access" : "Team member"}
          </span>
          <div className="profile-meta">
            <div>
              <span>Member since</span>
              <b>{role === "owner" ? "Mar 2022" : "Jan 2024"}</b>
            </div>
            <div>
              <span>{role === "owner" ? "Modules managed" : "Assigned modules"}</span>
              <b>{role === "owner" ? "7" : "4"}</b>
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
                  <input defaultValue={role === "owner" ? "Elena" : "Alex"} />
                </label>
                <label>
                  <span>Last name</span>
                  <input defaultValue={role === "owner" ? "Vasquez" : "Rivera"} />
                </label>
                <label className="full">
                  <span>Email address</span>
                  <input
                    defaultValue={
                      role === "owner" ? "elena@northstar.dev" : "alex@northstar.dev"
                    }
                    disabled
                  />
                  <small>
                    {role === "owner"
                      ? "Workspace owners can change this in billing settings."
                      : "Contact an administrator to change your email."}
                  </small>
                </label>
                <label className="full">
                  <span>Job title</span>
                  <input
                    defaultValue={role === "owner" ? "Founder & Owner" : "Product Designer"}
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
                    {twoFactor ? "Enabled" : "Not enabled"}
                  </span>
                </div>
                <button
                  className={twoFactor ? "secondary-button" : "primary-button"}
                  onClick={() => {
                    setTwoFactor(!twoFactor)
                    notify(
                      twoFactor
                        ? "Two-factor authentication disabled"
                        : "Two-factor authentication enabled",
                    )
                  }}
                >
                  {twoFactor ? "Manage" : "Set up 2FA"}
                </button>
              </section>
            </div>
          )}
          {tab === "Sessions" && (
            <section className="panel sessions-card">
              <div className="settings-title">
                <div>
                  <h2>Active sessions</h2>
                  <p>Devices currently signed in to your account.</p>
                </div>
                <button
                  className="danger-text"
                  onClick={() => notify("Other sessions signed out")}
                >
                  Sign out others
                </button>
              </div>
              <div className="session-row">
                <span className="security-icon">
                  <Icon name="monitor" />
                </span>
                <div>
                  <b>MacBook Pro · Chrome</b>
                  <p>Berlin, Germany · Current session</p>
                </div>
                <span className="current-session">
                  <i />
                  Current
                </span>
              </div>
              <div className="session-row">
                <span className="security-icon">
                  <Icon name="monitor" />
                </span>
                <div>
                  <b>iPhone 15 · Safari</b>
                  <p>Berlin, Germany · 2 hours ago</p>
                </div>
                <button className="icon-button">
                  <Icon name="more" />
                </button>
              </div>
              <div className="session-row">
                <span className="security-icon">
                  <Icon name="monitor" />
                </span>
                <div>
                  <b>Office PC · Edge</b>
                  <p>Berlin, Germany · Yesterday</p>
                </div>
                <button className="icon-button">
                  <Icon name="more" />
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  )
}

/* ---------- Owner (administrator) screens ---------- */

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
                <span style={{ width: `${"load" in module ? module.load : 45}%` }} />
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

function ModuleStore({ notify }: { notify: (message: string) => void }) {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("All")
  const [installed, setInstalled] = useState<Record<string, boolean>>(
    Object.fromEntries(storeApps.map((app) => [app.name, app.installed])),
  )
  const visible = storeApps.filter(
    (app) =>
      (filter === "All" ||
        (filter === "Installed" && installed[app.name]) ||
        (filter === "Available" && !installed[app.name])) &&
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
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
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
        <button className="sort-button" onClick={() => notify("Sorted by popularity")}>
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
          <p>{visible.length} of {storeApps.length} shown</p>
        </div>
      </div>
      <section className="store-grid">
        {visible.map((app) => (
          <article className="store-card" key={app.name}>
            <div className="store-card-head">
              <span className={`app-icon large ${app.color}`}>
                <Icon name={app.icon} size={24} />
              </span>
              {installed[app.name] ? (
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
              className={installed[app.name] ? "secondary-button" : "install-button"}
              onClick={() => {
                if (installed[app.name]) {
                  notify(`${app.name} opened`)
                } else {
                  setInstalled((current) => ({ ...current, [app.name]: true }))
                  notify(`${app.name} installation started`)
                }
              }}
            >
              {installed[app.name] ? "Manage" : "Install"}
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
  const perPage = 4
  const pages = Math.ceil(teamMembers.length / perPage)
  const slice = teamMembers.slice(page * perPage, page * perPage + perPage)
  return (
    <>
      <PageHeading
        eyebrow="Administration"
        title="Team members"
        description="Invite people and control their access to workspace modules."
        action={
          <button className="primary-button" onClick={() => notify("Invitation sent")}>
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
            <b>6</b>
            <small>Total members</small>
          </p>
        </div>
        <div>
          <span className="stat-icon">
            <Icon name="check" size={16} />
          </span>
          <p>
            <b>4</b>
            <small>Active now</small>
          </p>
        </div>
        <div>
          <span className="stat-icon">
            <Icon name="clock" size={16} />
          </span>
          <p>
            <b>1</b>
            <small>Pending invites</small>
          </p>
        </div>
      </div>
      <section className="panel users-panel">
        <div className="table-toolbar">
          <label className="search-field compact">
            <Icon name="search" size={14} />
            <input placeholder="Search members" />
          </label>
          <div className="filter-pills">
            {["Everyone", "Admins", "Members"].map((item, index) => (
              <button
                className={index === 0 ? "active" : ""}
                key={item}
                onClick={() => notify(`Filtered by ${item}`)}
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
                <span className={`user-avatar ${member.avatar}`}>{member.initials}</span>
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
            Showing {page * perPage + 1}–{Math.min((page + 1) * perPage, teamMembers.length)} of{" "}
            {teamMembers.length} members
          </span>
          <div>
            <button disabled={page === 0} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <button disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>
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
                  <p>Members can create links that work outside the workspace.</p>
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
                <button className="primary-button" onClick={() => notify("Settings saved")}>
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
                  <p>Email owners a summary of sign-ins and permission changes.</p>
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
                <button className="secondary-button" onClick={() => notify("Audit log exported")}>
                  <Icon name="eye" size={13} />
                  Export audit log
                </button>
                <button className="primary-button" onClick={() => notify("Security policy saved")}>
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
                <button className="primary-button" onClick={() => notify("Module defaults saved")}>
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
                <button className="secondary-button" onClick={() => notify("Restoring from May 18…")}>
                  <Icon name="refresh" size={13} />
                  Restore
                </button>
                <button className="primary-button" onClick={() => notify("Manual backup started")}>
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
                  <button className="secondary-button" onClick={() => notify("Transfer request sent")}>
                    Request transfer
                  </button>
                </div>
              </section>
              <section className="panel danger-zone">
                <div>
                  <h2>Delete workspace</h2>
                  <p>
                    Permanently remove Northstar Labs, all modules, and all member
                    data. This cannot be undone.
                  </p>
                </div>
                <div>
                  <button className="secondary-button" onClick={() => notify("Deletion cancelled")}>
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

export default function App() {
  const [role, setRole] = useState<Role>("member")
  const [screen, setScreen] = useState<Screen>("Workspace")
  const [mobileNav, setMobileNav] = useState(false)
  const [profileMenu, setProfileMenu] = useState(false)
  const [notice, setNotice] = useState("")
  const [readIds, setReadIds] = useState<number[]>([])
  const noticeTimer = useRef(0)

  const notify = (message: string) => {
    window.clearTimeout(noticeTimer.current)
    setNotice(message)
    noticeTimer.current = window.setTimeout(() => setNotice(""), 2600)
  }
  useEffect(() => () => window.clearTimeout(noticeTimer.current), [])

  const navigate = (next: Screen) => {
    setScreen(next)
    setMobileNav(false)
    setProfileMenu(false)
  }

  // Demo accounts — switching resets navigation and read state, like signing in as someone else
  const switchRole = (next: Role) => {
    if (next === role) return
    setRole(next)
    setScreen(next === "owner" ? "Overview" : "Workspace")
    setReadIds([])
    setProfileMenu(false)
    setMobileNav(false)
    notify(next === "owner" ? "Signed in as Elena · Owner" : "Signed in as Alex · Team member")
  }

  const isOwner = role === "owner"
  const user = isOwner
    ? { name: "Elena Vasquez", initials: "EV", email: "elena@northstar.dev", title: "Owner" }
    : { name: "Alex Rivera", initials: "AR", email: "alex@northstar.dev", title: "Team member" }
  const feed = isOwner ? ownerNotifications : notifications
  const unreadCount = feed.filter(
    (item) => item.unread && !readIds.includes(item.id),
  ).length

  const breadcrumb = isOwner
    ? screen === "Overview"
      ? "Overview"
      : screen === "Store"
        ? "Module Store"
        : screen === "Members"
          ? "Members"
          : screen === "Settings"
            ? "Workspace Settings"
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
            <small>{isOwner ? "Owner workspace" : "Team workspace"}</small>
          </div>
          <Icon name={isOwner ? "shield" : "lock"} size={14} />
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          {isOwner ? (
            <>
              <p>Administration</p>
              <button
                className={screen === "Overview" ? "active" : ""}
                onClick={() => navigate("Overview")}
              >
                <Icon name="monitor" />
                Overview
              </button>
              <button
                className={screen === "Store" ? "active" : ""}
                onClick={() => navigate("Store")}
              >
                <Icon name="cloud" />
                Module Store<span className="new-pill">New</span>
              </button>
              <button
                className={screen === "Members" ? "active" : ""}
                onClick={() => navigate("Members")}
              >
                <Icon name="user" />
                Members<span className="nav-count">{teamMembers.length}</span>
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
          ) : (
            <>
              <p>My space</p>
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
              <Icon name="lock" size={14} />
              <div>
                <b>Team member access</b>
                <small>{modules.length} modules assigned</small>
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
            {/* Demo account switcher — simulates signing in as Owner vs Member */}
            <div className="account-switch" role="group" aria-label="Demo account switcher">
              <button
                className={`account-option ${!isOwner ? "active" : ""}`}
                onClick={() => switchRole("member")}
              >
                <span>AR</span>
                <div>
                  <b>Alex Rivera</b>
                  <small>Team member</small>
                </div>
              </button>
              <button
                className={`account-option ${isOwner ? "active" : ""}`}
                onClick={() => switchRole("owner")}
              >
                <span>EV</span>
                <div>
                  <b>Elena Vasquez</b>
                  <small>Owner</small>
                </div>
              </button>
            </div>
            <button
              className="top-search"
              onClick={() => notify("Search opened")}
            >
              <Icon name="search" size={16} />
              <span>Search workspace</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="icon-button notification"
              aria-label="Notifications"
              onClick={() => navigate("Notifications")}
            >
              <Icon name="bell" size={17} />
              {unreadCount > 0 && <span className="bell-badge">{unreadCount}</span>}
            </button>
            <div className="profile-dropdown-wrap">
              <button
                className="profile-button"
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
                  <button onClick={() => switchRole(isOwner ? "member" : "owner")}>
                    <Icon name="refresh" size={14} />
                    Switch account
                  </button>
                  <button onClick={() => notify("Signed out of demo session")}>
                    <Icon name="lock" size={14} />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page">
          {!isOwner && screen === "Workspace" && (
            <Workspace notify={notify} navigate={navigate} />
          )}
          {!isOwner && screen === "Modules" && <MyModules notify={notify} />}
          {isOwner && screen === "Overview" && <Overview navigate={navigate} />}
          {isOwner && screen === "Store" && <ModuleStore notify={notify} />}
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
