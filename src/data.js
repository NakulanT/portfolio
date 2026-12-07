// All site content lives here. Add or edit links and projects in one place.

export const profile = {
  name: 'Nakulan T',
  role: 'AI Engineer',
  location: 'Chennai, India',
  email: 'nakulan.thirukumar@gmail.com',
  company: 'Grootan Technologies',
};

export const cert = {
  name: 'AWS Certified Machine Learning Engineer – Associate',
  issued: 'Sep 2026',
  expires: 'Sep 2029',
  validation: '652e531520584a58985a9edf1868ebf6',
  href: 'https://skillsprofile.skillbuilder.aws/user/nakulan-t/certification-badges',
};

// Add more profiles here (Medium, Kaggle, Hugging Face, X ...) and they show up automatically.
export const links = [
  { label: 'GitHub', handle: '@NakulanT', href: 'https://github.com/NakulanT', icon: 'github' },
  { label: 'LinkedIn', handle: 'in/nakulant', href: 'https://www.linkedin.com/in/nakulant/', icon: 'linkedin' },
  { label: 'LeetCode', handle: 'u/nakulant', href: 'https://leetcode.com/u/nakulant/', icon: 'leetcode' },
  { label: 'Email', handle: 'nakulan.thirukumar@gmail.com', href: 'mailto:nakulan.thirukumar@gmail.com', icon: 'mail' },
];

export const marquee = [
  'AWS Bedrock AgentCore', 'Strands Agents', 'LangChain', 'RAG', 'Guardrails', 'SageMaker',
  'PyTorch', 'YOLO', 'DeepStream', 'TensorRT', 'ONNX', 'OpenCV', 'OpenTelemetry', 'Grafana',
  'CloudWatch', 'FastAPI', 'React', 'TypeScript',
];

