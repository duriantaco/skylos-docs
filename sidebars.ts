const sidebars = {
  tutorialSidebar: [
    { 
      type: 'doc', 
      id: 'getting-started', 
      label: 'Getting Started', 
      className: 'sb-rocket' 
    },
    { 
      type: 'doc', 
      id: 'quick-start', 
      label: 'Quick Start', 
      className: 'sb-quickstart' 
    },
    {
      type: 'doc',
      id: 'workflow',
      label: 'Tutorial: setup to PR',
      className: 'sb-cicd'
    },
    { 
      type: 'doc', 
      id: 'installation', 
      label: 'Installation', 
      className: 'sb-download' 
    },
    { 
      type: 'doc', 
      id: 'vscode', 
      label: 'VSC Extension', 
      className: 'sb-box' 
    },
    {
      type: 'doc',
      id: 'mcp-server',
      label: 'MCP Server',
      className: 'sb-activity'
    },
    {
      type: 'category',
      label: 'Cloud',
      className: 'sb-cloud',
      collapsible: false,
      items: [
        { type: 'doc', id: 'cloud', label: 'Cloud Platform' },
        { type: 'doc', id: 'scanner-comparison', label: 'Scanner Comparison' },
        { type: 'doc', id: 'enterprise-trust', label: 'Enterprise Trust' },
        { type: 'doc', id: 'cloud-workflow', label: 'CLI to Dashboard' },
        { type: 'doc', id: 'authentication', label: 'Authentication' },
        { type: 'doc', id: 'project-policy', label: 'Project Policy' },
        { type: 'doc', id: 'custom-rules', label: 'Custom Rules' },
        { type: 'doc', id: 'billing', label: 'Billing & Credits' },
        { type: 'doc', id: 'compliance-reports', label: 'Compliance Reports' },
      ],
    },
    {
      type: 'category',
      label: 'Scanning',
      className: 'sb-gauge',
      collapsible: false,
      items: [
        { type: 'doc', id: 'dead-code-detection', label: 'Dead Code' },
        { type: 'doc', id: 'smart-tracing', label: 'Smart Tracing' },
        { type: 'doc', id: 'security-analysis', label: 'Security' },
        { type: 'doc', id: 'supply-chain', label: 'Supply Chain' },
        { type: 'doc', id: 'release-reliability', label: 'Release Reliability' },
        { type: 'doc', id: 'agent-verification', label: 'Agent Verification' },
        { type: 'doc', id: 'agent-behavior-testing', label: 'Agent Behavior Testing' },
        { type: 'doc', id: 'ai-defense', label: 'AI Defense' },
        { type: 'doc', id: 'ai-defects', label: 'AI Defects' },
        { type: 'doc', id: 'ai-contracts', label: 'AI Contracts' },
        { type: 'doc', id: 'change-map', label: 'Change Map' },
        { type: 'doc', id: 'graph', label: 'Codebase Graph' },
        { type: 'doc', id: 'code-quality', label: 'Code Quality' },
        { type: 'doc', id: 'type-checking', label: 'Type Checking' },
        { type: 'doc', id: 'technical-debt', label: 'Technical Debt' },
      ],
    },

    {
      type: 'category',
      label: 'Concepts',
      className: 'sb-book',
      collapsible: false,
      items: [
        'concepts/static-analysis',
        'concepts/dead-code',
        'concepts/pattern-detection',
        'concepts/vibe-coding',
      ],
    },

    {
      type: 'category',
      label: 'Guides',
      className: 'sb-book-open',
      collapsible: false,
      items: [
        { type: 'doc', id: 'cleanup', label: 'Skylos cleanup' },
        { type: 'doc', id: 'profiling', label: 'Analysis Profiling' },
        'guides/understanding-output',
        'guides/postgresql',
        'guides/how-it-works',
        'guides/release-validation',
        'guides/penalty-system',
        'guides/legacy-codebase',
      ],
    },

    {
      type: 'category',
      label: 'CI/CD',
      className: 'sb-dog',
      collapsible: false,
      items: [
        { type: 'doc', id: 'quality-gate', label: 'Quality Gate' },
        { type: 'doc', id: 'ci-cd', label: 'CI/CD Integration' },
        { type: 'doc', id: 'github-actions-security', label: 'GitHub Actions Security' },
      ],
    },

    { 
      type: 'doc', 
      id: 'ai-features', 
      label: 'AI Features', 
      className: 'sb-sparkles' 
    },

    {
      type: 'category',
      label: 'Languages',
      className: 'sb-folder',
      collapsible: false,
      items: [
        { type: 'doc', id: 'language-support', label: 'Overview' },
        { type: 'doc', id: 'python-support', label: 'Python' },
        { type: 'doc', id: 'typescript-support', label: 'TypeScript / JavaScript' },
        { type: 'doc', id: 'java-support', label: 'Java' },
        { type: 'doc', id: 'go-support', label: 'Go' },
        { type: 'doc', id: 'kotlin-support', label: 'Kotlin' },
        { type: 'doc', id: 'php-support', label: 'PHP' },
        { type: 'doc', id: 'rust-support', label: 'Rust' },
        { type: 'doc', id: 'dart-support', label: 'Dart' },
        { type: 'doc', id: 'csharp-support', label: 'C#' },
        { type: 'doc', id: 'shell-support', label: 'Shell' },
      ],
    },

    {
      type: 'category',
      label: 'Reference',
      className: 'sb-shield',
      collapsible: false,
      items: [
        { type: 'doc', id: 'rules-reference', label: 'Rules Reference'},
        { type: 'doc', id: 'cli-reference', label: 'CLI Reference' },
        { type: 'doc', id: 'configuration', label: 'Configuration' },
        { type: 'doc', id: 'faq', label: 'FAQ' },
      ],
    },

    {
      type: 'doc',
      id: 'case-studies',
      label: 'Case Studies',
      className: 'sb-chart',
    },
    {
      type: 'doc',
      id: 'competitors',
      label: 'Competitors',
      className: 'sb-shield',
    },
  ],
};

export default sidebars;
