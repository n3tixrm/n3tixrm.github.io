// mcdowell.dev: content module.
// Everything the page says lives here: who Ryan is, the services, the tool
// stack, the technology partners, the career path, the personal projects, the links, and the five console sessions that play in the hero.
// Edit this file to change words; styles.css and app.js only decide how it looks
// and moves. Keep it free of dates and of numbers that read as achievements:
// the only real figures are the 10,000+ Intune-managed devices and the 35,000+
// managed ChromeOS devices.

/* ---- Discipline colours (brand/tokens/brand.css; mapped by meaning) ---------- */
// endpoint      → Endpoint & devices, the pwsh session      (endpoint blue)
// m365          → Microsoft 365 core, the kql session        (M365 lavender)
// identity      → Identity & security, the graph session    (identity green)
// observability → Observability, the metrics session        (observability amber)
// automation    → Automation, the gam session                (automation pink)
// Coral (the brand accent) is for action and identity: highlighted words, the
// primary button, the active marker, the connect sequence's edge line.

export const person = {
  name: "Ryan McDowell",
  title: "Modern Workplace Solutions Architect",
  subtitle: "Cyber Security Architecture · Founder & Director, Netix Digital", // shown after the title in the hero
  tagline: "Possibility through technology.",
  availability: "Open to consulting",
  company: {
    name: "Netix Digital",
    url: "https://netix.digital",
    short: "/netix",
    description:
      "A Microsoft Partner and cyber security-led managed service provider for UK businesses: secure tenancy design, identity architecture, endpoint management, 24/7 security monitoring and compliance.",
  },
};

export const links = [
  { label: "LinkedIn", href: "/linkedin" },
  { label: "GitHub", href: "/github" },
  { label: "Netix Digital", href: "https://netix.digital" },
  { label: "Contact card", href: "/ryan-mcdowell.vcf", download: true, primary: true },
];

/* ---- Statement -------------------------------------------------------------- */
// Words wrapped in *asterisks* are highlighted in coral.
export const statement = {
  text: "I architect *Microsoft-first* workplaces and the cyber security around them: *secure by design* and measured end to end.",
  foot: [
    "Solutions architecture across Microsoft 365, from Entra ID and Intune to Exchange Online, Teams and SharePoint. Windows 365 specialist, deploying Cloud PCs on a Microsoft-hosted network or a private Azure virtual network, with Google Workspace and ChromeOS at scale where they fit.",
    "Founder & Director of Netix Digital, a Microsoft Partner and cyber security-led managed service provider for UK businesses, where the same designs are run day to day.",
  ],
};

/* ---- Services (the specialist work, one card per discipline colour or coral) ---- */
// The specialist end of what Netix Digital delivers: modern workplace and cyber
// security architecture. Commodity work (cabling, CCTV, phones) stays off this site.
export const services = [
  {
    colour: "m365",
    title: "Microsoft 365 architecture",
    text: "Tenancy design, licensing and migration across Exchange Online, Teams, SharePoint and Azure, built to be run rather than handed over.",
  },
  {
    colour: "identity",
    title: "Identity & zero trust",
    text: "Entra ID, Conditional Access, multi-factor authentication and privileged access, so every sign-in is checked against who, what and where, with SentinelOne Singularity Identity watching the directory for misuse.",
  },
  {
    colour: "endpoint",
    title: "Endpoint & Windows 365",
    text: "Intune and Autopilot for Windows, and Windows 365 Cloud PCs deployed on a Microsoft-hosted network or into a private Azure virtual network. ChromeOS at scale, with patching, encryption and compliance on every managed device.",
  },
  {
    colour: "observability",
    title: "Detection & response",
    text: "The SentinelOne Singularity platform end to end: endpoint detection and response, identity threat detection, AI SIEM for logging and investigation, and Purple AI for threat hunting, with a staffed 24/7 security operations centre behind them.",
  },
  {
    colour: "automation",
    title: "Data protection & secure access",
    text: "Data loss prevention, sensitivity labelling, email authentication, a secure work browser and SASE for home and hybrid working, with SentinelOne Singularity Cloud Security over cloud workloads.",
  },
  {
    colour: "accent",
    title: "Compliance & governance",
    text: "Cyber Essentials and Cyber Essentials Plus, ISO 27001 readiness, AI and data governance, and backup with restores that are tested.",
  },
];

