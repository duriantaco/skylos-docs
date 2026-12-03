const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: '1. Start Here',
      className: 'sb-rocket',
      collapsible: false,
      items: [
        { type: 'doc', id: 'getting-started', label: 'Getting Started' },
        { type: 'doc', id: 'commands', label: 'All Commands by Group' },
        { type: 'doc', id: 'quick-start', label: 'Quick Start' },
        { type: 'doc', id: 'workflow', label: 'Tutorial: Setup to PR' },
        { type: 'doc', id: 'installation', label: 'Installation' },
        { type: 'doc', id: 'vscode', label: 'VS Code Extension' },
      ],
    },

    {
      type: 'category',
      label: '2. Code Scanning & Cleanup',
      className: 'sb-gauge',
      collapsible: false,
      items: [
        { type: 'doc', id: 'dead-code-detection', label: 'Dead Code' },
        { type: 'doc', id: 'smart-tracing', label: 'Smart Tracing' },
        { type: 'doc', id: 'security-analysis', label: 'Security' },
        { type: 'doc', id: 'supply-chain', label: 'Supply Chain' },
        { type: 'doc', id: 'code-quality', label: 'Code Quality' },
        { type: 'doc', id: 'test-coverage', label: 'Test Coverage' },
        { type: 'doc', id: 'code-duplication', label: 'Code Duplication' },
        { type: 'doc', id: 'type-checking', label: 'Type Checking' },
        { type: 'doc', id: 'technical-debt', label: 'Technical Debt' },
        { type: 'doc', id: 'graph', label: 'Codebase Graph' },
        { type: 'doc', id: 'change-map', label: 'Change Map' },
        { type: 'doc', id: 'cleanup', label: 'Skylos Cleanup' },
        { type: 'doc', id: 'profiling', label: 'Analysis Profiling' },
      ],
    },

    {
      type: 'category',
      label: '3. Coding Agent Guardrails',
      className: 'sb-activity',
      collapsible: false,
      items: [
        { type: 'doc', id: 'ai-defects', label: 'AI Defects' },
        { type: 'doc', id: 'ai-contracts', label: 'AI Contracts' },
        { type: 'doc', id: 'mcp-server', label: 'MCP Server' },
      ],
    },

    {
      type: 'category',
      label: '4. AI Review & AI App Safety',
      className: 'sb-sparkles',
      collapsible: false,
      items: [
        { type: 'doc', id: 'ai-features', label: 'AI Review & Remediation' },
        { type: 'doc', id: 'agent-verification', label: 'Agent Verification' },
        { type: 'doc', id: 'agent-behavior-testing', label: 'Agent Behavior Testing' },
        { type: 'doc', id: 'ai-defense', label: 'AI Defense' },
      ],
    },

    {
      type: 'category',
      label: '5. CI/CD & PR Gates',
      className: 'sb-dog',
      collapsible: false,
      items: [
        { type: 'doc', id: 'quality-gate', label: 'Quality Gate' },
        { type: 'doc', id: 'ci-cd', label: 'CI/CD Integration' },
        { type: 'doc', id: 'github-actions-security', label: 'GitHub Actions Security' },
      ],
    },

    {
      type: 'category',
      label: '6. Release & Comparisons',
      className: 'sb-box',
      collapsible: false,
      items: [
        { type: 'doc', id: 'release-reliability', label: 'Release Reliability' },
        { type: 'doc', id: 'scanner-comparison', label: 'Scanner Comparison' },
      ],
    },

    {
      type: 'category',
      label: '7. Skylos Cloud (Optional)',
      className: 'sb-cloud',
      collapsible: false,
      items: [
        { type: 'doc', id: 'cloud', label: 'Cloud Platform & Components' },
        { type: 'doc', id: 'cloud-workflow', label: 'CLI to Dashboard' },
        { type: 'doc', id: 'authentication', label: 'Authentication' },
        { type: 'doc', id: 'project-policy', label: 'Project Policy' },
        { type: 'doc', id: 'custom-rules', label: 'Custom Rules' },
        { type: 'doc', id: 'compliance-reports', label: 'Compliance Reports' },
        { type: 'doc', id: 'billing', label: 'Billing & Credits' },
        { type: 'doc', id: 'enterprise-trust', label: 'Enterprise Trust' },
      ],
    },

    {
      type: 'category',
      label: 'Guides & Concepts',
      className: 'sb-book-open',
      collapsible: false,
      items: [
        'guides/understanding-output',
        'guides/postgresql',
        'guides/how-it-works',
        'guides/penalty-system',
        'guides/legacy-codebase',
        'concepts/static-analysis',
        'concepts/dead-code',
        'concepts/pattern-detection',
        'concepts/vibe-coding',
      ],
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
        { type: 'doc', id: 'cli-reference', label: 'CLI Reference' },
        { type: 'doc', id: 'rules-reference', label: 'Rules Reference' },
        { type: 'doc', id: 'configuration', label: 'Configuration' },
        { type: 'doc', id: 'faq', label: 'FAQ' },
        { type: 'link', href: 'https://skylos.dev/benchmarks', label: 'Benchmarks' },
        { type: 'doc', id: 'competitors', label: 'Competitors' },
      ],
    },
  ],
};

export default sidebars;
