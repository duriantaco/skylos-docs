# Skylos Documentation (`docs.skylos.dev`)

Docusaurus documentation site for [Skylos](https://github.com/duriantaco/skylos) — open-source dead-code detection, security scanning, coding-agent guardrails, CI pull-request gates, and optional [Skylos Cloud](https://skylos.dev).

## The 8 Command Groups

| # | Group | What it is for | Docs |
|---:|---|---|---|
| **1** | **Start Here & Daily Workflow** | One-time repo setup, daily codebase/change viewer, install health | [Getting Started](docs/getting-started.mdx) · [All Commands by Group](docs/commands.mdx) · [Tutorial: Setup to PR](docs/workflow.mdx) |
| **2** | **Code Scanning, Cleanup & Reports** | Local static scans for dead code, security, secrets, dependencies, quality, cycles, debt, and cleanup | [Dead Code](docs/dead-code-detection.mdx) · [Security](docs/security-analysis.mdx) · [Supply Chain](docs/supply-chain.mdx) · [Code Quality](docs/code-quality.mdx) · [Cleanup](docs/cleanup.mdx) |
| **3** | **Coding Agent Guardrails** | Real-time agent hooks, `skylos done`, static AI-code checks, contracts, and MCP tools | [AI Defects](docs/ai-defects.mdx) · [AI Contracts](docs/ai-contracts.mdx) · [MCP Server](docs/mcp-server.mdx) · [Change Map](docs/change-map.mdx) |
| **4** | **AI Review & AI App Safety** | Guardrails and behavior tests for AI/LLM apps you build, plus optional LLM code review | [Agent Verification](docs/agent-verification.mdx) · [Agent Behavior Testing](docs/agent-behavior-testing.mdx) · [AI Defense](docs/ai-defense.mdx) · [AI Features](docs/ai-features.mdx) |
| **5** | **CI/CD & Pull Request Gates** | Pull-request gates, inline reviews, human approval on risky edits, and CI templates | [Quality Gate](docs/quality-gate.mdx) · [CI/CD Integration](docs/ci-cd.mdx) · [GitHub Actions Security](docs/github-actions-security.mdx) |
| **6** | **Release, Containers & External Scanners** | Built GPU artifact preflight, pinned Trivy image scans, signed verdicts, and scanner comparisons | [Release Reliability](docs/release-reliability.mdx) · [Scanner Comparison](docs/scanner-comparison.mdx) |
| **7** | **Config, Baselines & Reference** | Configuration files, baselines, rule IDs, language support, and full CLI flag reference | [CLI Reference](docs/cli-reference.mdx) · [Rules Reference](docs/rules-reference.mdx) · [Configuration](docs/configuration.mdx) · [Language Support](docs/language-support.mdx) |
| **8** | **Skylos Cloud (Optional)** | Team web dashboard, shared PR gates and policies, issue triage, fixes, and compliance reports | [Cloud Platform](docs/cloud.mdx) · [CLI to Dashboard](docs/cloud-workflow.mdx) · [Authentication](docs/authentication.mdx) · [Project Policy](docs/project-policy.mdx) · [Compliance Reports](docs/compliance-reports.mdx) · [Billing & Credits](docs/billing.mdx) |

---

## Local Development

Built with [Docusaurus](https://docusaurus.io/). Requires Node.js 18+.

```bash
npm install
npm start          # dev server at http://localhost:3000
npm run build      # production build into build/
npm run serve      # serve the production build locally
```