// Ranked by how much of the problem-solving was the owner's, how hard the problem was and AI / ML fit:
// pricing (owner ran the research end to end) first, then vision, observability, coaching, RAG, CI, tracking,
// then internship ML, then non-AI work. `part` (optional) says what the owner personally did. `link` is optional.
export const work = [
  {
    id: 'pricing',
    icons: ['ml', 'cloud'],
    title: 'Quote price prediction for engineered parts',
    problem: 'Engineers had to price new and modified parts early in a quote, before every input was known, and needed a number they could trust.',
    solution:
      'Framed it as a staged prediction that tightens as the quote fills in. Ran more than 40 model versions against the existing pricing rule, checked each across random splits, rejected the ones that did not hold up and caught inputs that leaked the answer. CatBoost cost and tooling models on SageMaker now put 97.8% of held-out prices within ±5% once all inputs are in, with a ranking model that suggests similar past parts. The method is written up in a 38-page white paper.',
    part: 'Data analysis, the model experiments, the training-pipeline review and the white paper.',
    tags: ['CatBoost', 'Learning to rank', 'SageMaker'],
  },
  {
    id: 'vision',
    icons: ['eye'],
    title: 'Real-time computer vision platform',
    problem: 'Face, plate and OCR analytics had to run on many video streams without dropping frames.',
    solution:
      'A configurable plugin pipeline for detection, tracking, face recognition, license plates and OCR that holds ~30 FPS with chained plugins across multiple streams.',
    part: 'Pipeline work, data annotation, custom model training and pretrained-model integration.',
    tags: ['DeepStream', 'TensorRT', 'ONNX', 'OpenCV'],
  },
  {
    id: 'observability',
    icons: ['robot', 'chart', 'cloud'],
    title: 'LLM observability',
    problem: 'AI agents were a black box for cost and behaviour, and the hand-built dashboards broke silently whenever a log line changed.',
    solution:
      'Traced the breakages to log-format changes that broke the CloudWatch parse patterns, and worked around Grafana\'s limits on log-based variables. Then generalised the logging and 4 dashboards (home, user, session, turn) of token usage by human, tool and agent into a package that builds them for any AWS account from one runtime ARN.',
    part: 'Root-cause analysis, the package design, its tests and the PyPI releases.',
    tags: ['CloudWatch', 'OpenTelemetry', 'Grafana'],
    link: { label: 'Open-sourced as agentcore-dashboard-metrics', href: 'https://pypi.org/project/agentcore-dashboard-metrics/' },
  },
  {
    id: 'coaching',
    icons: ['robot', 'eye', 'cloud'],
    title: 'Personalised AI coaching with pose feedback',
    problem: 'Onboarding had to feel personal, and learners needed feedback on their poses.',
    solution:
      'Scoped onboarding, recommendations and pose validation from the scope document, handover notes and the existing video and database code, not assumptions. Then built a personalised plan and a recommendation plan for every new user, and turned pose validation over video landmark data into actionable feedback.',
    part: 'Scoping, the ticket breakdown, the plan design and the agent build.',
    tags: ['Strands Agents', 'Bedrock AgentCore'],
  },
  {
    id: 'rag',
    icons: ['robot', 'shield', 'cloud'],
    title: 'Medical RAG application',
    problem: 'Answers in a medical setting had to be relevant and safe.',
    solution:
      'Tuned chunking and retrieval with LangChain on AgentCore so answers stay relevant, and designed sync and async guardrails that block unsafe and out-of-scope responses.',
    part: 'Retrieval tuning and the guardrail design.',
    tags: ['LangChain', 'AgentCore', 'Guardrails'],
  },
  {
    id: 'ci',
    icons: ['shield', 'robot', 'terminal'],
    title: 'CI pipeline with AI code review',
    problem: 'The same CI checks were copied between repositories and drifted, with a separate copy for GitLab and for GitHub.',
    solution:
      'Wrote nine requirements, compared five ways to share CI across GitLab and GitHub and found none met them all, then shipped the best trade-off: one npm package with lint, tests, secret, SAST and dependency scans, plus an AI code review that leaves one comment on each merge request. Both platforms run the same commands, and tool versions are pinned in one file.',
    part: 'Requirements, the option research, the package and its releases.',
    tags: ['Claude Code', 'GitLab CI', 'GitHub Actions', 'npm'],
    link: { label: 'Open-sourced as @ci-guardian/ai-pipeline', href: 'https://www.npmjs.com/package/@ci-guardian/ai-pipeline' },
  },
  {
    id: 'tracking',
    icons: ['robot', 'chat', 'chart'],
    title: 'Project-tracking assistant',
    problem: 'Managers checked Jira, YouTrack and Zoho People separately to see hours and status.',
    solution:
      'An agent with tool calling over Jira, YouTrack and Zoho People, so managers simply ask in plain language and get live answers, plus automated billing reports.',
    part: 'The agent and its tool integrations.',
    tags: ['Strands Agents', 'Tool calling'],
  },
  {
    id: 'lbw',
    icons: ['eye', 'mobile'],
    title: 'LBW decision system',
    problem: 'LBW calls are subjective and hard to verify without expensive multi-camera setups.',
    solution:
      'Tracks the ball with YOLOv8 from a single 2D camera, finds the pitch and impact points, extends the path to the stumps and overlays pitching, impact and wickets on the video. 98% accuracy.',
    tags: ['YOLOv8', 'OpenCV', 'FastAPI'],
  },
  {
    id: 'cattle',
    icons: ['eye', 'chart', 'web'],
    title: 'Cattle behaviour monitoring',
    problem: 'Manual observation and electronic tags are slow, costly and error-prone for tracking herd health.',
    solution:
      'Two YOLOv8 models recognise standing, lying and eating and identify each animal from coloured stickers, feeding a React dashboard with trends and alerts. 93.59% identification accuracy, +3.5% over prior models.',
    tags: ['YOLOv8', 'PyTorch', 'Flask', 'React'],
  },
  {
    id: 'keycloak',
    icons: ['lock', 'web'],
    title: 'Identity and access with Keycloak',
    problem: 'Sign-in had to match the customer\'s brand, and existing users had to move over safely.',
    solution:
      'Branded Keycloak login, OTP, SMS, email and account themes with Keycloakify, a Spring Boot bulk user migrator (CSV upload, thread pool) and unit tests for an IAM extension.',
    tags: ['Keycloak', 'Keycloakify', 'Spring Boot'],
  },
  {
    id: 'flutter',
    icons: ['mobile'],
    title: 'Employee engagement app',
    problem: 'Employees needed one place for recognition, points, rewards and company news.',
    solution:
      'Helped plan the first release and designed the HR admin experience, then built the Flutter app foundation: dev and prod flavors, BLoC state management, secure sign-in, Sentry monitoring and GitLab CI with automated tests.',
    tags: ['Flutter', 'BLoC', 'Sentry', 'GitLab CI'],
  },
];