/* ---- Tool stack (one row per discipline) ------------------------------------ */
export const stack = [
  {
    id: "endpoint",
    colour: "endpoint",
    title: "Endpoint & devices",
    tools: ["Microsoft Intune", "Windows Autopilot", "Windows 365", "NinjaOne", "ChromeOS", "Google Workspace"],
    // The two real figures on the site.
    figures: [
      { value: "10,000+", label: "Intune-managed devices" },
      { value: "35,000+", label: "managed ChromeOS devices" },
    ],
  },
  {
    id: "m365",
    colour: "m365",
    title: "Microsoft 365 core",
    tools: ["Exchange Online", "Teams", "SharePoint", "Azure"],
    lead: "M365",
    note: "Qualified generalist across the suite",
  },
  {
    id: "identity",
    colour: "identity",
    title: "Identity & security",
    tools: ["Entra ID", "Conditional Access", "Zero trust", "SentinelOne Singularity Endpoint", "Singularity Identity", "Singularity Cloud Security", "Prisma Browser", "Harmony SASE"],
    lead: "Entra",
  },
  {
    id: "observability",
    colour: "observability",
    title: "Observability & SIEM",
    tools: ["SentinelOne AI SIEM", "Purple AI", "Datadog", "Grafana", "Log Analytics", "KQL"],
    lead: "Datadog",
  },
  {
    id: "automation",
    colour: "automation",
    title: "Automation & secure delivery",
    tools: ["PowerShell", "Microsoft Graph API", "Logic Apps", "Singularity Hyperautomation", "GitHub", "Aikido Security", "Cloudflare"],
    lead: "pwsh",
  },
];

/* ---- Technology partners ----------------------------------------------------- */
// The vendors behind the stack, as listed on netix.digital, plus GitHub and
// Aikido Security. Networking hardware vendors are left off on purpose.
export const partners = [
  { name: "Microsoft", text: "Microsoft 365, Windows 365, Entra ID, Intune and Azure. Netix Digital is a Microsoft Partner." },
  { name: "SentinelOne", text: "The Singularity platform: endpoint protection and EDR, identity threat detection, cloud security, AI SIEM and Purple AI, with threat hunting and forensics." },
  { name: "Datadog", text: "Observability, logging and SIEM: events from every layer kept in one place." },
  { name: "Palo Alto Networks", text: "Prisma Browser, the secure work browser, including on unmanaged devices." },
  { name: "Check Point", text: "Harmony SASE for secure access, at home and in the office on one policy." },
  { name: "NinjaOne", text: "Remote monitoring and management: patching, alerting and remote support." },
  { name: "Cloudflare", text: "DNS, email authentication and the edge. This site runs on Workers." },
  { name: "GitHub", text: "Source control, review and CI for infrastructure and automation as code." },
  { name: "Aikido Security", text: "Code, dependency and cloud security scanning in the delivery pipeline." },
];

/* ---- Career path (most recent first, grouped by employer, no dates) ---------- */
// `current` marks the present employer: a coral marker on the timeline and a link.
export const career = [
  {
    employer: "Netix Digital",
    href: "https://netix.digital",
    current: true,
    roles: [
      {
        title: "Founder & Director",
        text: person.company.description,
      },
    ],
  },
  {
    employer: "NEXT Retail",
    roles: [
      {
        title: "Cyber Security Architect",
        text: "Cyber security architecture for a major UK retailer: identity, access and the controls around a modern workplace at enterprise scale.",
      },
      {
        title: "Workplace Technology Lead",
        text: "Led modern workplace strategy at a major UK retailer: Microsoft 365 adoption, endpoint management and cloud identity at enterprise scale.",
      },
    ],
  },
];

/* ---- Personal projects ------------------------------------------------------- */
// Things built outside the day job. Each card carries the project's own icon
// (public/projects/<id>.svg), name, tagline and colours (.project.is-<id> in
// styles.css), taken from the project's site. `build` and `stack` say how it is
// made; F1 Observer's come from its own architecture page.
export const projectsIntro =
  "Side projects, all native to Cloudflare and built the same way as this site: at the edge, with no servers to look after.";

export const projects = [
  {
    id: "pokehub",
    name: "Pokéhub",
    tagline: "The Pokémon library",
    href: "https://pokehub.wiki",
    text: "A Pokémon library built for the kids: browse by collection, search any Pokémon and print colouring pages.",
    build: "A SvelteKit app served from Cloudflare's edge. It installs to the home screen, and the whole library can be downloaded to work offline.",
    stack: ["Cloudflare", "SvelteKit", "Installable", "Works offline"],
  },
  {
    id: "f1-observer",
    name: "F1 Observer",
    tagline: "Race insights. Beyond the broadcast.",
    href: "https://f1.observer",
    text: "Independent motorsport intelligence: live timing, lap-by-lap telemetry, tyre strategy, replay and championship standings. Not affiliated with Formula 1 or its rights holders.",
    build: "One Cloudflare Worker serves the React app, the JSON API and the background jobs. A single Durable Object holds the live data feed and sends what changed to every viewer over WebSockets each second. Finished sessions are fetched once, then served from D1 and R2.",
    stack: ["Workers", "Durable Objects", "D1", "R2", "Queues", "Cron Triggers", "Access", "React"],
    more: { label: "Architecture", href: "https://f1.observer/architecture" },
  },
];

