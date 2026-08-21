import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';
import path from 'path';
import fs from 'fs';
import { randomUUID } from 'crypto';

const dbPath = path.join(process.cwd(), 'data', 'lab.db');
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const sqlite = new Database(dbPath);
sqlite.pragma('journal_mode = WAL');
sqlite.pragma('foreign_keys = ON');
const db = drizzle(sqlite, { schema });

const now = Math.floor(Date.now() / 1000);

// Skill nodes: AI-tooling skills plus a mid-level full-stack skill tree.
// Seeding is additive — re-running the seed inserts any skills you don't have yet.
const SKILLS: { name: string; category: string }[] = [
  // AI coding skills
  { name: 'Prompt Engineering', category: 'techniques' },
  { name: 'Custom Instructions', category: 'techniques' },
  { name: 'MCP Servers', category: 'tools' },
  { name: 'Agentic Workflows', category: 'patterns' },
  { name: 'Code Generation', category: 'techniques' },
  { name: 'Debugging with AI', category: 'techniques' },
  { name: 'AI-Assisted Architecture', category: 'patterns' },
  { name: 'Tool Orchestration', category: 'tools' },
  // .NET full-stack (mid-level)
  { name: 'ASP.NET Core APIs', category: 'dotnet' },
  { name: 'Entity Framework Core', category: 'dotnet' },
  { name: 'C# Async & Performance', category: 'dotnet' },
  { name: '.NET Auth & Security', category: 'dotnet' },
  { name: '.NET Testing & Delivery', category: 'dotnet' },
  // Frontend (React / TypeScript)
  { name: 'TypeScript Type System', category: 'frontend' },
  { name: 'React Patterns & Hooks', category: 'frontend' },
  { name: 'State & Data Fetching', category: 'frontend' },
  { name: 'Frontend Performance', category: 'frontend' },
  { name: 'Frontend Testing', category: 'frontend' },
  // Practical system design
  { name: 'API Design', category: 'system-design' },
  { name: 'Caching & CDNs', category: 'system-design' },
  { name: 'Data Modeling at Scale', category: 'system-design' },
  { name: 'Queues & Async Processing', category: 'system-design' },
  { name: 'Resilience & Observability', category: 'system-design' },
  // Architecture
  { name: 'Architecture Styles', category: 'architecture' },
  { name: 'Domain Modeling (DDD)', category: 'architecture' },
  { name: 'Distributed Systems Patterns', category: 'architecture' },
  { name: 'Architecture Decisions & Refactoring', category: 'architecture' },
];

