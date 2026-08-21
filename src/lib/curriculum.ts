// Curated learning tracks for mid-level full-stack development.
// Static, versioned content — edit this file to grow the curriculum.

export interface LearnResource {
  title: string;
  url: string;
}

export interface LearnExercise {
  title: string;
  description: string;
}

export interface LearnModule {
  id: string;
  title: string;
  summary: string;
  concepts: string[];
  pitfalls: string[];
  exercise: LearnExercise;
  resources: LearnResource[];
  /** Name of a skill node this module maps to (used when queueing exercises). */
  skill?: string;
}

export interface LearnTrack {
  id: string;
  title: string;
  tagline: string;
  category: string;
  level: string;
  accent: string;
  modules: LearnModule[];
}

export const TRACKS: LearnTrack[] = [
  {
    id: "dotnet-fullstack",
    title: ".NET Full-Stack",
    tagline:
      "ASP.NET Core, EF Core, auth, background work, testing, and shipping — the parts that matter in real backends.",
    category: "dotnet",
    level: "Mid-level",
    accent: "bg-purple-600/20 text-purple-300 border-purple-600/50",
    modules: [
      {
        id: "dotnet-1",
        title: "ASP.NET Core Web APIs Done Right",
        skill: "ASP.NET Core APIs",
        summary:
          "Go beyond File > New Project: understand the middleware pipeline, dependency injection lifetimes, and how a request actually flows through ASP.NET Core. This is the foundation every other backend topic builds on.",
        concepts: [
          "Middleware pipeline order and writing custom middleware",
          "DI lifetimes: Singleton vs Scoped vs Transient (and captive dependencies)",
          "Minimal APIs vs controllers — when each fits",
          "Options pattern (IOptions, IOptionsSnapshot) for typed configuration",
          "Model binding and endpoint filters",
          "Environment-based configuration layering (appsettings, env vars, user secrets)",
        ],
        pitfalls: [
          "Injecting a Scoped service into a Singleton (captive dependency) — works until it corrupts state",
          "Registering HttpClient manually instead of using IHttpClientFactory (socket exhaustion)",
          "Putting business logic in controllers instead of services",
          "Middleware registered in the wrong order (e.g. auth after endpoints)",
        ],
        exercise: {
          title: "Build a task-management API with layered services",
          description:
            "Create an ASP.NET Core Web API with 5+ endpoints, a service layer registered via DI, typed options for config, one custom middleware (request timing or correlation ID), and both a Scoped and Singleton service — explain why each lifetime is correct.",
        },
        resources: [
          { title: "ASP.NET Core fundamentals", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/" },
          { title: "Dependency injection in ASP.NET Core", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection" },
          { title: "Middleware", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/" },
        ],
      },
      {
        id: "dotnet-2",
        title: "Entity Framework Core in Production",
        skill: "Entity Framework Core",
        summary:
          "EF Core is easy to start with and easy to misuse. Learn change tracking, query translation, and migrations well enough to predict the SQL your LINQ generates — and to fix it when it is bad.",
        concepts: [
          "DbContext lifetime and why it must be Scoped",
          "Change tracking vs AsNoTracking for read paths",
          "Loading strategies: Include, projection with Select, explicit loading",
          "Detecting and fixing N+1 queries",
          "Migrations workflow: generating, reviewing SQL, applying in CI/CD",
          "Transactions, SaveChanges batching, and concurrency tokens (rowversion)",
        ],
        pitfalls: [
          "Lazy loading surprising you with N+1 queries in a loop",
          "Filtering in memory (IEnumerable) instead of in SQL (IQueryable)",
          "Long-lived DbContext accumulating tracked entities and eating memory",
          "Editing generated migrations without checking the Down path",
        ],
        exercise: {
          title: "Profile and optimize a deliberately slow EF Core app",
          description:
            "Seed a database with 100k+ rows across 3 related tables. Write naive queries with lazy loading, log the SQL, then optimize with projections, AsNoTracking, and pagination. Measure before/after and write down the query count reduction.",
        },
        resources: [
          { title: "EF Core documentation", url: "https://learn.microsoft.com/en-us/ef/core/" },
          { title: "Efficient querying", url: "https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying" },
          { title: "Migrations overview", url: "https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/" },
        ],
      },
      {
        id: "dotnet-3",
        title: "Async, Cancellation & C# Performance",
        skill: "C# Async & Performance",
        summary:
          "Mid-level .NET code reviews live here: what async/await actually does, how sync-over-async deadlocks happen, and how to make hot paths allocation-aware without premature optimization.",
        concepts: [
          "How async/await works: state machines, the thread pool, and what await frees up",
          "CancellationToken: propagating it through every layer down to EF/HTTP calls",
          "Task.WhenAll for parallel I/O and its exception semantics",
          "ValueTask, IAsyncEnumerable, and streaming results",
          "Common allocation traps: closures, boxing, LINQ in hot loops",
          "When Span<T>/Memory<T> matter (and when they do not)",
        ],
        pitfalls: [
          ".Result / .Wait() causing deadlocks or thread-pool starvation",
          "async void anywhere except event handlers",
          "Ignoring CancellationToken parameters so requests can never be aborted",
          "Sequential awaits for independent calls that could run with Task.WhenAll",
        ],
        exercise: {
          title: "Build an aggregation endpoint with real concurrency",
          description:
            "Create an endpoint that calls 3 slow downstream sources (simulate with Task.Delay). Version 1: sequential awaits. Version 2: Task.WhenAll with full CancellationToken propagation and a timeout. Compare latency and prove cancellation works by aborting the request.",
        },
        resources: [
          { title: "Async programming in C#", url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/" },
          { title: "David Fowler's async guidance", url: "https://github.com/davidfowl/AspNetCoreDiagnosticScenarios/blob/master/AsyncGuidance.md" },
        ],
      },
      {
        id: "dotnet-4",
        title: "Authentication & Authorization",
        skill: ".NET Auth & Security",
        summary:
          "Auth is where copy-paste knowledge breaks down. Understand cookies vs JWT bearer tokens, ASP.NET Core Identity, and policy-based authorization well enough to design (not just configure) an auth flow.",
        concepts: [
          "Cookie auth vs JWT bearer: tradeoffs, storage, CSRF vs XSS exposure",
          "JWT anatomy: claims, signing, validation parameters, expiry",
          "Refresh token rotation and revocation strategies",
          "Policy-based authorization vs roles; custom authorization handlers",
          "ASP.NET Core Identity vs external IdP (Entra, Auth0, Keycloak)",
          "Securing SPAs: BFF pattern vs tokens-in-browser",
        ],
        pitfalls: [
          "Storing JWTs in localStorage without weighing the XSS tradeoff",
          "No token expiry/rotation strategy — logout that does not actually log out",
          "Checking roles in controllers with string comparisons instead of policies",
          "Rolling custom password hashing instead of using Identity's",
        ],
        exercise: {
          title: "JWT auth with refresh tokens, end to end",
          description:
            "Implement register/login/refresh/logout endpoints with access + refresh tokens, refresh rotation, and one policy-based authorization rule (e.g. resource owner only). Then write down what an attacker could do if they stole (a) the access token, (b) the refresh token.",
        },
        resources: [
          { title: "ASP.NET Core security overview", url: "https://learn.microsoft.com/en-us/aspnet/core/security/" },
          { title: "Policy-based authorization", url: "https://learn.microsoft.com/en-us/aspnet/core/security/authorization/policies" },
        ],
      },
      {
        id: "dotnet-5",
        title: "Validation, Errors & API Contracts",
        skill: "ASP.NET Core APIs",
        summary:
          "The difference between a demo API and a production API is what happens on the unhappy path. Standardize errors with ProblemDetails, validate at the boundary, and version your contracts deliberately.",
        concepts: [
          "ProblemDetails (RFC 9457) as the single error contract",
          "Global exception handling middleware vs try/catch everywhere",
          "FluentValidation or DataAnnotations at the API boundary",
          "DTOs vs entities: never expose EF entities directly",
          "API versioning strategies and what a breaking change actually is",
          "OpenAPI/Swagger as a contract, not just documentation",
        ],
        pitfalls: [
          "Leaking stack traces or EF exceptions to clients",
          "Different endpoints returning differently-shaped errors",
          "Validating deep in the domain and translating errors badly at the top",
          "Returning 200 with an error body instead of proper status codes",
        ],
        exercise: {
          title: "Retrofit consistent error handling onto an API",
          description:
            "Take an existing API (or the one from module 1) and add: global exception middleware returning ProblemDetails, request validation with field-level errors, and correct status codes (400/401/403/404/409/422/500). Verify with tests that every failure path returns the same error shape.",
        },
        resources: [
          { title: "Handle errors in ASP.NET Core APIs", url: "https://learn.microsoft.com/en-us/aspnet/core/web-api/handle-errors" },
          { title: "RFC 9457: Problem Details", url: "https://www.rfc-editor.org/rfc/rfc9457" },
        ],
      },
      {
        id: "dotnet-6",
        title: "Background Work & Messaging",
        skill: "Queues & Async Processing",
        summary:
          "Real systems do work outside the request: emails, exports, scheduled jobs, event handling. Learn the .NET primitives (BackgroundService, Channels) and when to reach for a real queue or job framework.",
        concepts: [
          "IHostedService / BackgroundService lifecycle and graceful shutdown",
          "System.Threading.Channels for in-process producer/consumer",
          "When in-process is not enough: durable queues (RabbitMQ, Azure Service Bus, SQS)",
          "Job frameworks: Hangfire, Quartz.NET — retries, scheduling, dashboards",
          "The outbox pattern: atomically saving state + publishing events",
          "Idempotent consumers, because at-least-once delivery is the norm",
        ],
        pitfalls: [
          "Fire-and-forget Task.Run losing work (and exceptions) on deploy/restart",
          "Using scoped services in a singleton BackgroundService without creating scopes",
          "No retry/poison-message handling — one bad message stalls the queue",
          "Assuming exactly-once delivery from any queue",
        ],
        exercise: {
          title: "Order-placed email via outbox + background worker",
          description:
            "In one transaction, save an Order row and an OutboxMessage row. A BackgroundService polls the outbox, sends the email (log it), marks it processed, and retries with backoff. Kill the app mid-processing and prove nothing is lost or double-sent.",
        },
        resources: [
          { title: "Background tasks with hosted services", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services" },
          { title: "Transactional outbox pattern", url: "https://microservices.io/patterns/data/transactional-outbox.html" },
        ],
      },
      {
        id: "dotnet-7",
        title: "Testing .NET Applications",
        skill: ".NET Testing & Delivery",
        summary:
          "Mid-level testing means knowing what to test at which layer: fast unit tests for logic, WebApplicationFactory integration tests for the HTTP + DB path, and mocking only at real boundaries.",
        concepts: [
          "xUnit patterns: fixtures, theories, parallelism",
          "WebApplicationFactory for in-memory integration tests of the full pipeline",
          "Testcontainers for real databases in tests instead of in-memory fakes",
          "Mocking boundaries (clock, HTTP, queues) with NSubstitute/Moq — not your own services",
          "Test data builders vs shared fixtures",
          "What NOT to test: framework behavior, private methods, trivial mapping",
        ],
        pitfalls: [
          "Mocking EF Core DbContext instead of using a real test database",
          "Testing implementation details so every refactor breaks 40 tests",
          "One giant shared seed dataset that makes tests order-dependent",
          "100% coverage goals producing assertion-free tests",
        ],
        exercise: {
          title: "Test pyramid for one feature slice",
          description:
            "Pick one feature (e.g. place order): write unit tests for the domain rules, plus integration tests through WebApplicationFactory hitting a real (Testcontainers/SQLite) database, covering happy path + validation failure + auth failure. Time the suite — integration tests should still run in seconds.",
        },
        resources: [
          { title: "Integration tests in ASP.NET Core", url: "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests" },
          { title: "Testcontainers for .NET", url: "https://dotnet.testcontainers.org/" },
        ],
      },
      {
        id: "dotnet-8",
        title: "Shipping: Docker, Health & Observability",
        skill: ".NET Testing & Delivery",
        summary:
          "Code that is not observable in production is not done. Containerize the app, expose health checks, and emit structured logs, metrics, and traces so you can answer why it is slow without guessing.",
        concepts: [
          "Multi-stage Dockerfiles for .NET; image size and layer caching",
          "Health checks: liveness vs readiness, and wiring dependencies into them",
          "Structured logging with Serilog: enrichment, correlation IDs, meaningful log levels",
          "OpenTelemetry: traces across HTTP + EF, metrics, exporting to a backend",
          "Configuration and secrets per environment (no secrets in appsettings.json)",
          "Graceful shutdown and rolling deploys",
        ],
        pitfalls: [
          "Logging unstructured strings you cannot query later",
          "Health check that returns 200 while the database is down",
          "One log level (Information) for everything, then drowning in noise",
          "Baking environment-specific config into the image",
        ],
        exercise: {
          title: "Containerize + instrument an API",
          description:
            "Dockerize an API with a multi-stage build, add /health/live and /health/ready (readiness checks the DB), Serilog JSON logs with a correlation ID per request, and OpenTelemetry tracing. Run it, cause a failure, and locate the failing request from logs + trace alone.",
        },
        resources: [
          { title: ".NET observability with OpenTelemetry", url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/observability-with-otel" },
          { title: "Health checks in ASP.NET Core", url: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks" },
        ],
      },
    ],
  },
  {
    id: "react-typescript",
    title: "React & TypeScript",
    tagline:
      "The type system, the rendering model, state, data fetching, performance, and testing — modern frontend beyond tutorials.",
    category: "frontend",
    level: "Mid-level",
    accent: "bg-sky-600/20 text-sky-300 border-sky-600/50",
    modules: [
      {
        id: "react-1",
        title: "TypeScript Beyond the Basics",
        skill: "TypeScript Type System",
        summary:
          "Mid-level TypeScript is about making illegal states unrepresentable: generics, discriminated unions, and narrowing turn the compiler into a design tool instead of a linter you fight.",
        concepts: [
          "Generics with constraints; generic functions vs generic components",
          "Discriminated unions + exhaustive switch (never checks)",
          "Type narrowing: typeof, in, custom type guards",
          "Utility types: Pick, Omit, Partial, Record, ReturnType — and building your own",
          "unknown vs any; satisfies vs as",
          "Typing API responses at the boundary (zod or manual guards)",
        ],
        pitfalls: [
          "Using any (or as casts) to silence errors instead of fixing the model",
          "Optional-everything interfaces that allow impossible state combinations",
          "Duplicating types by hand instead of deriving them (ReturnType, z.infer)",
          "Trusting fetch responses to match your interface without validation",
        ],
        exercise: {
          title: "Model a workflow with discriminated unions",
          description:
            "Model an async request state (idle/loading/success/error) and an order lifecycle (draft/submitted/paid/shipped/cancelled) as discriminated unions. Write functions that exhaustively switch over them so adding a new state produces compile errors everywhere it must be handled.",
        },
        resources: [
          { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
          { title: "Total TypeScript articles", url: "https://www.totaltypescript.com/articles" },
        ],
      },
      {
        id: "react-2",
        title: "The React Rendering Model",
        skill: "React Patterns & Hooks",
        summary:
          "Most React bugs and perf problems come from not knowing when and why components re-render. Learn the render/commit cycle, state batching, and reconciliation so behavior stops being surprising.",
        concepts: [
          "Render vs commit; renders are (and must be) pure",
          "What triggers a re-render: state, parent renders, context changes",
          "State updates are batched and asynchronous; functional updates",
          "Reconciliation and keys — why index keys break state",
          "Component identity: why defining components inside components resets state",
          "Strict Mode double-rendering and what it is catching",
        ],
        pitfalls: [
          "Reading state right after setState and expecting the new value",
          "Index-as-key on reorderable lists causing state to stick to the wrong row",
          "Mutating state objects/arrays instead of replacing them",
          "Assuming memo/useMemo everywhere helps — measuring nothing",
        ],
        exercise: {
          title: "Make re-renders visible, then explain them",
          description:
            "Build a small list app with add/remove/reorder. Instrument each component with a render counter (and React DevTools Profiler). Break it deliberately: index keys, inline component definitions, state mutation. For each break, write one sentence on why React behaved as it did.",
        },
        resources: [
          { title: "react.dev: Render and commit", url: "https://react.dev/learn/render-and-commit" },
          { title: "react.dev: Preserving and resetting state", url: "https://react.dev/learn/preserving-and-resetting-state" },
        ],
      },
      {
        id: "react-3",
        title: "Hooks in Anger: useEffect and Friends",
        skill: "React Patterns & Hooks",
        summary:
          "useEffect is the most misused API in React. Learn what belongs in an effect (synchronizing with external systems), what does not (derived state, event logic), and how to extract custom hooks.",
        concepts: [
          "Effects are for synchronization with things outside React — not for data transformation",
          "Dependency arrays honestly: why lying to them causes stale closures",
          "Cleanup functions and effect re-runs; race conditions with an ignore flag or AbortController",
          "You might not need an effect: derive during render, handle in events",
          "useRef for mutable non-render values and DOM access",
          "useReducer for related-state transitions; custom hooks as the reuse unit",
        ],
        pitfalls: [
          "Chains of effects setting state that trigger more effects (cascading renders)",
          "Fetching in effects with no cleanup — the classic out-of-order response bug",
          "Copying props into state to edit them, then wondering why they desync",
          "Objects/functions in dependency arrays recreated every render (infinite loops)",
        ],
        exercise: {
          title: "Build useDebouncedSearch from scratch",
          description:
            "Create a search box hitting a real API via a custom hook: debounced input, AbortController cancellation for stale requests, loading/error states via a discriminated union, and cleanup on unmount. Then remove the cancellation and demonstrate the race-condition bug it prevented.",
        },
        resources: [
          { title: "react.dev: You might not need an effect", url: "https://react.dev/learn/you-might-not-need-an-effect" },
          { title: "react.dev: Lifecycle of reactive effects", url: "https://react.dev/learn/lifecycle-of-reactive-effects" },
        ],
      },
      {
        id: "react-4",
        title: "State Management Without Dogma",
        skill: "State & Data Fetching",
        summary:
          "Most apps need less state management than you think — and the state they do have belongs in different homes. Learn to classify state (server, client, URL, form) and pick the smallest tool for each.",
        concepts: [
          "State taxonomy: server cache vs client UI state vs URL state vs form state",
          "Lifting state vs colocation — keep state as close to usage as possible",
          "Context: what it is good for (DI of stable values) and its re-render cost",
          "Zustand / Redux Toolkit: when a store earns its complexity",
          "URL as state: filters, tabs, pagination in search params",
          "Derived state: compute, do not store",
        ],
        pitfalls: [
          "Global store as a dumping ground for what should be local or server state",
          "One giant context re-rendering the whole tree on every change",
          "Storing derived values and letting them drift out of sync",
          "Prop drilling paranoia — 2-3 levels of props is fine",
        ],
        exercise: {
          title: "Refactor a lifted-everything app",
          description:
            "Take (or build) a small dashboard where all state lives at the top. Reclassify each piece: move filters to URL search params, server data to a fetching library, local UI state back down to components, and one genuinely-shared slice to a tiny Zustand store. Count re-renders before and after.",
        },
        resources: [
          { title: "react.dev: Managing state", url: "https://react.dev/learn/managing-state" },
          { title: "Zustand docs", url: "https://zustand.docs.pmnd.rs/" },
        ],
      },
      {
        id: "react-5",
        title: "Data Fetching & Server Cache",
        skill: "State & Data Fetching",
        summary:
          "Server data is a cache, not state — it can be stale, shared, and refetched. TanStack Query (or SWR) encodes that model: caching, invalidation, optimistic updates, and background refresh for free.",
        concepts: [
          "Stale-while-revalidate mental model; queries vs mutations",
          "Query keys as cache identity; invalidation after mutations",
          "Optimistic updates with rollback on error",
          "Pagination and infinite queries; keeping previous data for smooth UX",
          "Request deduplication, retries, and error boundaries",
          "Where Next.js server components / server actions change the picture",
        ],
        pitfalls: [
          "Re-implementing caching badly with useEffect + useState per component",
          "Query keys that do not include their filters — stale data for the wrong params",
          "Invalidating everything after every mutation (or nothing, ever)",
          "Optimistic updates without rollback paths",
        ],
        exercise: {
          title: "CRUD screen with optimistic updates",
          description:
            "Build a notes screen on TanStack Query against any API (this app's /api/experiments works): list with pagination, create/edit/delete mutations with optimistic updates and rollback, and targeted invalidation. Throttle the network in DevTools and verify the UI stays coherent.",
        },
        resources: [
          { title: "TanStack Query docs", url: "https://tanstack.com/query/latest/docs/framework/react/overview" },
          { title: "Practical React Query (TkDodo)", url: "https://tkdodo.eu/blog/practical-react-query" },
        ],
      },
      {
        id: "react-6",
        title: "Forms & Validation",
        skill: "React Patterns & Hooks",
        summary:
          "Forms are where apps meet users — and where accidental complexity explodes. react-hook-form plus zod gives you performant, type-safe forms with a single source of truth for validation.",
        concepts: [
          "Controlled vs uncontrolled inputs and why RHF prefers uncontrolled",
          "Schema-first validation with zod; inferring form types from the schema",
          "Field-level errors, touched/dirty state, and when to show which",
          "Async validation (username taken) and submit-time server errors",
          "Accessible forms: labels, aria-invalid, error association, focus management",
          "Sharing one schema between client validation and API validation",
        ],
        pitfalls: [
          "A useState per field with hand-rolled validation scattered in handlers",
          "Showing every error on first render instead of after touch/submit",
          "Client-only validation — the API must re-validate everything",
          "Divs-as-buttons and unlabeled inputs breaking keyboard/screen-reader use",
        ],
        exercise: {
          title: "Multi-step signup with one zod schema",
          description:
            "Build a 3-step signup (account, profile, review) with react-hook-form + zod: per-step validation, one async check, server-error mapping onto fields, and full keyboard accessibility. The submit payload type must be inferred from the schema — no hand-written duplicate types.",
        },
        resources: [
          { title: "React Hook Form docs", url: "https://react-hook-form.com/get-started" },
          { title: "Zod docs", url: "https://zod.dev/" },
        ],
      },
      {
        id: "react-7",
        title: "Frontend Performance",
        skill: "Frontend Performance",
        summary:
          "Performance work is measurement first: profile, find the actual bottleneck, fix it, measure again. Learn the levers — memoization, code splitting, virtualization — and when each one pays for itself.",
        concepts: [
          "Profiling with React DevTools Profiler and the browser Performance tab",
          "memo / useMemo / useCallback: what they cost and when they help",
          "Code splitting with lazy/Suspense; route-level splitting first",
          "List virtualization for long lists (TanStack Virtual)",
          "Bundle analysis: finding the 300kb dependency you did not need",
          "Core Web Vitals (LCP, INP, CLS) and what actually moves them",
        ],
        pitfalls: [
          "Wrapping everything in useCallback/useMemo as superstition, not from profiles",
          "Optimizing renders while the real problem is a 2MB bundle or waterfall requests",
          "Rendering 10,000 DOM nodes instead of virtualizing",
          "Measuring dev builds — always profile production builds",
        ],
        exercise: {
          title: "Speed up a deliberately slow page",
          description:
            "Build a page rendering 5,000 rows with an expensive formatter and a heavy chart library imported eagerly. Profile it, then fix in order of measured impact (virtualize, memo the row, lazy-load the chart, move the formatter). Record before/after numbers for each step.",
        },
        resources: [
          { title: "React DevTools Profiler", url: "https://react.dev/learn/react-developer-tools" },
          { title: "TanStack Virtual", url: "https://tanstack.com/virtual/latest" },
          { title: "web.dev: Core Web Vitals", url: "https://web.dev/articles/vitals" },
        ],
      },
      {
        id: "react-8",
        title: "Testing Frontends That Do Not Lie",
        skill: "Frontend Testing",
        summary:
          "Good frontend tests assert behavior a user can see, not implementation details. Vitest + Testing Library for components, MSW for network, and a thin layer of Playwright for the flows that pay the bills.",
        concepts: [
          "Testing Library philosophy: query by role/label, assert what users see",
          "Vitest setup; user-event over fireEvent",
          "MSW to mock the network at the boundary instead of mocking fetch/axios",
          "Testing custom hooks via components (or renderHook when isolated)",
          "Playwright for a handful of critical end-to-end flows",
          "The trophy shape: many integration-ish component tests, few E2E, few unit",
        ],
        pitfalls: [
          "Snapshot tests of whole trees that nobody reads and everybody re-approves",
          "Asserting on internal state or CSS classes instead of behavior",
          "Mocking so much that the test can never fail for a real reason",
          "Flaky E2E suites nobody trusts — fewer, more stable flows win",
        ],
        exercise: {
          title: "Test the search feature end to end",
          description:
            "For the debounced search from module 3: component tests with Testing Library + MSW covering typing, debounce, empty state, error state, and slow-response handling, then one Playwright test of the happy path against the real dev server. No fetch mocks — MSW only.",
        },
        resources: [
          { title: "Testing Library docs", url: "https://testing-library.com/docs/" },
          { title: "MSW docs", url: "https://mswjs.io/docs/" },
          { title: "Playwright docs", url: "https://playwright.dev/docs/intro" },
        ],
      },
    ],
  },
  {
    id: "system-design",
    title: "Practical System Design",
    tagline:
      "Caching, databases at scale, queues, API design, resilience — learned by designing and building, not memorizing buzzwords.",
    category: "system-design",
    level: "Mid-level",
    accent: "bg-emerald-600/20 text-emerald-300 border-emerald-600/50",
    modules: [
      {
        id: "sd-1",
        title: "Requirements & Back-of-Envelope Math",
        skill: "API Design",
        summary:
          "Every design conversation starts the same way: what are the functional and non-functional requirements, and what do the numbers say? Estimation turns hand-waving into engineering.",
        concepts: [
          "Functional vs non-functional requirements (latency, availability, durability, cost)",
          "Back-of-envelope estimation: QPS, storage growth, bandwidth",
          "Read-heavy vs write-heavy and how it shapes everything downstream",
          "Latency numbers every programmer should know (memory vs SSD vs network)",
          "Availability math: what 99.9% vs 99.99% actually allows per year",
          "Identifying the one or two hard problems in a design early",
        ],
        pitfalls: [
          "Designing for Google scale when you have 200 users",
          "Skipping estimation and picking architecture by fashion",
          "Treating all requirements as equal instead of finding the binding constraint",
          "Confusing availability of one component with availability of the system",
        ],
        exercise: {
          title: "Estimate three systems on one page each",
          description:
            "For a URL shortener, an image-sharing app, and a chat app: list functional + non-functional requirements, estimate QPS/storage/bandwidth at 1M DAU, and name the single hardest problem in each. One page per system, numbers shown, no architecture yet.",
        },
        resources: [
          { title: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
          { title: "Latency numbers every programmer should know", url: "https://gist.github.com/jboner/2841832" },
        ],
      },
      {
        id: "sd-2",
        title: "Caching in Practice",
        skill: "Caching & CDNs",
        summary:
          "Caching is the highest-leverage performance tool and the most famous source of bugs. Learn the patterns (cache-aside, write-through), the invalidation strategies, and the failure modes like stampedes.",
        concepts: [
          "Cache-aside vs read-through vs write-through vs write-behind",
          "TTL strategy and the two hard things: invalidation and naming keys",
          "Cache stampede / thundering herd and mitigations (locks, jitter, early refresh)",
          "Layers: browser cache, CDN, application cache (Redis), database buffer",
          "What to cache: hot reads, expensive computations, session-ish data",
          "Eviction policies (LRU/LFU) and sizing; hit-rate as the metric that matters",
        ],
        pitfalls: [
          "Caching without an invalidation plan — serving stale data forever",
          "Cache keys missing a dimension (user, locale, version) — data leaks between users",
          "Treating Redis as durable storage",
          "Adding a cache before measuring — sometimes the query just needs an index",
        ],
        exercise: {
          title: "Add cache-aside with stampede protection",
          description:
            "Take a slow endpoint (or simulate one with a 500ms query), add Redis (or in-memory) cache-aside with TTL + jitter, invalidate on write, and add single-flight locking so 100 concurrent cold requests trigger one recompute. Load-test before/after and report hit rate and p95.",
        },
        resources: [
          { title: "AWS caching best practices", url: "https://aws.amazon.com/caching/best-practices/" },
          { title: "Redis documentation", url: "https://redis.io/docs/latest/" },
        ],
      },
      {
        id: "sd-3",
        title: "Databases at Scale",
        skill: "Data Modeling at Scale",
        summary:
          "Most scaling stories are database stories. Indexes and query plans get you 100x before any exotic architecture; replication and partitioning are what you reach for after, each with real costs.",
        concepts: [
          "How B-tree indexes work; composite indexes and column order; covering indexes",
          "Reading query plans (EXPLAIN) and finding the scan that hurts",
          "Replication: leader-follower, replication lag, read-your-own-writes",
          "Partitioning/sharding: keys, hotspots, and what cross-shard queries cost",
          "SQL vs NoSQL as a data-model and consistency choice, not a fashion choice",
          "Connection pooling and why serverless makes it interesting",
        ],
        pitfalls: [
          "Adding indexes blindly — every index taxes writes",
          "Sharding before exhausting indexes, caching, and read replicas",
          "Ignoring replication lag then debugging ghost missing-write bugs",
          "OFFSET pagination on large tables instead of keyset pagination",
        ],
        exercise: {
          title: "Query plan safari on a million rows",
          description:
            "Load 1M+ rows into Postgres or SQLite. Write 5 realistic queries, run EXPLAIN on each, then add the right indexes (including one composite and one covering) and re-measure. Include one query where the obvious index does NOT get used, and explain why.",
        },
        resources: [
          { title: "Use the Index, Luke", url: "https://use-the-index-luke.com/" },
          { title: "Designing Data-Intensive Applications (book)", url: "https://dataintensive.net/" },
        ],
      },
      {
        id: "sd-4",
        title: "Queues, Events & Async Processing",
        skill: "Queues & Async Processing",
        summary:
          "Queues decouple producers from consumers and absorb bursts — at the price of eventual consistency and delivery semantics you must design for: at-least-once, idempotency, ordering, and dead letters.",
        concepts: [
          "When to go async: slow work, burst absorption, decoupling, fan-out",
          "Delivery semantics: at-most-once vs at-least-once; why exactly-once is a lie at the edges",
          "Idempotency keys and dedup on the consumer side",
          "Ordering guarantees (per-partition) and when you actually need them",
          "Dead-letter queues, retries with backoff, poison messages",
          "Queues (SQS/RabbitMQ) vs logs (Kafka): consumption models compared",
        ],
        pitfalls: [
          "Non-idempotent consumers meeting at-least-once delivery (double-charged cards)",
          "Unbounded retries hammering a downstream that is already dying",
          "Using a queue where a synchronous call was simpler and fine",
          "No visibility into queue depth until users notice the backlog",
        ],
        exercise: {
          title: "Build an image-processing pipeline with failure injection",
          description:
            "Producer enqueues jobs; two consumer workers process them (simulate with sleep + random 20% failure). Implement idempotent processing, retries with exponential backoff, and a dead-letter list after 3 failures. Prove correctness by running the same job twice and crashing a worker mid-job.",
        },
        resources: [
          { title: "microservices.io messaging patterns", url: "https://microservices.io/patterns/index.html" },
          { title: "AWS builders library: avoiding insurmountable queue backlogs", url: "https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/" },
        ],
      },
      {
        id: "sd-5",
        title: "API Design That Lasts",
        skill: "API Design",
        summary:
          "APIs outlive their implementations. Get resource modeling, pagination, versioning, idempotency, and rate limiting right up front, because every one of them is painful to retrofit once clients exist.",
        concepts: [
          "Resource modeling and HTTP semantics: methods, status codes, idempotent verbs",
          "Pagination: offset vs cursor/keyset, and why cursors win at scale",
          "Idempotency keys for unsafe operations (payments, orders)",
          "Versioning and evolving without breaking: additive changes, deprecation policy",
          "Rate limiting algorithms (token bucket) and communicating limits (429, headers)",
          "Webhooks: signing, retries, and consumer verification",
        ],
        pitfalls: [
          "RPC-over-POST soup: /getUser, /doThing endpoints with 200-for-everything",
          "Offset pagination that skips/duplicates rows as data changes underneath",
          "No idempotency on POST — retried requests create duplicate orders",
          "Breaking clients with renamed fields because there was no deprecation path",
        ],
        exercise: {
          title: "Design and implement a payments-ish API",
          description:
            "Spec (OpenAPI) then implement a small orders API with cursor pagination, an Idempotency-Key header on order creation (same key returns the original result), token-bucket rate limiting with proper 429 + Retry-After, and a signed webhook for order events. Test retries explicitly.",
        },
        resources: [
          { title: "Stripe API reference (study its design)", url: "https://docs.stripe.com/api" },
          { title: "Microsoft REST API guidelines", url: "https://github.com/microsoft/api-guidelines" },
        ],
      },
      {
        id: "sd-6",
        title: "Resilience: Timeouts, Retries & Load Balancing",
        skill: "Resilience & Observability",
        summary:
          "Distributed systems fail partially. Statelessness, load balancing, timeouts, bounded retries, and circuit breakers are the toolkit that turns your dependencies failing into a degraded experience instead of an outage.",
        concepts: [
          "Stateless services as the precondition for horizontal scaling",
          "Load balancing: L4 vs L7, health-check-based ejection",
          "Timeout budgets: every network call has a timeout, and they compose",
          "Retries done right: bounded, with backoff + jitter, only on idempotent ops",
          "Circuit breakers and bulkheads (Polly in .NET)",
          "Graceful degradation: fallbacks, feature shedding, backpressure",
        ],
        pitfalls: [
          "Retry storms: layered retries multiplying load on a struggling dependency",
          "No timeout (or 100s defaults) — threads pile up until everything dies",
          "Sticky sessions hiding statefulness that blocks scaling",
          "Circuit breakers with no fallback — failing fast into a blank screen",
        ],
        exercise: {
          title: "Break a two-service system, then armor it",
          description:
            "Build service A calling service B (B has a /chaos flag adding latency or errors). First, show the failure mode: A with no timeouts hangs when B is slow. Then add timeouts, bounded retries with jitter (idempotent calls only), and a circuit breaker with a fallback response. Load-test both versions and compare.",
        },
        resources: [
          { title: "Polly resilience library", url: "https://www.pollydocs.org/" },
          { title: "AWS builders library: timeouts, retries and backoff with jitter", url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" },
        ],
      },
      {
        id: "sd-7",
        title: "Observability: Logs, Metrics, Traces",
        skill: "Resilience & Observability",
        summary:
          "You cannot operate what you cannot see. Structured logs answer what happened, metrics answer how much and how fast, traces answer where the time went — and alerts should page on symptoms, not causes.",
        concepts: [
          "The three pillars and what question each answers",
          "Structured logging with correlation/trace IDs across services",
          "RED metrics (rate, errors, duration) per endpoint; percentiles over averages",
          "Distributed tracing with OpenTelemetry: spans, context propagation",
          "SLIs/SLOs and error budgets in one paragraph",
          "Alerting on user-facing symptoms; dashboards for diagnosis, not wallpaper",
        ],
        pitfalls: [
          "Averages hiding the p99 that your angriest users live at",
          "Alert fatigue from paging on every CPU blip instead of SLO burn",
          "Logs without correlation IDs — grep archaeology across services",
          "Instrumenting everything except the one external call that is actually slow",
        ],
        exercise: {
          title: "Instrument this app (or any app) end to end",
          description:
            "Add structured JSON logging with a per-request correlation ID, RED metrics per route, and OpenTelemetry tracing to a two-component app. Introduce a hidden 800ms delay in one dependency and demonstrate finding it from the trace, not from reading code.",
        },
        resources: [
          { title: "OpenTelemetry docs", url: "https://opentelemetry.io/docs/" },
          { title: "Google SRE book: monitoring", url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
        ],
      },
      {
        id: "sd-8",
        title: "Design Walkthroughs: Four Classic Systems",
        skill: "API Design",
        summary:
          "Put it together: run full design exercises for a URL shortener, a news feed, a chat system, and a job scheduler. The goal is a repeatable method — requirements, estimates, data model, API, scaling story, failure story.",
        concepts: [
          "A repeatable template: requirements → estimates → data model → API → deep-dive → failure modes",
          "URL shortener: key generation, redirects, cache-heavy reads, analytics",
          "News feed: fan-out on write vs read, celebrity problem, ranking pipeline",
          "Chat: WebSockets, presence, message ordering, delivery receipts",
          "Job scheduler: leader election, exactly-once-ish execution, cron at scale",
          "Explicit tradeoff narration — the skill interviews actually test",
        ],
        pitfalls: [
          "Jumping to boxes-and-arrows before requirements and numbers",
          "Naming technologies (Kafka! Cassandra!) instead of explaining properties you need",
          "Ignoring the failure story — what happens when each box dies",
          "Practicing by reading designs instead of producing them",
        ],
        exercise: {
          title: "Four designs, one template, then build one core",
          description:
            "Produce a 1-2 page design doc for each of the four systems using the same template. Then pick one (URL shortener is ideal) and implement its core in .NET or Node + React: shorten, redirect with cache, click counting. Compare what building revealed vs what the doc assumed.",
        },
        resources: [
          { title: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
          { title: "High Scalability case studies", url: "https://highscalability.com/" },
        ],
      },
    ],
  },
  {
    id: "architecture",
    title: "Architecture in Practice",
    tagline:
      "Layered, clean, and vertical-slice styles, DDD-lite, monolith vs microservices, events, and decision-making you can defend.",
    category: "architecture",
    level: "Mid-level",
    accent: "bg-amber-600/20 text-amber-300 border-amber-600/50",
    modules: [
      {
        id: "arch-1",
        title: "Architecture Styles: Layered, Clean, Hexagonal, Vertical Slice",
        skill: "Architecture Styles",
        summary:
          "These styles are all answers to one question: how do we keep business logic independent of frameworks and databases? Learn what each buys, what each costs, and when plain layered is honestly enough.",
        concepts: [
          "Layered architecture and its classic failure: anemic services + leaky layers",
          "Ports and adapters (hexagonal): dependencies point inward",
          "Clean architecture: entities, use cases, interface adapters — and the cost in ceremony",
          "Vertical slice architecture: organize by feature, not by layer",
          "Coupling and cohesion as the actual first principles behind all of it",
          "Matching ceremony to project size — architecture is a means, not a badge",
        ],
        pitfalls: [
          "Cargo-culting clean architecture onto a CRUD app: 14 projects, 5 mappers, no logic",
          "Repository interfaces over EF Core that just re-expose IQueryable",
          "Business rules leaking into controllers and SQL because layers were only folders",
          "Refusing all structure until the big ball of mud arrives",
        ],
        exercise: {
          title: "One feature, three architectures",
          description:
            "Implement the same feature (e.g. submit order with a discount rule) three times: classic layered, ports-and-adapters, and vertical slice. Keep each under a few files. Write a comparison: lines of ceremony, where the business rule lives, and which you would pick for a 3-person team.",
        },
        resources: [
          { title: "The Clean Architecture (Uncle Bob)", url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html" },
          { title: "Vertical Slice Architecture (Jimmy Bogard)", url: "https://www.jimmybogard.com/vertical-slice-architecture/" },
        ],
      },
      {
        id: "arch-2",
        title: "Domain Modeling & DDD-Lite",
        skill: "Domain Modeling (DDD)",
        summary:
          "You do not need full ceremonial DDD to benefit from its core: a shared language with the business, rich models that protect their invariants, and boundaries that follow the domain instead of the database.",
        concepts: [
          "Ubiquitous language: code names things the way the business does",
          "Entities vs value objects; making invalid states unconstructible",
          "Aggregates as consistency boundaries; one transaction per aggregate",
          "Domain events to record that something business-relevant happened",
          "Bounded contexts: the same word meaning different things in different contexts",
          "When DDD is overkill: CRUD is fine for actual CRUD",
        ],
        pitfalls: [
          "Anemic domain models: all data in entities, all logic in services",
          "Aggregates the size of the whole database — locking and loading everything",
          "Modeling from the database schema instead of from domain behavior",
          "Value objects everywhere as dogma (a UserId wrapper cathedral) with no invariants to protect",
        ],
        exercise: {
          title: "Refactor an anemic order system",
          description:
            "Start with an anemic Order (public setters, logic in OrderService). Refactor: Money and Address value objects, invariants enforced in the aggregate (cannot ship an unpaid order; total always consistent), and an OrderPlaced domain event. All existing tests must pass; add tests that prove invalid states are now unrepresentable.",
        },
        resources: [
          { title: "Domain-Driven Design fundamentals (Fowler)", url: "https://martinfowler.com/bliki/DomainDrivenDesign.html" },
          { title: "Implementing DDD in .NET (Microsoft)", url: "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/" },
        ],
      },
      {
        id: "arch-3",
        title: "Modular Monolith First",
        skill: "Architecture Styles",
        summary:
          "The strongest default for most teams: one deployable, hard internal boundaries. You get microservice-style modularity without distributed-systems tax — and clean seams for extracting services later if you ever truly need to.",
        concepts: [
          "Modules with public contracts and private internals; enforcing boundaries in .NET/TS",
          "Module-per-schema or table-prefix data ownership — no cross-module joins",
          "In-process communication between modules: interfaces or in-proc events, not shared entities",
          "How boundaries here map 1:1 to future service boundaries",
          "Architecture tests (NetArchTest, dependency-cruiser) that fail the build on violations",
          "When to actually split: independent scaling, team autonomy, deploy cadence conflicts",
        ],
        pitfalls: [
          "Folders labeled modules that all reference each other's internals freely",
          "A shared Entities project every module depends on — one schema to couple them all",
          "Splitting to microservices for resume reasons while the team is 4 people",
          "No enforcement: boundary rules that live only in a wiki",
        ],
        exercise: {
          title: "Draw and enforce module boundaries",
          description:
            "Take an app (yours, or design one: catalog/orders/shipping/users). Define modules with explicit public contracts, forbid cross-module data access, convert one cross-module call into an in-process event, and add an architecture test that fails the build when a module touches another's internals.",
        },
        resources: [
          { title: "MonolithFirst (Fowler)", url: "https://martinfowler.com/bliki/MonolithFirst.html" },
          { title: "Modular monolith primer (Kamil Grzybek)", url: "https://www.kamilgrzybek.com/blog/posts/modular-monolith-primer" },
        ],
      },
      {
        id: "arch-4",
        title: "Microservices Realities",
        skill: "Distributed Systems Patterns",
        summary:
          "Microservices trade local complexity for distributed complexity: network failures, data ownership, sagas, and operational overhead. Learn the real costs so that if you pay them, it is on purpose.",
        concepts: [
          "Service boundaries from bounded contexts, not from nouns in the schema",
          "Database-per-service and the end of joins and cross-service transactions",
          "Sync (HTTP/gRPC) vs async (events) communication and coupling implications",
          "Sagas: choreography vs orchestration for multi-service workflows, with compensation",
          "The fallacies of distributed computing, made concrete",
          "The operational bill: service discovery, deploy pipelines, versioned contracts, tracing",
        ],
        pitfalls: [
          "The distributed monolith: services that must deploy together and share a database",
          "Chatty synchronous call chains — one user request fanning into 12 network hops",
          "Two-phase commit dreams instead of designing compensation",
          "Entity services (UserService, OrderService) that recreate the coupling over HTTP",
        ],
        exercise: {
          title: "Design (do not build) a checkout saga",
          description:
            "For checkout across orders, payments, and inventory services: design both a choreographed and an orchestrated saga. Diagram the happy path plus payment-failure and inventory-timeout paths with compensations. Write one page on which you would run in production and why.",
        },
        resources: [
          { title: "microservices.io patterns", url: "https://microservices.io/patterns/index.html" },
          { title: "Fowler: Microservices trade-offs", url: "https://martinfowler.com/articles/microservice-trade-offs.html" },
        ],
      },
      {
        id: "arch-5",
        title: "Event-Driven Architecture & CQRS",
        skill: "Distributed Systems Patterns",
        summary:
          "Events invert dependencies: producers do not know their consumers, which is powerful and disorienting. Add CQRS where read and write shapes genuinely diverge — and know that event sourcing is a separate, bigger bet.",
        concepts: [
          "Commands (do this, can fail) vs events (this happened, immutable fact)",
          "Notification events vs event-carried state transfer",
          "Eventual consistency and designing UX for it (pending states, refresh cues)",
          "CQRS without event sourcing: separate read models, denormalized projections",
          "Event sourcing basics and why it is not a default choice",
          "Schema evolution for events: versioning facts you already published",
        ],
        pitfalls: [
          "Events as remote commands in disguise (OrderShippingRequestedEvent) — coupling kept, visibility lost",
          "Invisible workflows: nobody can answer what happens after OrderPlaced",
          "CQRS + event sourcing on a CRUD feature because a talk was exciting",
          "Read models with no rebuild story when a projection bug corrupts them",
        ],
        exercise: {
          title: "Add a denormalized read model fed by events",
          description:
            "In an order system (in-process events are fine): on OrderPlaced/OrderShipped, project into a flat order-summary read table serving the list screen with zero joins. Handle out-of-order delivery of the two events, and implement a rebuild-from-source command for the projection.",
        },
        resources: [
          { title: "Fowler: What do you mean by Event-Driven?", url: "https://martinfowler.com/articles/201701-event-driven.html" },
          { title: "CQRS (Fowler)", url: "https://martinfowler.com/bliki/CQRS.html" },
        ],
      },
      {
        id: "arch-6",
        title: "ADRs & Tradeoff Thinking",
        skill: "Architecture Decisions & Refactoring",
        summary:
          "Architecture is decisions under uncertainty, and undocumented decisions get relitigated forever. ADRs make context and tradeoffs explicit — and force you to actually have reasons.",
        concepts: [
          "ADR format: context, options considered, decision, consequences",
          "There are no solutions, only tradeoffs — naming what you gave up",
          "Reversible vs irreversible decisions; spending analysis where reversal is expensive",
          "Fitness functions: automated checks that the architecture still holds",
          "Evolutionary architecture: deferring decisions to the last responsible moment",
          "Communicating architecture: C4-style diagrams that fit the audience",
        ],
        pitfalls: [
          "Decisions living in one senior head, relitigated every quarter",
          "ADRs written after the fact as justification instead of during deliberation",
          "Comparing your chosen option against strawmen instead of steelmen",
          "Treating every past decision as permanent because it is written down",
        ],
        exercise: {
          title: "Write three real ADRs",
          description:
            "For a current or recent project, write ADRs for: (1) a decision already made implicitly (e.g. the database choice), (2) a decision you would now reverse, honestly documenting the original context, and (3) a pending decision — including at least two seriously-considered alternatives with their costs.",
        },
        resources: [
          { title: "ADR GitHub organization", url: "https://adr.github.io/" },
          { title: "C4 model", url: "https://c4model.com/" },
        ],
      },
      {
        id: "arch-7",
        title: "Refactoring Legacy Toward Better Architecture",
        skill: "Architecture Decisions & Refactoring",
        summary:
          "Most architecture work is not greenfield — it is moving a live system somewhere better without stopping it. Strangler fig, seams, and characterization tests are the craft of changing the engine mid-flight.",
        concepts: [
          "Strangler fig: route traffic incrementally to new code, retire old paths",
          "Seams: finding or creating places where behavior can be swapped safely",
          "Characterization tests: pinning current behavior (bugs included) before changing it",
          "Branch by abstraction and feature flags for long-running changes on main",
          "Anti-corruption layers between new code and legacy models",
          "Incremental data migrations: dual-write/backfill/verify/cut-over",
        ],
        pitfalls: [
          "The big rewrite: two systems, double bugs, and the old one still wins",
          "Refactoring without tests — changing behavior while claiming not to",
          "Strangling without ever finishing: three half-migrated patterns coexisting forever",
          "New code importing legacy models directly, inheriting the old coupling",
        ],
        exercise: {
          title: "Strangle one endpoint",
          description:
            "Pick a messy endpoint in any codebase you have. Write characterization tests capturing current behavior (including quirks), build the replacement behind a routing flag or abstraction, run both paths comparing outputs on real traffic patterns, then cut over and delete the old path. Document each step.",
        },
        resources: [
          { title: "Strangler Fig Application (Fowler)", url: "https://martinfowler.com/bliki/StranglerFigApplication.html" },
          { title: "Working Effectively with Legacy Code (book)", url: "https://www.oreilly.com/library/view/working-effectively-with/0131177052/" },
        ],
      },
    ],
  },
];

export function getTrack(id: string): LearnTrack | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function getAllModuleIds(): string[] {
  return TRACKS.flatMap((t) => t.modules.map((m) => m.id));
}
