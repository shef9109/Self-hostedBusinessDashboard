import { useState, type ReactNode } from "react"

type Screen = "Workspace" | "Modules" | "Notifications" | "Profile"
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

function Icon({ name, size = 18 }: { name: IconName size?: number }) {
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

function Notifications({ notify }: { notify: (message: string) => void }) {
  const [filter, setFilter] = useState("All")
  const [readIds, setReadIds] = useState<number[]>([])
  const visible = notifications.filter(
    (item) =>
      filter === "All" ||
      (filter === "Unread" && item.unread && !readIds.includes(item.id)),
  )
  return (
    <>
      <PageHeading
        eyebrow="Inbox"
        title="Notifications"
        description="Updates from your modules, team, and account."
        action={
          <button
            className="secondary-button"
            onClick={() => {
              setReadIds(notifications.map((item) => item.id))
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
                {item === "Unread" && <span>3</span>}
              </button>
            ))}
          </div>
          <button className="icon-button">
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
                onClick={() => setReadIds([...readIds, item.id])}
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

function Profile({ notify }: { notify: (message: string) => void }) {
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
            AR
            <i />
          </span>
          <h2>Alex Rivera</h2>
          <p>Product Designer</p>
          <small>alex@northstar.dev</small>
          <span className="member-pill">
            <Icon name="user" size={12} />
            Team member
          </span>
          <div className="profile-meta">
            <div>
              <span>Member since</span>
              <b>Jan 2024</b>
            </div>
            <div>
              <span>Assigned modules</span>
              <b>4</b>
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
                  <input defaultValue="Alex" />
                </label>
                <label>
                  <span>Last name</span>
                  <input defaultValue="Rivera" />
                </label>
                <label className="full">
                  <span>Email address</span>
                  <input defaultValue="alex@northstar.dev" disabled />
                  <small>Contact an administrator to change your email.</small>
                </label>
                <label className="full">
                  <span>Job title</span>
                  <input defaultValue="Product Designer" />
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

export default function App() {
  const [screen, setScreen] = useState<Screen>("Workspace")
  const [mobileNav, setMobileNav] = useState(false)
  const [profileMenu, setProfileMenu] = useState(false)
  const [notice, setNotice] = useState("")

  const notify = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(""), 2600)
  }
  const navigate = (next: Screen) => {
    setScreen(next)
    setMobileNav(false)
    setProfileMenu(false)
  }

  return (
    <div className="app-shell user-app">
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
        <div className="member-workspace">
          <span>NS</span>
          <div>
            <b>Northstar Labs</b>
            <small>Team workspace</small>
          </div>
          <Icon name="shield" size={14} />
        </div>
        <nav className="main-nav" aria-label="Main navigation">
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
            My Modules<span className="nav-count">4</span>
          </button>
          <button
            className={screen === "Notifications" ? "active" : ""}
            onClick={() => navigate("Notifications")}
          >
            <Icon name="bell" />
            Notifications<span className="nav-count blue-count">3</span>
          </button>
          <p>Account</p>
          <button
            className={screen === "Profile" ? "active" : ""}
            onClick={() => navigate("Profile")}
          >
            <Icon name="user" />
            Profile & Settings
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="member-access">
            <Icon name="lock" size={14} />
            <div>
              <b>Team member access</b>
              <small>4 modules assigned</small>
            </div>
          </div>
          <button onClick={() => notify("Help center opened")}>
            <Icon name="help" />
            Help & support
          </button>
          <button className="sidebar-user" onClick={() => navigate("Profile")}>
            <span>
              AR
              <i />
            </span>
            <div>
              <b>Alex Rivera</b>
              <small>alex@northstar.dev</small>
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
            <b>
              {screen === "Workspace"
                ? "My Workspace"
                : screen === "Modules"
                  ? "My Modules"
                  : screen === "Profile"
                    ? "Profile & Settings"
                    : screen}
            </b>
          </div>
          <div className="top-actions">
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
              <span className="bell-badge">3</span>
            </button>
            <div className="profile-dropdown-wrap">
              <button
                className="profile-button"
                aria-expanded={profileMenu}
                onClick={() => setProfileMenu(!profileMenu)}
              >
                <span>AR</span>
                <Icon name="chevron" size={12} />
              </button>
              {profileMenu && (
                <div className="profile-menu">
                  <div>
                    <span>AR</span>
                    <p>
                      <b>Alex Rivera</b>
                      <small>Team member</small>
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
          {screen === "Workspace" && (
            <Workspace notify={notify} navigate={navigate} />
          )}
          {screen === "Modules" && <MyModules notify={notify} />}
          {screen === "Notifications" && <Notifications notify={notify} />}
          {screen === "Profile" && <Profile notify={notify} />}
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