export async function seed() {
  // Create tables first so the seed works on a fresh database
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS experiments (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      hypothesis TEXT,
      tool TEXT,
      skill TEXT,
      status TEXT DEFAULT 'planned',
      tags TEXT,
      outcome TEXT,
      started_at INTEGER,
      completed_at INTEGER,
      created_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS evaluations (
      id TEXT PRIMARY KEY,
      experiment_id TEXT NOT NULL REFERENCES experiments(id),
      dimension TEXT NOT NULL,
      score INTEGER NOT NULL,
      notes TEXT,
      created_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS log_entries (
      id TEXT PRIMARY KEY,
      experiment_id TEXT NOT NULL REFERENCES experiments(id),
      content TEXT NOT NULL,
      type TEXT DEFAULT 'observation',
      created_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS skill_nodes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      category TEXT,
      parent_id TEXT,
      created_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS experiment_queue (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      rationale TEXT,
      skill_node_id TEXT,
      priority INTEGER DEFAULT 10,
      created_at INTEGER
    );
  `);

  const firstRun = db.select().from(schema.skillNodes).all().length === 0;

  // Skills: additive upsert by unique name — safe to re-run anytime
  const insertSkill = sqlite.prepare(
    'INSERT OR IGNORE INTO skill_nodes (id, name, category, created_at) VALUES (?, ?, ?, ?)'
  );
  let added = 0;
  for (const skill of SKILLS) {
    const result = insertSkill.run(randomUUID(), skill.name, skill.category, now);
    added += result.changes;
  }
  console.log(added > 0 ? `Added ${added} skill node(s).` : 'Skill nodes already up to date.');

  const skillIdByName = new Map<string, string>(
    db.select().from(schema.skillNodes).all().map((s) => [s.name, s.id] as [string, string])
  );

  // Example experiment + evaluations + journal: first run only
  if (firstRun) {
    const expId = randomUUID();
    db.insert(schema.experiments).values({
      id: expId,
      title: 'Claude Code + CLAUDE.md for API scaffolding',
      hypothesis: 'Using a custom CLAUDE.md file with project-specific conventions will significantly improve the quality and consistency of generated API endpoints compared to vanilla prompting.',
      tool: 'Claude Code',
      skill: 'Code Generation',
      status: 'completed',
      tags: JSON.stringify(['claude-code', 'api', 'scaffolding', 'custom-instructions']),
      outcome: 'The CLAUDE.md approach dramatically improved output quality. Generated APIs followed project conventions consistently, error handling was correct on first try, and the code style matched existing codebase. Key insight: the more specific the instructions, the less iteration needed.',
      startedAt: now - 86400 * 7,
      completedAt: now - 86400 * 2,
      createdAt: now - 86400 * 7,
    }).run();

    const evals = [
      { dimension: 'code_quality', score: 4, notes: 'Clean code, followed conventions well. Minor formatting issues.' },
      { dimension: 'speed', score: 5, notes: 'Full CRUD API in under 10 minutes. Incredible.' },
      { dimension: 'correctness', score: 4, notes: 'Worked on first try for 4/5 endpoints. One needed a small fix.' },
      { dimension: 'autonomy', score: 4, notes: 'Minimal guidance needed once CLAUDE.md was set up.' },
      { dimension: 'architecture', score: 3, notes: 'Good but not great. Some coupling between layers.' },
      { dimension: 'learning_value', score: 5, notes: 'Learned a lot about how to structure AI instructions for consistent output.' },
    ];
    for (const ev of evals) {
      db.insert(schema.evaluations).values({
        id: randomUUID(),
        experimentId: expId,
        dimension: ev.dimension,
        score: ev.score,
        notes: ev.notes,
        createdAt: now - 86400 * 2,
      }).run();
    }

    const logs = [
      { content: 'Started the experiment. Created CLAUDE.md with project conventions including file structure, naming patterns, error handling approach, and API response format.', type: 'observation', offset: 7 },
      { content: 'The generated code actually follows the project patterns from CLAUDE.md! Error handling matches our conventions perfectly. This is a game-changer for consistency.', type: 'insight', offset: 5 },
      { content: 'Realized that the CLAUDE.md approach essentially creates a "project memory" that persists across sessions. This could replace a lot of manual code review for AI-generated code.', type: 'breakthrough', offset: 3 },
    ];
    for (const log of logs) {
      db.insert(schema.logEntries).values({
        id: randomUUID(),
        experimentId: expId,
        content: log.content,
        type: log.type,
        createdAt: now - 86400 * log.offset,
      }).run();
    }
    console.log('Seeded example experiment.');
  }

  // Queue items: only when the queue is empty (avoid duplicating on re-run)
  const queueEmpty = db.select().from(schema.experimentQueue).all().length === 0;
  if (queueEmpty) {
    const queueItems = [
      {
        title: 'Build a task API in ASP.NET Core + EF Core with integration tests',
        rationale: 'Anchor the .NET track: DI lifetimes, EF Core queries, ProblemDetails errors, and WebApplicationFactory tests in one small project. Use an AI tool and score how well it handles the layering.',
        skill: 'ASP.NET Core APIs',
        priority: 1,
      },
      {
        title: 'Try Claude Code with MCP database server',
        rationale: 'MCP servers could allow Claude to directly query and modify databases. Test if this reduces context-switching overhead.',
        skill: 'MCP Servers',
        priority: 2,
      },
      {
        title: 'Refactor a lifted-everything React app: URL state + TanStack Query + local state',
        rationale: 'Practice classifying state (server/URL/local) and measuring re-renders before and after. Core mid-level React skill.',
        skill: 'State & Data Fetching',
        priority: 3,
      },
      {
        title: 'Design a URL shortener end-to-end, then build the core',
        rationale: 'Full system-design rep: requirements, estimates, data model, API, caching, failure modes — then implement shorten/redirect/click-count to test the design against reality.',
        skill: 'API Design',
        priority: 4,
      },
      {
        title: 'Add Redis cache-aside with stampede protection to a slow endpoint',
        rationale: 'Hands-on caching: TTL + jitter, invalidation on write, single-flight locking. Measure hit rate and p95 before/after.',
        skill: 'Caching & CDNs',
        priority: 5,
      },
      {
        title: 'Compare Cursor vs Claude Code for React component generation',
        rationale: 'Need to understand which tool produces better React components for our specific design system.',
        skill: 'Code Generation',
        priority: 6,
      },
      {
        title: 'One feature, three architectures: layered vs hexagonal vs vertical slice',
        rationale: 'Implement the same small feature three ways and compare ceremony vs clarity. Builds real opinions instead of borrowed ones.',
        skill: 'Architecture Styles',
        priority: 7,
      },
    ];

    for (const item of queueItems) {
      db.insert(schema.experimentQueue).values({
        id: randomUUID(),
        title: item.title,
        rationale: item.rationale,
        skillNodeId: skillIdByName.get(item.skill) || null,
        priority: item.priority,
        createdAt: now,
      }).run();
    }
    console.log(`Seeded ${queueItems.length} queue items.`);
  }

  console.log('Database seed complete.');
}

// Run directly
seed().catch(console.error);