/* ---- Boot sequence (connects the sessions) ---------------------------------- */
export const boot = [
  { id: "pwsh", colour: "endpoint", text: "Connect-MgGraph" },
  { id: "kql", colour: "m365", text: "workspace" },
  { id: "gam", colour: "automation", text: "customer" },
  { id: "graph", colour: "identity", text: "token" },
  { id: "metrics", colour: "observability", text: "datasource" },
  { id: "edge", colour: "accent", text: "{colo}" }, // {colo} is replaced with the Cloudflare location
];

/* ---- Console sessions --------------------------------------------------------
   Each session has a discipline colour, a prompt and a list of steps. A step types a
   command (an array of plain strings and [tokenClass, text] pairs) and then
   renders an output. Token classes: cmd, param, str, op, kw, fn, num, var, url,
   method, path, comment, type, prop.

   Output kinds:
     lines      { kind, lines: [string | { text, cls }] }
     kv         { kind, rows: [[key, value, cls?]] }           PowerShell Format-List
     table      { kind, cols: [..], rows: [[..]], highlight? } fixed-width table
     bars       { kind, rows: [[label, value, display?]] }     horizontal bars
     donut      { kind, rows: [[label, value]] }               pie / donut with legend
     timeseries { kind, series: [{ name, data: [..] }], unit } small line chart
     json       { kind, data: {...} }                          expanding tree
     progress   { kind, steps: [string], final: string, stat: { value, label } }
   Every number except the ChromeOS figure is sample data (the two real figures
   are the ChromeOS one here and the Intune one in the stack).
*/
export const sessions = [
  {
    id: "pwsh",
    colour: "endpoint",
    label: "pwsh",
    title: "Microsoft Graph PowerShell",
    prompt: [["path", "PS C:\\>"]],
    steps: [
      {
        cmd: [["cmd", "Connect-MgGraph"], " ", ["param", "-Scopes"], " ", ["str", "'User.Read.All'"], ",", ["str", "'DeviceManagementManagedDevices.Read.All'"]],
        output: { kind: "lines", lines: [{ text: "Welcome to Microsoft Graph!", cls: "ok" }] },
      },
      {
        cmd: [
          ["cmd", "Get-MgUser"], " ", ["param", "-Filter"], " ", ["str", "\"displayName eq 'Ryan McDowell'\""], " ", ["op", "|"], "\n  ",
          ["cmd", "Select-Object"], " ", ["prop", "DisplayName"], ", ", ["prop", "JobTitle"], ", ", ["prop", "CompanyName"], " ", ["op", "|"], " ", ["cmd", "Format-List"],
        ],
        output: {
          kind: "kv",
          rows: [
            ["DisplayName", "Ryan McDowell", "hero"],
            ["JobTitle", "Modern Workplace Solutions Architect"],
            ["CompanyName", "Netix Digital"],
            ["Availability", "Open to consulting", "accent"],
          ],
        },
      },
      {
        cmd: [
          ["cmd", "Get-MgDeviceManagementManagedDevice"], " ", ["param", "-All"], " ", ["op", "|"], "\n  ",
          ["cmd", "Group-Object"], " ", ["prop", "ComplianceState"], " ", ["op", "|"], " ", ["cmd", "Select-Object"], " ", ["prop", "Name"], ", ", ["prop", "Count"],
        ],
        output: {
          kind: "bars",
          rows: [["compliant", 46], ["inGracePeriod", 3], ["noncompliant", 2], ["unknown", 1]],
        },
      },
    ],
  },
  {
    id: "kql",
    colour: "m365",
    label: "kql",
    title: "Log Analytics",
    prompt: [["path", "la-workspace"], ["op", ">"]],
    steps: [
      {
        cmd: [
          ["type", "SigninLogs"], "\n", ["op", "|"], " ", ["kw", "where"], " ", ["prop", "TimeGenerated"], " ", ["op", ">"], " ", ["fn", "ago"], "(", ["num", "24h"], ")", "\n",
          ["op", "|"], " ", ["kw", "summarize"], " ", ["fn", "count"], "() ", ["kw", "by"], " ", ["prop", "ResultType"], "\n",
          ["op", "|"], " ", ["kw", "render"], " ", ["kw", "piechart"],
        ],
        output: {
          kind: "donut",
          rows: [["0 · success", 128], ["50074 · MFA required", 9], ["50126 · bad credentials", 4], ["53003 · blocked by policy", 2]],
        },
      },
      {
        cmd: [
          ["type", "Career"], "\n", ["op", "|"], " ", ["kw", "order by"], " ", ["prop", "Recency"], " ", ["kw", "asc"], "\n",
          ["op", "|"], " ", ["kw", "project"], " ", ["prop", "Role"], ", ", ["prop", "Company"],
        ],
        output: {
          kind: "table",
          cols: ["Role", "Company"],
          rows: [
            ["Founder & Director", "Netix Digital"],
            ["Cyber Security Architect", "NEXT Retail"],
            ["Workplace Technology Lead", "NEXT Retail"],
          ],
        },
      },
      {
        cmd: [
          ["type", "SigninLogs"], "\n", ["op", "|"], " ", ["kw", "where"], " ", ["prop", "TimeGenerated"], " ", ["op", ">"], " ", ["fn", "ago"], "(", ["num", "7d"], ")", "\n",
          ["op", "|"], " ", ["kw", "summarize"], " ", ["fn", "count"], "() ", ["kw", "by"], " ", ["fn", "bin"], "(", ["prop", "TimeGenerated"], ", ", ["num", "6h"], ")", "\n",
          ["op", "|"], " ", ["kw", "render"], " ", ["kw", "timechart"],
        ],
        output: {
          kind: "timeseries",
          unit: "sign-ins / 6h",
          series: [{ name: "count_", data: [14, 22, 31, 28, 36, 44, 39, 47, 52, 41, 38, 49, 58, 54, 46, 51, 63, 57, 49, 44, 52, 61, 66, 59, 48, 42, 55, 64] }],
        },
      },
    ],
  },
  {
    id: "gam",
    colour: "automation",
    label: "gam",
    title: "Google Workspace admin",
    prompt: [["path", "ryan@admin"], ":", ["path", "~"], ["op", "$"]],
    steps: [
      {
        cmd: [["cmd", "gam"], " print cros ", ["param", "fields"], " serialNumber,status,osVersion ", ["op", ">"], " cros.csv"],
        output: {
          kind: "progress",
          steps: [
            "Getting all ChromeOS Devices for the customer (may take some time on a large account)...",
            "Got 5,000 ChromeOS Devices...",
            "Got 15,000 ChromeOS Devices...",
            "Got 25,000 ChromeOS Devices...",
            "Got 35,000+ ChromeOS Devices...",
          ],
          stat: { value: "35,000+", label: "managed ChromeOS devices" },
        },
      },
      {
        cmd: [["cmd", "gam"], " print cros ", ["param", "query"], " ", ["str", "\"status:active\""], " ", ["param", "fields"], " deviceId,status,osVersion ", ["op", "|"], " ", ["cmd", "head"], " ", ["param", "-4"]],
        output: {
          kind: "table",
          cols: ["deviceId", "status", "osVersion"],
          rows: [
            ["8f3c…a1", "ACTIVE", "sample"],
            ["2b7e…09", "ACTIVE", "sample"],
            ["c41d…7f", "ACTIVE", "sample"],
          ],
          mono: true,
        },
      },
    ],
  },
  {
    id: "graph",
    colour: "identity",
    label: "graph",
    title: "Microsoft Graph API",
    prompt: [["path", "graph"], ["op", "❯"]],
    steps: [
      {
        cmd: [["method", "GET"], " ", ["url", "https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies"], ["param", "?$select=displayName,state&$top=3"]],
        output: {
          kind: "table",
          cols: ["displayName", "state"],
          rows: [
            ["Require MFA for all users", "enabled"],
            ["Require compliant device", "enabled"],
            ["Block legacy authentication", "enabled"],
          ],
          status: "200 OK",
        },
      },
      {
        cmd: [["method", "GET"], " ", ["url", "https://graph.microsoft.com/v1.0/identity/conditionalAccess/policies/"], ["var", "{id}"]],
        output: {
          kind: "json",
          status: "200 OK",
          data: {
            displayName: "Require MFA and a compliant device",
            state: "enabled",
            conditions: {
              users: { includeUsers: ["All"], excludeGroups: ["sg-break-glass"] },
              applications: { includeApplications: ["All"] },
              clientAppTypes: ["all"],
            },
            grantControls: {
              operator: "AND",
              builtInControls: ["mfa", "compliantDevice"],
            },
          },
        },
      },
    ],
  },
  {
    id: "metrics",
    colour: "observability",
    label: "metrics",
    title: "Observability",
    prompt: [["path", "datadog"], ["op", "❯"]],
    steps: [
      {
        cmd: [["fn", "avg"], ":", ["type", "system.cpu.user"], "{", ["prop", "env"], ":", ["str", "prod"], "} ", ["kw", "by"], " {", ["prop", "host"], "}"],
        output: {
          kind: "timeseries",
          unit: "% cpu",
          series: [
            { name: "host-01", data: [22, 24, 21, 27, 31, 29, 34, 38, 36, 41, 39, 35, 33, 37, 42, 46, 44, 40, 38, 35, 32, 30, 33, 36] },
            { name: "host-02", data: [15, 17, 16, 18, 22, 21, 24, 23, 27, 26, 29, 31, 28, 26, 24, 27, 30, 33, 31, 29, 27, 25, 26, 28] },
            { name: "host-03", data: [9, 11, 10, 12, 11, 14, 13, 16, 15, 14, 17, 19, 18, 16, 15, 17, 20, 22, 21, 19, 18, 17, 19, 21] },
          ],
        },
      },
      {
        cmd: [["fn", "top"], "(", ["fn", "avg"], ":", ["type", "system.disk.in_use"], "{", ["prop", "env"], ":", ["str", "prod"], "} ", ["kw", "by"], " {", ["prop", "host"], "}, ", ["num", "3"], ", ", ["str", "'mean'"], ", ", ["str", "'desc'"], ")"],
        output: {
          kind: "bars",
          rows: [["host-02", 71, "71%"], ["host-01", 58, "58%"], ["host-03", 43, "43%"]],
        },
      },
    ],
  },
];