// Published tools, in this order. `where` is the small mono tag for where each one is published.
export const openSource = [
  {
    name: 'brain',
    icons: ['robot', 'terminal'],
    where: 'GitHub · MIT',
    text: 'A Claude Code plugin that auto-logs every session, with time spent, into an Obsidian vault and serves those notes back to later sessions through search and read-only MCP tools, so work isn\'t re-investigated.',
    href: 'https://github.com/NakulanT/brain',
    hrefLabel: 'Repository',
    post: 'https://nakulant.github.io/blog/brain-second-brain-for-claude-code/',
  },
  {
    name: 'agentcore-dashboard-metrics',
    icons: ['robot', 'chart', 'cloud'],
    where: 'PyPI',
    text: 'A Python package that logs per-turn and per-tool-call metrics from LangGraph, Strands and CrewAI agents on AWS Bedrock AgentCore, and generates 4 matching Grafana dashboards from a runtime ARN.',
    href: 'https://pypi.org/project/agentcore-dashboard-metrics/',
    hrefLabel: 'Package',
    post: 'https://nakulant.github.io/blog/agentcore-dashboard-metrics/',
  },
  {
    name: 'CI guardian',
    icons: ['shield', 'robot', 'terminal'],
    pkg: '@ci-guardian/ai-pipeline',
    where: 'npm',
    text: 'One npm package with lint, tests, secret/SAST/dependency scans and an optional AI code review, run the same way from GitLab CI and GitHub Actions.',
    href: 'https://www.npmjs.com/package/@ci-guardian/ai-pipeline',
    hrefLabel: 'Package',
    post: 'https://nakulant.github.io/blog/ci-guardian/',
  },
];

// The Writing section reads the live feed; `posts` is shown first and kept if the feed can't be loaded.
export const blog = {
  home: 'https://nakulant.github.io/blog/',
  feed: 'https://nakulant.github.io/rss.xml',
};

export const posts = [
  {
    title: 'Lineage: an evolving 2D world with a from-scratch PPO brain per species',
    description: 'Three species eat, hunt and breed in a Kotlin world, each run by one shared PPO brain written from scratch that keeps learning while the world runs.',
    date: '2026-12-02',
    href: 'https://nakulant.github.io/blog/lineage/',
  },
  {
    title: 'Per-turn metrics and Grafana dashboards for Bedrock AgentCore agents',
    description: 'A small Python package that logs turn and tool-call metrics from AgentCore agents and builds matching Grafana dashboards from a runtime ARN.',
    href: 'https://nakulant.github.io/blog/agentcore-dashboard-metrics/',
    date: '2026-12-02',
  },
  {
    title: 'brain: a second brain for Claude Code',
    description: 'How brain, my open-source Claude Code plugin, logs every session into an Obsidian vault and hands that knowledge back to later sessions.',
    href: 'https://nakulant.github.io/blog/brain-second-brain-for-claude-code/',
    date: '2026-12-02',
  },
  {
    title: 'CI guardian: one npm package for CI checks on GitLab and GitHub',
    description: 'How I moved lint, tests, security scans and an AI code review into one npm package that GitLab CI and GitHub Actions both run.',
    href: 'https://nakulant.github.io/blog/ci-guardian/',
    date: '2026-12-02',
  },
];

