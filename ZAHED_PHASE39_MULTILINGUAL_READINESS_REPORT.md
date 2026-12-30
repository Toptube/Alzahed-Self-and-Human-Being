# ZAHED — Phase 39 Multilingual Readiness Report (`v39.0.0`)

## 1. Strict 9-Language Status Matrix (No Fake / Machine Translations)

| Code | Language | Dir | UI Translated | Published Content (`internal_editorial_published`) | Open Drafts | Human Linguistic Review | Public Launch Ready |
|---|---|---:|---:|---:|---:|---:|---:|
| `ar` | العربية (Arabic) | `rtl` | Yes | **`332`** | `0` | **`0`** | `false` |
| `en` | English | `ltr` | Yes | **`332`** | `0` | **`0`** | `false` |
| `fr` | Français | `ltr` | Yes | **`0`** | `0` | `0` | `false` |
| `tr` | Türkçe | `ltr` | Yes | **`0`** | `0` | `0` | `false` |
| `de` | Deutsch | `ltr` | Yes | **`0`** | `0` | `0` | `false` |
| `nl` | Nederlands | `ltr` | Yes | **`0`** | `0` | `0` | `false` |
| `id` | Bahasa Indonesia | `ltr` | Yes | **`0`** | `0` | `0` | `false` |
| `it` | Italiano | `ltr` | Yes | **`0`** | `0` | `0` | `false` |
| `es` | Español | `ltr` | Yes | **`0`** | `0` | `0` | `false` |

## 2. Independent Content Path Added (Schema Readiness)

`FullArticleContent` in `src/types/encyclopedia.ts` now includes optional `contentByLang?: Partial<Record<LanguageCode, ...>>` distinguishing:
- `original_reference` (`ar`),
- `independent_authored` (`en`),
- `translation_draft`,
- `reviewed` (only after human linguistic review — currently `0`).

`MULTILINGUAL_READINESS_V39` in `src/data/qualityStandardV39.ts` defines the staged rollout roadmap (prioritizing `fr/tr/id`, then `de/nl/es/it`) after human review of the `ar` reference text and glossary alignment.

`computeLanguageRegistrySummary` in `src/data/editorialGovernance.ts` was updated to display dynamic open-draft counts (`0 مسودات مفتوحة`) instead of a hardcoded `+ 1 مسودة`.