/* ---- Command palette ------------------------------------------------------------ */
export const commands = [
  { cmd: "goto", arg: "#top", keys: "home hero top console", label: "Go to top", kbd: "↵" },
  { cmd: "goto", arg: "#about", keys: "about statement", label: "Go to About" },
  { cmd: "goto", arg: "#services", keys: "services architecture security zero trust compliance cyber essentials windows 365 cloud pc", label: "Go to Services" },
  { cmd: "goto", arg: "#stack", keys: "stack tools skills partners vendors intune entra sentinelone singularity siem purple datadog github aikido powershell", label: "Go to Stack" },
  { cmd: "goto", arg: "#career", keys: "career path experience next netix", label: "Go to Career path" },
  { cmd: "goto", arg: "#projects", keys: "projects personal pokehub pokemon f1 observer formula", label: "Go to Projects" },
  { cmd: "goto", arg: "#contact", keys: "contact talk consulting", label: "Go to Contact" },
  { cmd: "session", arg: "pwsh", keys: "pwsh powershell graph session console", label: "Run the pwsh session" },
  { cmd: "session", arg: "kql", keys: "kql kusto log analytics session console", label: "Run the kql session" },
  { cmd: "session", arg: "gam", keys: "gam google workspace chromeos session console", label: "Run the gam session" },
  { cmd: "session", arg: "graph", keys: "graph api conditional access json session console", label: "Run the graph session" },
  { cmd: "session", arg: "metrics", keys: "metrics datadog grafana observability session console", label: "Run the metrics session" },
  { cmd: "open", arg: "/linkedin", keys: "linkedin social", label: "Open LinkedIn", kbd: "↗" },
  { cmd: "open", arg: "/github", keys: "github code source", label: "Open GitHub", kbd: "↗" },
  { cmd: "open", arg: "https://netix.digital", keys: "netix website", label: "Open netix.digital", kbd: "↗" },
  { cmd: "open", arg: "https://pokehub.wiki", keys: "pokehub pokemon wiki kids project", label: "Open pokehub.wiki", kbd: "↗" },
  { cmd: "open", arg: "https://f1.observer", keys: "f1 observer formula one project", label: "Open f1.observer", kbd: "↗" },
  { cmd: "download", arg: "/ryan-mcdowell.vcf", keys: "vcard contact card save", label: "Download contact card", kbd: ".vcf" },
  { cmd: "copy", arg: "https://mcdowell.dev/", keys: "copy link url share", label: "Copy link to this page" },
  { cmd: "motion", keys: "motion animation reduce toggle", label: "Toggle motion" },
  { cmd: "replay", keys: "replay intro boot connect", label: "Replay the connect sequence" },
];
