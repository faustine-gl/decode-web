# decode-web

Vitrine .decode pro.

La page `/projets` est vide. Elle le reste tant que de vrais cas n’existent pas.

Fichier de la page : `projets/index.html`.

# Decode Project Kit

Reusable agent-execution skeleton: BMAD, party MUST, « Jusqu'au bout », Cursor rules, Playwright stub, optional jcode/ownership.

## Consume (new project)

**Option A — GitHub Template**

1. Open https://github.com/D-Code-Mrc/decode-project-template
2. **Use this template** → create your repo
3. Follow `README-BOOTSTRAP.md`

**Option B — degit**

```bash
npx --yes degit D-Code-Mrc/decode-project-template my-project
cd my-project
git init
```

**Option C — shallow clone**

```bash
git clone --depth 1 https://github.com/D-Code-Mrc/decode-project-template.git my-project
cd my-project && rm -rf .git && git init
```

## Edit upstream (maintainers)

Source of truth: **decode-work** → `_templates/decode-project-kit/`

```bash
# from decode-work
./scripts/template-kit/publish.sh
```

Do **not** PR kit content into this GitHub repo. Doc-only PRs (typos in consume README) are OK. Content changes go through decode-work + publish.

## Profiles

See `MANIFEST.md`. This tag ships kernel + playwright + jcode. Drop what you do not need.

## License

MIT — see `LICENSE`.
