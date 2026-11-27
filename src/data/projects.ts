export type Project = {
  name: string;
  description: string;
  url: string;
  homepage?: string;
  demoUrl?: string;
  language?: string;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  featured?: boolean;
  caseStudySlug?: string;
  status?: string;
  proofPoints?: string[];
  category: 'AI' | 'Games' | 'Simulation' | 'Utilities' | 'Web' | 'Learning';
};

export type CaseStudy = {
  slug: string;
  projectName: string;
  kicker: string;
  summary: string;
  repoUrl: string;
  role: string;
  stack: string[];
  proofPoints: string[];
  problem: string;
  approach: string[];
  implementation: string[];
  outcomes: string[];
  nextSteps: string[];
};

export const projects: Project[] = [
  {
    name: 'aeterna-roma',
    description: 'A decompilation of Total War: Rome II (2013), porting the 32-bit game to native 64-bit.',
    url: 'https://github.com/ctclostio/aeterna-roma',
    homepage: 'https://ctclostio.github.io/aeterna-roma/',
    language: 'C',
    topics: ['decompilation', 'reverse-engineering', 'porting', 'c'],
    stars: 2,
    forks: 0,
    updatedAt: '2026-11-26T06:21:32Z',
    category: 'Games',
  },
  {
    name: 'GhostAgentUSB',
    description: 'An offline AI browser agent that runs from a USB stick on a Windows PC: a local vision model, llama.cpp, and Playwright.',
    url: 'https://github.com/ctclostio/GhostAgentUSB',
    language: 'Python',
    topics: ['browser-agent', 'local-llm', 'llama-cpp', 'playwright', 'windows'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-18T23:45:35Z',
    category: 'AI',
  },
  {
    name: 'reaper',
    description: 'An AI agent that tests web apps you own or are authorized to assess, records evidence for each finding, and writes a Markdown report.',
    url: 'https://github.com/ctclostio/reaper',
    language: 'Python',
    topics: ['ai', 'claude', 'mcp', 'owasp', 'pentesting', 'python', 'security'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-05-06T03:06:14Z',
    featured: true,
    caseStudySlug: 'reaper',
    status: 'Security automation prototype',
    proofPoints: [
      'Four-phase OWASP-oriented scan method',
      '11 MCP pentesting tools exposed to the agent',
      'Markdown reports with confirmed findings and remediation notes',
    ],
    category: 'AI',
  },
  {
    name: 'MojaveAdventure',
    description: 'A Fallout-inspired text RPG for the terminal, written in Rust, with a local LLM as the game master.',
    url: 'https://github.com/ctclostio/MojaveAdventure',
    language: 'Rust',
    topics: ['ai', 'fallout', 'game', 'llm', 'rpg', 'rust', 'terminal'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-02T00:42:15Z',
    featured: true,
    status: 'Terminal game experiment',
    proofPoints: [
      'Rust CLI gameplay surface',
      'Local LLM dungeon-master direction',
      'Fallout-inspired RPG loop',
    ],
    category: 'Games',
  },
  {
    name: 'SmolDungeon',
    description: 'A terminal dungeon crawler in Go with tactical encounters, save files, and an optional LLM narrator.',
    url: 'https://github.com/ctclostio/SmolDungeon',
    language: 'Go',
    topics: ['ai', 'dungeon-crawler', 'game', 'go', 'llm'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-05-06T03:04:58Z',
    featured: true,
    caseStudySlug: 'smoldungeon',
    status: 'Case study published',
    proofPoints: [
      'Go CLI with scenario discovery and saves',
      'YAML encounter data separated from engine code',
      'Optional Fiber and SQLite DM infrastructure',
    ],
    category: 'Games',
  },
  {
    name: 'GoStarMap',
    description: 'A 3D solar system in Go. Planet positions come from JPL orbital elements and a Kepler solver; the galaxy behind them is procedural.',
    url: 'https://github.com/ctclostio/GoStarMap',
    language: 'Go',
    topics: ['3d', 'astronomy', 'go', 'visualization'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-02T00:42:15Z',
    featured: true,
    caseStudySlug: 'gostarmap',
    status: 'Case study published',
    proofPoints: [
      'JPL orbital elements advanced through a Kepler solver',
      'Custom GLSL lighting and raylib rendering',
      'Procedural galaxy backdrop with culling and LOD',
    ],
    category: 'Simulation',
  },
  {
    name: 'ReaderTTS',
    description: 'A local text-to-speech pipeline in Python, built on VibeVoice, with voice-cloning experiments.',
    url: 'https://github.com/ctclostio/ReaderTTS',
    language: 'Python',
    topics: ['ai', 'python', 'tts', 'vibevoice', 'voice-cloning'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-05-06T03:05:00Z',
    featured: true,
    status: 'AI audio experiment',
    proofPoints: [
      'VibeVoice-based text-to-speech pipeline',
      'Voice-cloning workflow exploration',
      'Python tooling for local audio generation',
    ],
    category: 'AI',
  },
  {
    name: 'SpaceSimulationPython',
    description: 'A 3D solar system you can move around in, built with Python and Ursina.',
    url: 'https://github.com/ctclostio/SpaceSimulationPython',
    language: 'Python',
    topics: ['3d', 'astronomy', 'python', 'simulation', 'ursina'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-05-06T03:05:02Z',
    featured: true,
    status: '3D simulation experiment',
    proofPoints: [
      'Python and Ursina 3D scene',
      'Solar-system visualization focus',
      'Interactive astronomy learning surface',
    ],
    category: 'Simulation',
  },
  {
    name: 'pdf-splitter',
    description: 'Splits a PDF that is over an upload limit into smaller files and bundles them into ZIPs.',
    url: 'https://github.com/ctclostio/pdf-splitter',
    language: 'Python',
    topics: ['cli', 'compression', 'pdf', 'python'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-10T03:06:22Z',
    category: 'Utilities',
  },
  {
    name: 'whiteMonster',
    description: 'A PowerShell mouse jiggler that keeps Windows awake. The name is bigger than the script.',
    url: 'https://github.com/ctclostio/whiteMonster',
    language: 'PowerShell',
    topics: ['mouse-jiggler', 'powershell', 'utility', 'windows'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-04-26T15:44:50Z',
    category: 'Utilities',
  },
  {
    name: 'baseball-stats-app',
    description: 'A web app for looking up and tracking baseball statistics.',
    url: 'https://github.com/ctclostio/baseball-stats-app',
    language: 'Web',
    topics: ['baseball', 'stats', 'web'],
    stars: 0,
    forks: 0,
    updatedAt: '2026-05-06T03:05:01Z',
    category: 'Web',
  },
  {
    name: 'Internal-OCR-Tool',
    description: 'Python OCR tooling that turns scanned documents into searchable text.',
    url: 'https://github.com/ctclostio/Internal-OCR-Tool',
    language: 'Python',
    topics: ['document-processing', 'ocr', 'python'],
    stars: 1,
    forks: 0,
    updatedAt: '2024-03-26T16:08:05Z',
    category: 'Utilities',
  },
  {
    name: 'PythonPlayground',
    description: 'Small Python experiments, kept in one place.',
    url: 'https://github.com/ctclostio/PythonPlayground',
    language: 'Python',
    topics: ['flask', 'portfolio', 'python'],
    stars: 0,
    forks: 0,
    updatedAt: '2024-12-26T21:06:51Z',
    category: 'Learning',
  },
  {
    name: 'GameJAM',
    description: 'Small GameMaker games, each made for a weekly jam.',
    url: 'https://github.com/ctclostio/GameJAM',
    language: 'Game Maker Language',
    topics: ['game-jam', 'gamemaker', 'games'],
    stars: 1,
    forks: 0,
    updatedAt: '2024-07-05T19:04:49Z',
    category: 'Games',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'reaper',
    projectName: 'reaper',
    kicker: 'AI security automation',
    summary:
      'How an AI agent, 11 purpose-built tools, and an evidence-first workflow fit together for authorized web security testing.',
    repoUrl: 'https://github.com/ctclostio/reaper',
    role: 'Solo builder: agent workflow, MCP tool surface, scan phases, CLI usage, and report format.',
    stack: ['Python', 'MCP', 'Claude Code', 'OWASP Top 10', 'Markdown reporting'],
    proofPoints: [
      'Four scan phases: reconnaissance, analysis, exploitation, and reporting.',
      '11 MCP tools cover HTTP requests, crawling, headers, cookies, CORS, methods, TLS, payload tests, fuzzing, payload loading, and finding recording.',
      'Reports include severity summaries, evidence, curl reproduction steps, remediation advice, attack-surface notes, and methodology.',
    ],
    problem:
      'A scan is only useful if it stays in scope, records evidence, and separates possible issues from confirmed findings. Reaper is built around those three rules, for applications the tester owns or is explicitly authorized to assess.',
    approach: [
      'Use an AI agent for reasoning and test selection while keeping HTTP, crawling, payload, and reporting actions behind a purpose-built MCP server.',
      'Structure the scan around a four-phase methodology so reconnaissance, analysis, exploitation, and reporting are explicit rather than ad hoc.',
      'Constrain execution with options for allowed scope, request budget, timeout, output directory, and model selection.',
      'Report confirmed vulnerabilities with reproduction steps and remediation advice instead of raw scan noise.',
    ],
    implementation: [
      'Python CLI entry point accepts a target URL and scan options such as `--scope`, `--max-requests`, `--timeout`, `--output`, and `--model`.',
      'The MCP server exposes specialized tools for inspecting attack surface, security headers, cookie flags, CORS, dangerous HTTP methods, TLS, and payload behavior.',
      'Curated payload lists support categories such as SQL injection, XSS, SSTI, traversal, and SSRF.',
      'Findings are recorded with evidence and exported to markdown reports suitable for review.',
    ],
    outcomes: [
      'A concrete AI-agent architecture for authorized black-box web application testing.',
      'A clearer separation between agent reasoning, test execution, evidence capture, and final reporting.',
    ],
    nextSteps: [
      'Add a sanitized demo report from a deliberately vulnerable local app.',
      'Capture a short terminal run-through for the portfolio.',
      'Add CI-safe fixtures for tool behavior without scanning third-party systems.',
    ],
  },
  {
    slug: 'smoldungeon',
    projectName: 'SmolDungeon',
    kicker: 'AI-assisted terminal game architecture',
    summary:
      'Building a terminal dungeon that remembers what happened: deterministic game state, saved sessions, and a place for an AI narrator.',
    repoUrl: 'https://github.com/ctclostio/SmolDungeon',
    role: 'Solo builder: gameplay loop, Go workspace, CLI UX, scenario format, persistence direction, and AI integration surface.',
    stack: ['Go', 'CLI', 'YAML scenarios', 'Fiber', 'SQLite', 'OpenAI-compatible LLM APIs'],
    proofPoints: [
      'Terminal-first game loop with scenario discovery, run start, continuation, and save listing.',
      'Go workspace separates CLI, DM/server infrastructure, and shared scenario data.',
      'State direction uses immutable events and snapshots so sessions can be reconstructed.',
    ],
    problem:
      'SmolDungeon is a terminal tactics game where scenarios, saves, and state transitions are explicit enough to test, continue, and change. The LLM narrates and plays enemies; it does not own the game state.',
    approach: [
      'Make the CLI the primary product surface so the game can run locally without a browser frontend or Node runtime.',
      'Use shared YAML scenarios to separate encounter design from engine code and make new adventures easy to add.',
      'Keep the Go DM/server module as optional infrastructure for APIs, tests, SQLite event sourcing, snapshots, and LLM-assisted enemy/narration features.',
      'Treat LLM output as an enhancement layer around deterministic game actions instead of the sole source of truth for game state.',
    ],
    implementation: [
      'Root Go workspace with `apps/cli` for the terminal client, `apps/dm-go` for the Go DM/server module, and `scenarios/` for shared encounter definitions.',
      'CLI commands for scenario discovery, starting a run, continuing saves, listing saves, and pointing to alternate scenario directories.',
      'Go/Fiber DM endpoints for state summaries, dice checks, action application, session management, and health checks.',
      'SQLite persistence model based on immutable events plus snapshots so sessions can be reconstructed instead of overwritten.',
      'OpenAI-compatible LLM configuration for narration and AI enemy actions through environment variables.',
    ],
    outcomes: [
      'A Go-first, CLI-first game surface that can be built as a single terminal binary.',
      'A cleaner architecture boundary between deterministic state, scenario data, optional API infrastructure, and LLM behavior.',
      'Test commands cover both modules: `go test ./apps/cli/...` and `go test ./apps/dm-go/...`.',
    ],
    nextSteps: [
      'Add richer scenario content and enemy behavior packs.',
      'Tighten save-game UX and replay/debug tooling around the event log.',
      'Add a short terminal demo GIF for the portfolio card once the visual loop is stable.',
    ],
  },
  {
    slug: 'gostarmap',
    projectName: 'GoStarMap',
    kicker: 'Real-time astronomy visualization',
    summary:
      'From orbital equations to a flyable galaxy: the math, shaders, and performance decisions behind a solar system renderer in Go.',
    repoUrl: 'https://github.com/ctclostio/GoStarMap',
    role: 'Solo builder: renderer, orbital package, galaxy generation, controls, HUD targeting, shader lighting, and performance strategy.',
    stack: ['Go', 'raylib-go', 'GLSL shaders', 'Kepler solver', 'JPL Horizons data', 'Procedural generation'],
    proofPoints: [
      'Real-time scene includes the Sun, planets, nearby stars, and a procedural Milky Way.',
      'Pure-Go orbital helpers keep math testable outside a graphics context.',
      'Rendering strategy includes LOD bands, distance culling, cached meshes, and reduced shader uniform churn.',
    ],
    problem:
      'GoStarMap is a first-person 3D flight through the solar system. Planet positions come from Keplerian mechanics and real orbital elements, not hand-placed animation.',
    approach: [
      'Use Go and raylib for a compact real-time renderer with custom shader hooks for the Sun and planets.',
      'Split orbital math into a pure-Go package so Kepler solving, time scaling, and coordinate conversions can be tested without a graphics context.',
      'Generate a galaxy-scale backdrop procedurally, then use level-of-detail and distance culling to keep the frame budget under control.',
      'Expose simulation time, lighting presets, teleport targeting, and HUD overlays as keyboard-driven exploration tools.',
    ],
    implementation: [
      'Planet motion is advanced from JPL Horizons J2000.0 orbital elements through a Newton-Raphson Kepler solver.',
      'The renderer draws the Sun, eight planets, named nearby stars, and a procedural Milky Way disk/bulge/spiral-arm star field.',
      'Custom GLSL shaders provide HDR-style Sun emission and enhanced planet lighting with runtime lighting presets.',
      'The camera tracks yaw and pitch explicitly, clamps near-vertical look angles, and rebuilds forward/right vectors to avoid gimbal-lock navigation issues.',
      'Performance work includes star LOD bands, render-distance culling, precomputed star colors, cached planet meshes, and reduced per-frame shader uniform churn.',
    ],
    outcomes: [
      'Real-time 3D exploration with adjustable window size, fullscreen mode, target inspection, constellation lines, and time controls from paused to high-speed orbital motion.',
      'Pure-Go tests for `orbital/...` and `internal/...` keep math and celestial helpers CI-friendly despite native graphics dependencies.',
    ],
    nextSteps: [
      'Capture screenshots or a short fly-through clip for the portfolio once a preferred camera route is chosen.',
      'Reintroduce bloom/post-processing after the current shader pipeline is stable.',
      'Add more educational overlays for scale, orbital eccentricity, and selected-body comparisons.',
    ],
  },
];

export const categories = ['All', 'AI', 'Games', 'Simulation', 'Utilities', 'Web', 'Learning'] as const;

export const allTopics = Array.from(new Set(projects.flatMap((project) => project.topics))).sort();

export const featuredProjects = projects.filter((project) => project.featured);
