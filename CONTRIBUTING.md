# Contributing

Thank you for your interest in contributing!

## Development Setup

**Prerequisites:** Rust 1.77+, Node.js 20+, and [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your OS.

```bash
git clone https://github.com/arelove/tauri-app-template
cd tauri-app-template
npm install
npm run tauri dev
```

## Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | When to use |
|--------|-------------|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `chore:` | Tooling, deps, config |
| `docs:` | Documentation only |
| `refactor:` | Code change, no behavior change |
| `perf:` | Performance improvement |
| `test:` | Tests |

Example: `feat: add printer plugin support`

Breaking changes: add `!` after the prefix — `feat!: redesign settings API`

## Branch Strategy

- `main` — stable, protected. Never push directly.
- `dev` — integration branch for ongoing work.
- Feature branches: `feat/your-feature`, `fix/issue-123`

## Code Style

- **Rust**: `cargo fmt` + `cargo clippy -- -D warnings` must pass.
- **TypeScript/Svelte**: `npm run lint` + `npm run check` must pass.
- No `console.log` left in production code.

## Pull Requests

1. Fork the repo and create your branch from `dev`.
2. Make your changes with passing CI.
3. Open a PR against `dev` (not `main`).
4. Fill in the PR template.

## Release Process

Releases are created by pushing a version tag:

```bash
git tag v1.2.0
git push origin v1.2.0
```

The release workflow builds binaries for all platforms automatically.
