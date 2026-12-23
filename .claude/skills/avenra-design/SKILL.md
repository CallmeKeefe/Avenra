---
name: avenra-design
description: Plan, design, or substantially revise Avenra interfaces. Use for product UX, page structure, visual direction, design tokens, interaction patterns, and avoiding generic AI-generated UI.
---

# Avenra Design Direction

## Mission

Design a calm, professional, comfortable learning workspace that supports independent thinking. Follow the Editorial Intelligence direction in `DESIGN_SYSTEM.md`.

## Before designing

1. Read `PRODUCT_BRIEF.md`, `DESIGN_SYSTEM.md`, and relevant route/component files.
2. Identify the user, task, context, and desired outcome for the screen.
3. Map the information hierarchy and primary action before choosing visual treatments.
4. Inspect existing components and tokens. Extend the system rather than inventing a new style for every page.
5. If a visual reference is available through Figma or a user-provided reference, inspect it. Do not claim to have inspected inaccessible files.

## Visual quality rules

- Prioritize typography, spacing, alignment, hierarchy, and content clarity over decoration.
- Use a restrained palette, purposeful contrast, subtle borders, and consistent spacing.
- Make the interface feel trustworthy and calm, not sterile, childish, or like a generic SaaS admin dashboard.
- Use cards only when they create meaningful grouping. Do not wrap every paragraph in a card.
- Avoid default AI aesthetics: excessive gradients, neon glows, glassmorphism, floating blobs, random pill shapes, oversized hero typography, decorative charts, fake metrics, and gratuitous animations.
- Avoid generic chatbot layouts. Avenra is a guided thinking workspace, not a chat window with a new logo.
- Use realistic content and meaningful empty/loading/error states. Never invent testimonials, usage statistics, or endorsements.
- Every visual element must support comprehension, orientation, feedback, or task completion.

## Comfort and accessibility

- Keep reading line lengths comfortable and body text legible.
- Use clear labels and concise microcopy.
- Provide visible keyboard focus, semantic controls, sufficient contrast, and reduced-motion support.
- Never communicate status by color alone.
- Avoid time pressure, manipulative streaks, shame, or gamified pressure in learning flows.

## Design deliverable

Before implementation, provide:

1. User goal and key task.
2. Proposed information hierarchy.
3. Component inventory and reusable patterns.
4. Responsive behavior.
5. Accessibility considerations.
6. States and edge cases.
7. A short rationale for important design decisions.

Do not start coding a major screen until the design structure is coherent. Keep the plan concise.