export const principles = [
  {
    n: '01',
    title: 'Start with the problem',
    text: 'Before any model or framework, I pin down who is stuck, what it costs them and how we will know it worked.',
  },
  {
    n: '02',
    title: 'Prove it on data',
    text: 'Every idea gets a baseline, a held-out test and a leakage check, and the ones that don\'t hold up are written down with the reason.',
  },
  {
    n: '03',
    title: 'Make it observable and maintainable',
    text: 'Traces, metrics, guardrails and clean hand-offs, so the team can run, debug and improve it long after launch.',
  },
];

export const stack = [
  { group: 'GenAI & agents', items: ['AWS Bedrock AgentCore', 'Strands Agents', 'LangChain', 'RAG', 'Tool calling', 'Guardrails', 'Prompt engineering'] },
  { group: 'ML & vision', items: ['PyTorch', 'TensorFlow', 'YOLO', 'OpenCV', 'DeepStream', 'TensorRT', 'ONNX'] },
  { group: 'AWS & MLOps', items: ['SageMaker', 'Bedrock', 'Glue', 'ECS/ECR', 'CloudWatch', 'IAM', 'KMS'] },
  { group: 'Observability', items: ['Grafana', 'OpenTelemetry', 'CloudWatch'] },
  { group: 'Build', items: ['Python', 'TypeScript', 'SQL', 'FastAPI', 'Flask', 'React', 'Docker', 'Git'] },
];

export const timeline = [
  {
    when: 'Jul 2025 – Present',
    title: 'AI Engineer',
    org: 'Grootan Technologies',
    text: 'Pricing models, agentic GenAI on AWS Bedrock AgentCore, LLM observability and real-time computer vision, from scoping the problem to production.',
  },
  {
    when: 'Sep 2026',
    title: 'AWS Certified Machine Learning Engineer – Associate',
    org: 'Amazon Web Services',
    text: 'Valid until Sep 2029. Verify at aws.amazon.com/verification with validation number 652e531520584a58985a9edf1868ebf6.',
  },
  {
    when: 'Apr 2025 – Jul 2025',
    title: 'AI Engineer Intern',
    org: 'Grootan Technologies',
    text: 'Joined Grootan as an intern before the full-time AI Engineer role.',
  },
  {
    when: 'Jan 2024 – Apr 2025',
    title: 'Machine Learning Intern',
    org: 'iGrads Labs',
    text: 'Built a cattle behaviour monitoring system and a cricket LBW decision app with YOLO, PyTorch and OpenCV.',
  },
  {
    when: '2021 – 2025',
    title: 'B.Tech, Artificial Intelligence & Data Science',
    org: 'Nandha Engineering College',
    text: 'CGPA 7.9',
  },
];

// Ranked: uncommon AI / ML work first. Small early builds (Tic Tac Toe, house prices, e-commerce, chat apps) were removed on 2026-12-07.
export const projects = [
  { name: 'Lineage', icons: ['ml', 'robot', 'mobile'], stack: 'Kotlin · Reinforcement learning (PPO from scratch)', note: 'Evolving 2D ecosystem; creatures learn while the world runs, on desktop and Android', href: 'https://github.com/NakulanT/lineage', post: 'https://nakulant.github.io/blog/lineage/' },
  { name: 'LBW Decision System', icons: ['eye', 'mobile'], stack: 'YOLOv8 · OpenCV · FastAPI · React Native', note: '98% accuracy from one 2D camera', href: 'https://github.com/NakulanT/2D-DRS' },
  { name: 'Cattle Behaviour Analysis', icons: ['eye', 'chart', 'web'], stack: 'YOLOv8 · PyTorch · Flask · React', note: '93.59% identification accuracy', href: 'https://github.com/NakulanT/Cattle-behaviour-analysis' },
];
