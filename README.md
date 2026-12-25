# Zheng Ma · 马征

The site uses Next.js App Router, React, TypeScript, Tailwind and Fumadocs. The public academic pages are bilingual. Notes, blog posts, talks and course materials retain their original language.

## Development

Use Bun with the committed lockfile. For environments that run Next.js on Node.js, Fumadocs MDX requires Node.js 22.15+ in the 22.x line or 23.5+. Tailwind runs through the Turbopack loader configured in `next.config.ts`. Run the following checks before release.

```sh
bun install --frozen-lockfile
bun run dev
```

```sh
bun run lint
bun run format:check
bun run tsc --noEmit --incremental false
bun run manage-pubs validate
bun run build
bun run check:site
bun run check:site --online
```

On the publications page, **Export BibTeX** downloads only the visible results, in the current sort order. The site check uses the most recent production build. It validates project references, citation keys, the BibTeX export, paper pages, internal links, document titles and KaTeX rendering. The optional online check verifies the response type of linked course and presentation PDFs.

Set `SITE_URL` to the public HTTPS origin when building for a custom domain. The Vercel production URL or Netlify `URL` is the fallback. Without a configured origin the app omits canonical, language-alternate and social image URLs and derives the sitemap origin from the request.

## Editing

- English routes live in `app/(home)`, Chinese routes in `app/zh`. Shared page components are in `components/academic`. Each layout uses the document language for its own section.
- Edit identity, navigation and CV paths in `lib/profile.ts`, highlights in `components/academic/home.tsx`, and the biography in `components/academic/bio.tsx`. Each homepage opens the full CV in its language. The biography also links to the short version.
- After checking the [CV build](https://github.com/wudyma/cv), copy `cv.pdf`, `cv-zh.pdf`, `cv-short.pdf` and `cv-short-zh.pdf` from its `dist/` into `public/`. Update the revision month and page counts in `components/academic/bio.tsx` when they change. Keep `/cv.pdf` as the English full version for existing links.
- Edit `lib/projects.ts` for project pages and their links to publication IDs. The homepage lists all projects. The first paper in each project is linked in the expanded project summary. Edit `lib/selection.ts` to choose the featured papers and their display order. Retain existing slugs and IDs for stable links.
- Edit `lib/db/students.ts` for group membership. Matching author names link to papers.
- Course and talk feeds refresh hourly. `lib/materials.ts` contains course descriptions, verified resource paths and a snapshot for outages. Check the MIME type before adding PDF links because the upstream sites can return a successful HTML response for missing assets.
- Use `content/docs` for Fumadocs notes and `content/blog` for long-form writing. Preserve existing paths when editing. Collection schemas live in `lib/source.ts`, and shared Markdown plugins live in `source.config.ts`. The page routes load the body and table of contents on demand.
- Edit the three interactive research directions in `lib/areas.ts`. A first click selects a direction and opens the corresponding project summary. The active direction and the caption link to its full page. The headers and topic symbols share `components/academic/seal.tsx`.
- The WebGL 2 renderer in `lib/orbit.ts` draws only in view and respects reduced motion. Keep the six light and dark WebP fallbacks under `public/orbit` in sync with the scenes. The social preview uses the dark DeepRTE still and `components/academic/wordmark.tsx`. The site follows system appearance by default. The split option uses the light theme with dark artwork on the homepage.
- Edit `lib/diagrams.ts` for the research illustrations. The transition between each thumbnail and its project page uses the project slug. Font files are bundled locally with OFL licenses in `app/fonts`.

## Project skills

`skills-lock.json` tracks the local shadcn and Vercel React skills. Keep their examples out of TypeScript, lint and Tailwind inputs. For Next.js, follow `AGENTS.md` and read the guides installed in `node_modules/next/dist/docs` for the locked framework version. The [upstream Next.js skills repository](https://github.com/vercel-labs/next-skills) retired the standalone best-practices skill.

## Publications

Publications are stored in `lib/db/publications.json` in [CSL-JSON](https://citeproc-js.readthedocs.io/en/latest/csl-json/markup.html) format. Two CLI tools are provided for managing them.

### Admin CLI

```bash
bun run manage-pubs list            # Numbered list of all publications
bun run manage-pubs add             # Opens $EDITOR with a JSON template → validates → appends
bun run manage-pubs edit 5          # Opens $EDITOR with entry #5 → validates → replaces
bun run manage-pubs remove 5        # Confirm → removes entry #5
bun run manage-pubs validate        # Zod schema validation on all entries
```

- Indexes are **1-based** (as shown by `list`).
- Every mutation auto-creates `lib/db/publications.bak.json` as a safety net.
- Editor falls back through `$EDITOR` → `$VISUAL` → `vim` → `nano` → `vi`.
- Entry fields are validated against a Zod schema at `lib/db/publications.schema.ts`.

### BibTeX Converter

```bash
bun run convert-bibtex to-bibtex                   # JSON → BibTeX (writes lib/db/publications.bib)
bun run convert-bibtex from-bibtex file.bib        # BibTeX → JSON (prints to stdout)
bun run convert-bibtex from-bibtex file.bib --merge  # BibTeX → JSON (appends new entries)
```

- Uses [citation-js](https://citation.js.org/) for parsing and formatting.
- `--merge` deduplicates by DOI and title before appending.
- BibTeX citation keys default to author + year + title. Set `citation-key` to resolve collisions.

## Contact

Zheng Ma (马征)
Email: zhengma@sjtu.edu.cn

---

Built with ❤️ using [Next.js](https://nextjs.org/), [Fumadocs](https://fumadocs.vercel.app/), and [shadcn/ui](https://ui.shadcn.com/)
