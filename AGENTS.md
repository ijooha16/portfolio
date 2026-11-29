# Portfolio project detail design

Use the ODY detail page (`/projects/8`) as the reference for project detail pages. Project content lives in `src/data/projects.ts`. Reuse the shared layout in `src/app/projects/_components/project-detail.tsx` and its media, chart, and animation components.

## Page order

1. Title and one-line summary, then overview and role. Use the shared rows for period, team, role, award, and stack.
2. Core features. Give each feature a short label and a brief explanation.
3. Main video or image, followed by supplementary media.
4. Design decisions, measured results when available, then troubleshooting. For short projects, a few improvement cards can close the page.

Keep standalone implementation, technology, and retrospective sections out of this flow unless the user approves a scope change. Put implementation details in the design decision or troubleshooting case they explain. Keep project-wide metrics in Results and case-specific outcomes in the relevant troubleshooting card.

## Media

- Store project assets in `public/projects/<project-slug>/`. The first `media` entry is the full-width detail feature. Subsequent entries appear below it in the order they are listed. The project-list thumbnail is configured separately in `img`.
- Follow ODY's caption pattern in `media.caption`: `**Short title** · Brief description`. Bold only the title. Use an informational notice when the primary media needs a demo caveat, as on ODY.
- Use one gallery column on mobile and pair items from the medium breakpoint. Record each gallery asset's actual pixel dimensions in `media.dimensions`. Subtract the gap from the row's available width and distribute the remaining width in proportion to each asset's width-to-height ratio. The two media frames should fill the parent row together and end at the same height, with captions starting on the same line. Avoid letterboxing. Allow up to 5 CSS pixels of cropping on an edge if needed to align the frames. Full-width and stacked media keep their natural aspect ratios.
- Use the shared rounded frame and spacing. Use browser-compatible MP4s with posters and the shared video player. Keep a still frame legible when motion is unavailable.

## Sections and cards

- Reuse the shared section header with its chapter label and bold, balanced title. Use the existing brand and surface tokens, card rounding, shadows, and padding.
- Keep design cards in the shared responsive grid. Use the same hierarchy for each card: title, 고민, 결정, 결과. Add a diagram or animation when it explains a decision and honor reduced-motion preferences.
- Give charts a metric, unit, and relevant measurement conditions. Use the shared chart cards and add a section only when there is a result to show.
- Keep troubleshooting cards in the shared format: problem, cause, steps, and RESULT. Start RESULT with a short paragraph describing the chosen approach. Then list measured improvements or verified outcomes with round bullets. Place diagrams and demos after the written case.

## Korean copy

- Follow ODY's field-by-field writing style. End project summaries, card titles, feature labels, media titles, and chart labels in a noun or short title phrase without a final period.
- Use polite declarative sentences ending in `-습니다/-ㅂ니다` for overviews, feature explanations, section headline sentences, caption explanations, and explanatory paragraphs under design decisions and troubleshooting. Apply the same style to problem and solution paragraphs in improvement cards.
- Use short noun phrases ending in words such as `확인`, `분리`, `개선`, and `검증` for troubleshooting steps and RESULT bullets. Omit the final period and keep measurements and conditions next to the result they support.
- Explain unfamiliar technical terms in context on first use. Keep the library name when it explains how the implementation or test worked.

## Changes and exceptions

Apply these defaults to new project pages and routine fixes. When a request would change a documented rule or introduce an exception, ask the user first: “공통 디자인 규칙을 바꿀까요, 아니면 이 프로젝트에만 적용할까요?” Update this file after approval of a shared rule change. For a project-only exception, keep the shared default and scope the change to that project. Record the exception here if it needs to guide future edits.
