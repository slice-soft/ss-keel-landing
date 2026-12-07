# ss-keel-landing

Landing page for [keel-go.dev](https://keel-go.dev) — the main website for the Keel framework.

![Astro](https://img.shields.io/badge/Astro-5.x-FF5D01?logo=astro&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)
![Made in Colombia](https://img.shields.io/badge/Made%20in-Colombia-FCD116?labelColor=003893)
[![Sponsor](https://img.shields.io/badge/Sponsor-SS--Keel-003893?logo=github-sponsors&logoColor=green)](https://github.com/sponsors/slice-soft)

---

## Stack

- **[Astro](https://astro.build)** — static site generation
- No JS frameworks — scoped HTML + CSS per component

---

## Local Development

```bash
# @slice-soft packages come from GitHub Packages: needs a token with read:packages
export NODE_AUTH_TOKEN=$(gh auth token)
npm install
npm run dev
```

The site will be available at `http://localhost:4321`.

---

## Structure

```
src/
├── layouts/
│   └── Layout.astro          # Base: meta tags, SEO, design system CDN, anti-FOUC
├── components/
│   ├── Nav.astro             # Navbar with theme toggle and links
│   ├── Hero.astro            # Hero section with code examples
│   ├── Features.astro        # 4 framework pillars
│   ├── Architecture.astro    # Module→Controller→Service→Repository diagram
│   ├── Addons.astro          # Addon ecosystem grid
│   ├── CLI.astro             # keel CLI demo terminal
│   ├── CTA.astro             # Final call to action
│   └── Footer.astro          # Footer with links
└── pages/
    └── index.astro           # Main page
```

---

## Build

```bash
npm run build     # Outputs to dist/
npm run preview   # Preview the build locally
```

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for repository-specific rules.
The base workflow, commit conventions, and community standards live in [ss-community](https://github.com/slice-soft/ss-community/blob/main/CONTRIBUTING.md).

## Community

- 💬 **Questions and chat:** [SliceSoft Discord](https://discord.gg/JTTXyX5cEQ), channel `#help`
- 🐛 **Bugs, ideas and proposals:** [open an issue](https://github.com/slice-soft/ss-keel-landing/issues/new/choose)
- 📜 **Governance:** the rules for every SliceSoft project live in [ss-community](https://github.com/slice-soft/ss-community). Key documents:

| Document | |
|---|---|
| [CONTRIBUTING.md](https://github.com/slice-soft/ss-community/blob/main/CONTRIBUTING.md) | Workflow, commit conventions, and PR guidelines |
| [GOVERNANCE.md](https://github.com/slice-soft/ss-community/blob/main/GOVERNANCE.md) | Decision-making, roles, and release process |
| [CODE_OF_CONDUCT.md](https://github.com/slice-soft/ss-community/blob/main/CODE_OF_CONDUCT.md) | Community standards |
| [SECURITY.md](https://github.com/slice-soft/ss-community/blob/main/SECURITY.md) | How to report vulnerabilities |
