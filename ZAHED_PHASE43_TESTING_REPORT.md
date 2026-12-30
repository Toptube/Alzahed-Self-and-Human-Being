# ZAHED Phase 43 Testing Report — v43.0.0

## Automated Checks Executed

| Check | Command / Tool | Result |
|---|---|---|
| Structural, refs, cross-links, language purity, quality >=600, inline bullets, hashes, safety gating, Dual-Reader SSR | `npm run test:verify` | **44 / 44 PASS (0 fail, 0 skipped)** |
| TypeScript typecheck | `npx tsc --noEmit` (`lint_applet`) | **PASS (0 errors)** |
| Production Vite build | `npm run build` (`compile_applet`) | **PASS (compiled successfully)** |
| Byte-for-byte non-target diff vs v42 clean backup | `/tmp/gen_v43_artifacts.ts` | **PASS (292 published + 135 planned = 0 drift)** |
| EN-only AR byte-for-byte check (`M01.A01..A03`) | `/tmp/gen_v43_artifacts.ts` | **PASS (exact equality)** |
| FAQs & misconceptions preservation (40/40) | `/tmp/gen_v43_artifacts.ts` | **PASS (exact equality)** |
| Backup restoration check (`phase43-v42.0.0-baseline.tar.gz`) | `tar -xzf` + SHA-256 manifest compare | **PASS (459/459 files, 0 mismatch)** |

## Honest Testing Limitations

- **Real headless browser / visual screenshot testing:** **NOT performed** because neither Chromium nor Playwright is installed in this container (`NO_BROWSER_BIN`, `NO_PLAYWRIGHT_PKG`).
- **Dual-Reader rendering parity:** Verified via React `renderToStaticMarkup` SSR tests in `scripts/verify-encyclopedia.ts` for safety banners (1/0/1 transitions, RTL/LTR) AND newly extracted structured `<li>` bullets (zero raw `•` glyphs) across both `ArticleReader` and `ZahedBookReader`.
- **Human specialist review:** NOT performed (`0 / 467`).
