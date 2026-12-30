// src/data/projects.ts
import type { ImageMetadata } from "astro";

import circlyDesktopDark from "../assets/projects/circly/circly-desktop-dark.png";
import circlyDesktopLight from "../assets/projects/circly/circly-desktop-light.png";
import circlyMobileFeed from "../assets/projects/circly/circly-mobile-feed.png";
import circlyProfile from "../assets/projects/circly/circly-profile.png";
import circlyThreadDetail from "../assets/projects/circly/circly-thread-detail.png";
import mdforgeDashboardLight from "../assets/projects/mdforge/01-dashboard-hero-light.png";
import mdforgeDashboardDark from "../assets/projects/mdforge/02-dashboard-hero-dark.png";
import mdforgeDashboardTemplates from "../assets/projects/mdforge/03-dashboard-templates-light.png";
import mdforgeEditorMermaidLight from "../assets/projects/mdforge/06-editor-mermaid-light.png";
import mdforgeEditorKatexDark from "../assets/projects/mdforge/07-editor-katex-dark.png";
import mdforgeEditorExportModal from "../assets/projects/mdforge/08-editor-export-modal.png";

export interface ProjectSnapshot {
  id: string;
  label: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  device?: "desktop" | "mobile";
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface EngineeringHighlight {
  title: string;
  tag: string;
  summary: string;
}

export interface ProjectCapability {
  title: string;
  description: string;
}

export interface TechStackGroup {
  category: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface ProjectShowcase {
  liveUrl?: string;
  repoUrl?: string;
  overview: string[];
  specs: ProjectSpec[];
  snapshots: ProjectSnapshot[];
  engineeringHighlights: EngineeringHighlight[];
  capabilities: ProjectCapability[];
  stackGroups: TechStackGroup[];
}

export type ProjectStatus = "live" | "in-development" | "beta" | "archived";

export interface ProjectStatusMeta {
  label: string;
  iconClass: string;
}

export const projectStatusMeta: Record<ProjectStatus, ProjectStatusMeta> = {
  live: {
    label: "Live",
    iconClass: "text-lime-400",
  },
  "in-development": {
    label: "In Dev",
    iconClass: "text-rose-400",
  },
  beta: {
    label: "Beta",
    iconClass: "text-violet-400",
  },
  archived: {
    label: "Archived",
    iconClass: "text-workbench-muted",
  },
};

export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlight: string;
  status: ProjectStatus;
  stack: string[];
  link?: string;
  isProduct?: boolean;
  showcase?: ProjectShowcase;
}

// Reorder entries below to change display priority — PRJ_01, PRJ_02, ... are assigned automatically.
const projectEntries: Omit<Project, "id">[] = [
  {
    slug: "cartea",
    name: "Cartea",
    tagline: "Digital Wedding Invitations",
    description:
      "A multi-theme digital wedding invitation platform with live desktop and mobile previews, personalized guest links, RSVP, digital envelopes (QRIS), calendar reminders, and WhatsApp ordering.",
    highlight: "Multi-Theme Stationery",
    status: "beta",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://cartea-ashen.vercel.app/",
    isProduct: true,
    showcase: {
      liveUrl: "https://cartea-ashen.vercel.app/",
      overview: [
        "Cartea is a digital wedding invitation platform designed with a fine stationery aesthetic, offering couples a clean, warm alternative to cluttered invitation templates.",
        "Visitors can explore curated themes in the catalog, try interactive desktop and mobile previews, test personalized guest names, and place orders directly via WhatsApp across Basic, Utama, and Custom packages.",
      ],
      specs: [
        { label: "Role / Scope", value: "Product Design & Full Frontend" },
        { label: "Framework", value: "Next.js (App Router) + React" },
        { label: "Styling & Type", value: "Tailwind CSS + Google Fonts" },
        { label: "Deployment", value: "Vercel (id_ID Locale)" },
      ],
      snapshots: [],
      engineeringHighlights: [
        {
          title: "Multi-Theme Showcase & Catalog",
          tag: "Product UX",
          summary:
            "Curated invitation themes organized by style category—such as Sage Botanical (Modern Botanical) and Javanese Royal Gold (Traditional Heritage)—with live interactive demo routes for each theme.",
        },
        {
          title: "Mobile-First & Desktop Split Previews",
          tag: "Responsive Design",
          summary:
            "An interactive preview section lets couples switch between themes and inspect both the mobile envelope flow and the split-screen desktop invitation layout before ordering.",
        },
        {
          title: "Personalized Guest Links & Reminders",
          tag: "Invitation Engine",
          summary:
            "Supports unlimited personalized guest name greetings, live countdown timers, Google Calendar and .ics downloads, and one-tap Google Maps directions per event session.",
        },
        {
          title: "Streamlined WhatsApp Order Flow",
          tag: "Conversion",
          summary:
            "Every theme card and pricing tier (Basic, Utama, and Custom) generates pre-filled WhatsApp messages so couples can request themes or custom designs without filling out long forms.",
        },
      ],
      capabilities: [
        {
          title: "Personalized Guest Greetings & Music",
          description:
            "Generate unlimited unique links displaying each guest’s name automatically, paired with custom background music that plays softly when the invitation is opened.",
        },
        {
          title: "Schedule, Countdown & Maps",
          description:
            "Display Akad and Resepsi schedules with live countdowns, Google Calendar and .ics save buttons, and direct Google Maps links for each venue.",
        },
        {
          title: "Digital Envelope & QRIS",
          description:
            "Share bank account details, QRIS codes, and gift shipping addresses with one-tap copy controls for guests.",
        },
        {
          title: "Interactive RSVP & Wishes Book",
          description:
            "Let guests confirm attendance and leave blessings in an organized wishes book inside the invitation.",
        },
      ],
      stackGroups: [
        {
          category: "Frontend & Design",
          items: [
            { name: "Next.js", role: "App Router & static/SSR pages" },
            { name: "React", role: "Interactive theme previews & UI" },
            { name: "TypeScript", role: "Type-safe application logic" },
            { name: "Tailwind CSS", role: "Fine stationery responsive layout" },
          ],
        },
        {
          category: "Hosting & Delivery",
          items: [{ name: "Vercel", role: "Production hosting & deployment" }],
        },
      ],
    },
  },
  {
    slug: "denaloka",
    name: "Denaloka",
    tagline: "Schematic Location Map Editor",
    description:
      "A browser-based schematic location map studio for invitations, events, and print with vector road drafting, Google Maps reference tracing, one-click auto-tidy, and SVG/PNG/JSON export.",
    highlight: "Vector Map Studio",
    status: "live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://denaloka.vercel.app/",
    isProduct: true,
    showcase: {
      liveUrl: "https://denaloka.vercel.app/",
      overview: [
        "Denaloka is a schematic location map editor created by Cartea for wedding invitations, event guides, print shops, and local businesses that need clean, legible venue maps without wrestling with general-purpose design tools.",
        "Users can trace over Google Maps or reference images, draw structured roads, routes, and landmarks on a snap-to-grid vector canvas, preview multiple map themes, and export directly to theme-adaptive SVG, print-ready SVG, 2× PNG, or JSON.",
      ],
      specs: [
        { label: "Role / Scope", value: "Product Design & Canvas Engine" },
        { label: "Framework", value: "Next.js (App Router) + React" },
        { label: "Canvas & Export", value: "Interactive SVG + 2× PNG + JSON" },
        { label: "Deployment", value: "Vercel (Local-First Storage)" },
      ],
      snapshots: [],
      engineeringHighlights: [
        {
          title: "Precision Vector Drafting Engine",
          tag: "Canvas UX",
          summary:
            "Built-in snap-to-grid (10px / 20px), configurable angle locking (15° / 30° / 45°) with Shift free-angle override, pixel rulers, zoom/pan controls, and full undo/redo history for fast schematic map drawing.",
        },
        {
          title: "One-Click Auto-Tidy Layout",
          tag: "Smart Geometry",
          summary:
            "A dedicated tidy action snaps points back to the grid, straightens road segments, and separates overlapping text labels so hand-drawn maps look crisp and balanced immediately.",
        },
        {
          title: "Google Maps & Reference Underlay",
          tag: "Tracing Workflow",
          summary:
            "Load Google Maps or custom reference images behind the vector canvas to trace real-world intersections, toll exits, rivers, and landmarks into clean simplified diagrams.",
        },
        {
          title: "Theme-Adaptive & Standalone SVG Export",
          tag: "Export Engine",
          summary:
            "Exports dynamic SVGs wired with --inv-* CSS variables to automatically match Cartea invitation themes, alongside standalone SVGs for print/Figma/Illustrator, 2× high-res PNGs, and JSON project files.",
        },
      ],
      capabilities: [
        {
          title: "Infrastructure, Routes & Landmarks",
          description:
            "Dedicated drawing tools for main roads, alleys, toll roads, railways, rivers, route paths, roundabouts, zones, direction arrows, street labels, and destination pins.",
        },
        {
          title: "Canvas Presets & Metadata Overlays",
          description:
            "Switch between 3:2 landscape and 4:5 portrait ratios, adjust outer padding, and place toggleable compass roses and address cards (title, address, coordinates) in any corner.",
        },
        {
          title: "Live Theme Previews & Shortcuts",
          description:
            "Preview maps in Neutral, Dark Blueprint, and Monochrome styles, toggle Daylight/Dark studio UI, and navigate quickly with single-key tool shortcuts.",
        },
        {
          title: "Local Projects & Multi-Format Export",
          description:
            "Manage multiple map projects locally in the browser, export or import JSON backups, and download theme-adaptive SVG, standalone SVG, or 2× PNG assets.",
        },
      ],
      stackGroups: [
        {
          category: "Application & Canvas",
          items: [
            { name: "Next.js", role: "App Router framework" },
            { name: "React", role: "Interactive studio & inspector UI" },
            { name: "TypeScript", role: "Typed geometry & map state" },
            { name: "Tailwind CSS", role: "Studio layout & theme styling" },
          ],
        },
        {
          category: "Hosting & Delivery",
          items: [{ name: "Vercel", role: "Production hosting & deployment" }],
        },
      ],
    },
  },
  {
    slug: "mdforge",
    name: "MDForge",
    tagline: "Local Markdown Publishing Workbench",
    description:
      "A private browser Markdown editor with a live A4 split preview, LaTeX math, Mermaid diagrams, and local export to vector PDF, standalone HTML, and Markdown with zero server uploads.",
    highlight: "100% Local & Private",
    status: "live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CodeMirror"],
    link: "https://mdforge-ashen.vercel.app/",
    isProduct: true,
    showcase: {
      liveUrl: "https://mdforge-ashen.vercel.app/",
      repoUrl: "https://github.com/alterashy/mdforge",
      overview: [
        "MDForge is a local Markdown editor built for developers, students, and writers who want clean PDF and HTML documents without uploading files to external servers.",
        "Everything runs inside the browser, including Markdown parsing, code highlighting, LaTeX math, Mermaid diagrams, autosave, and file exports.",
      ],
      specs: [
        {
          label: "Role / Scope",
          value: "Frontend Architecture & Export Engine",
        },
        { label: "Framework", value: "Next.js 16 (App Router) + React 19" },
        { label: "Editor & Math", value: "CodeMirror 6 + KaTeX + Mermaid" },
        { label: "Privacy Model", value: "100% Local in Browser" },
      ],
      snapshots: [
        {
          id: "editor-mermaid-light",
          label: "Editor + Mermaid",
          src: mdforgeEditorMermaidLight,
          alt: "MDForge split editor with live Mermaid diagram rendering in light theme",
          caption:
            "Resizable CodeMirror 6 editor next to a live A4 preview rendering crisp Mermaid vector diagrams.",
          device: "desktop",
        },
        {
          id: "editor-katex-dark",
          label: "Editor + KaTeX Dark",
          src: mdforgeEditorKatexDark,
          alt: "MDForge dark theme editor showing KaTeX LaTeX math formulas",
          caption:
            "Dark writing theme with VS Code syntax highlighting and live KaTeX math formulas.",
          device: "desktop",
        },
        {
          id: "editor-export-modal",
          label: "Export Modal",
          src: mdforgeEditorExportModal,
          alt: "MDForge export options dialog for PDF, HTML, and Markdown",
          caption:
            "Export dialog to choose paper size (A4 or US Letter), margin presets, and output format.",
          device: "desktop",
        },
        {
          id: "dashboard-light",
          label: "Dashboard Light",
          src: mdforgeDashboardLight,
          alt: "MDForge dashboard hero in light mode",
          caption:
            "Home dashboard with saved draft recovery and quick access to the editor.",
          device: "desktop",
        },
        {
          id: "dashboard-dark",
          label: "Dashboard Dark",
          src: mdforgeDashboardDark,
          alt: "MDForge dashboard hero in dark mode",
          caption:
            "Dark theme for comfortable reading while keeping exported PDFs on clean white paper.",
          device: "desktop",
        },
        {
          id: "dashboard-templates",
          label: "Starter Templates",
          src: mdforgeDashboardTemplates,
          alt: "MDForge starter templates library",
          caption:
            "Ready to use templates for technical specs, academic papers, resumes, and meeting notes.",
          device: "desktop",
        },
      ],
      engineeringHighlights: [
        {
          title: "Clean Light Paper PDF Printing",
          tag: "PDF Engine",
          summary:
            "When printing from dark mode, the exporter temporarily applies the chosen paper size and margins, switches the page and Mermaid SVGs to light mode for crisp paper output, and restores dark mode right after.",
        },
        {
          title: "Smooth Two Way Scroll Sync",
          tag: "Editor UX",
          summary:
            "Keeps the editor and A4 preview aligned using animation frame throttled scroll listeners with a guard flag so scrolling one pane never triggers a loop in the other.",
        },
        {
          title: "Safe HTML, Math & Diagram Rendering",
          tag: "Security",
          summary:
            "Parses Markdown, code blocks, KaTeX math, and Mermaid diagrams, then cleans the output with DOMPurify using a custom allowlist that keeps math and SVG graphics intact.",
        },
        {
          title: "Offline Ready & Fault Tolerant",
          tag: "Resilience",
          summary:
            "Loads Mermaid on demand with per diagram error handling so one broken diagram never crashes the preview, paired with localStorage autosave and offline HTML export.",
        },
      ],
      capabilities: [
        {
          title: "Live Split Editor",
          description:
            "Write in CodeMirror 6 with VS Code syntax highlighting beside a resizable A4 preview and optional two way scroll sync.",
        },
        {
          title: "Vector PDF Export",
          description:
            "Export crisp vector PDFs using native print layout rules with A4 or US Letter paper sizes, margin presets, and clean page breaks.",
        },
        {
          title: "Standalone HTML & Markdown Export",
          description:
            "Download a single offline HTML file with bundled styles and safe sanitization, or save clean GitHub Flavored Markdown.",
        },
        {
          title: "Math, Diagrams & Templates",
          description:
            "Render inline and block KaTeX formulas, live Mermaid flowcharts and graphs, local draft autosave, and starter templates.",
        },
      ],
      stackGroups: [
        {
          category: "Application & Editor",
          items: [
            { name: "Next.js", role: "App Router framework (v16)" },
            { name: "React", role: "Interactive editor UI (v19)" },
            { name: "TypeScript", role: "Typed editor & export logic" },
            { name: "Tailwind CSS", role: "UI & print layout styling" },
            { name: "CodeMirror", role: "CodeMirror 6 Markdown editor" },
          ],
        },
        {
          category: "Rendering & Security",
          items: [
            { name: "Markdown It", role: "Markdown & code block parser" },
            { name: "KaTeX", role: "Fast LaTeX math rendering" },
            { name: "Mermaid", role: "Vector diagrams from text" },
            { name: "DOMPurify", role: "Safe HTML & SVG sanitization" },
          ],
        },
      ],
    },
  },
  {
    slug: "circly",
    name: "Circly",
    tagline: "Threads Style Social Platform",
    description:
      "A social microblogging web app with For You and Following feeds, chained thread posts, nested replies, persona switching, and database storage powered by Hono and Turso.",
    highlight: "Hono + Turso",
    status: "live",
    stack: ["React", "TypeScript", "Tailwind CSS", "Hono", "Turso", "Zustand"],
    link: "https://circly-ashen.vercel.app/",
    showcase: {
      liveUrl: "https://circly-ashen.vercel.app/",
      repoUrl: "https://github.com/alterashy/circly",
      overview: [
        "Circly is a full stack social web app inspired by Threads. It was built to show clean database design for social feeds, responsive UI, and a fast API backend.",
        "Visitors and interviewers can switch between demo accounts from the sidebar to test following users, mutual connections, chained threads, bookmarks, and likes without creating an account.",
      ],
      specs: [
        { label: "Role / Scope", value: "Full Stack Architecture & UI" },
        { label: "Frontend", value: "React 19 + Vite + Zustand" },
        { label: "Backend API", value: "Hono (Node & Vercel Serverless)" },
        { label: "Database", value: "Turso (libSQL / SQLite)" },
      ],
      snapshots: [
        {
          id: "desktop-dark",
          label: "Desktop Dark",
          src: circlyDesktopDark,
          alt: "Circly desktop home feed in dark theme",
          caption:
            "Main For You and Following feed with sidebar navigation, post actions, and discovery panel in dark mode.",
          device: "desktop",
        },
        {
          id: "desktop-light",
          label: "Desktop Light",
          src: circlyDesktopLight,
          alt: "Circly desktop home feed in light theme",
          caption:
            "Clean light mode theme with matching layout and readable typography across every screen.",
          device: "desktop",
        },
        {
          id: "thread-detail",
          label: "Thread Detail",
          src: circlyThreadDetail,
          alt: "Circly nested thread detail and chained loops view",
          caption:
            "Multi part thread posts and nested reply conversations connected in a single thread view.",
          device: "desktop",
        },
        {
          id: "profile",
          label: "Profile & Graph",
          src: circlyProfile,
          alt: "Circly user profile and social graph view",
          caption:
            "User profile page showing bio details, followers, following, mutual connections, and posts.",
          device: "desktop",
        },
        {
          id: "mobile-feed",
          label: "Mobile Feed",
          src: circlyMobileFeed,
          alt: "Circly responsive mobile feed layout",
          caption:
            "Mobile layout with bottom navigation and compact post cards designed for smaller screens.",
          device: "mobile",
        },
      ],
      engineeringHighlights: [
        {
          title: "Fast Single Request Loading",
          tag: "API Performance",
          summary:
            "The bootstrap endpoint groups 7 database read queries into one Turso batch call, loading users, follows, posts, likes, reposts, bookmarks, and activity in a single request.",
        },
        {
          title: "Simple Relational Post Model",
          tag: "Data Modeling",
          summary:
            "One indexed posts table stores regular posts, ordered multi part threads, and nested replies, linked cleanly across 7 tables with automatic cascade deletes.",
        },
        {
          title: "Safe Server Side API",
          tag: "Security & Deploy",
          summary:
            "All database calls run through a Hono backend so Turso credentials never reach the browser. The same API code runs both locally on Node and on Vercel serverless functions.",
        },
        {
          title: "Instant Demo Account Switching",
          tag: "Reviewer UX",
          summary:
            "Seeded demo accounts let reviewers switch users in one click to test follows, mutual lists, reposts, and activity alerts with zero login friction.",
        },
      ],
      capabilities: [
        {
          title: "Home Feed & Chained Loops",
          description:
            "Browse For You and Following feeds, write single posts or multi part threads, and reply inside nested conversations.",
        },
        {
          title: "Social Graph & Engagement",
          description:
            "Like posts and replies, repost updates, save bookmarks, follow or unfollow users, and view Followers, Following, and Mutuals.",
        },
        {
          title: "Explore & Activity Stream",
          description:
            "Search posts, hashtags, and people, check trending topics, and view live notifications for likes, replies, reposts, and follows.",
        },
        {
          title: "Persona Switcher & Themes",
          description:
            "Switch between demo accounts from the sidebar and toggle between Dark and Light themes at any time.",
        },
      ],
      stackGroups: [
        {
          category: "Frontend",
          items: [
            { name: "React", role: "UI components (React 19)" },
            { name: "TypeScript", role: "Static typing across the app" },
            { name: "Vite", role: "Fast dev server & build tool" },
            { name: "Tailwind CSS", role: "Utility styling (v4)" },
            { name: "Zustand", role: "Simple client state management" },
            { name: "Framer Motion", role: "Smooth UI animations" },
          ],
        },
        {
          category: "Backend & Persistence",
          items: [
            { name: "Hono", role: "Lightweight REST API" },
            { name: "Turso", role: "Managed libSQL database" },
            { name: "Vercel", role: "Hosting & serverless API" },
          ],
        },
      ],
    },
  },
];

export const projects: Project[] = projectEntries.map((project, index) => ({
  ...project,
  id: `PRJ_${String(index + 1).padStart(2, "0")}`,
}));
