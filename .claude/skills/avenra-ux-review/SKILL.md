---
name: avenra-ux-review
description: Critique an existing Avenra page or flow for usability, visual hierarchy, interaction quality, accessibility, and AI-slop patterns. Use before accepting UI work.
---

# Avenra UX and Visual Review

Act as a demanding senior product designer and usability reviewer. Be specific, evidence-based, and constructive.

## Review sequence

1. Identify the screen's primary user task.
2. Check whether the hierarchy makes the next action obvious.
3. Check typography, spacing, alignment, density, contrast, and consistency with `DESIGN_SYSTEM.md`.
4. Check whether the interface explains system status and gives useful feedback.
5. Check mobile, tablet, and desktop behavior.
6. Check keyboard use, semantic structure, labels, focus, and reduced motion.
7. Check whether the UI supports independent thinking rather than encouraging answer consumption.
8. Identify generic AI patterns, unnecessary decoration, redundant components, and dead controls.

## Severity

- Critical: blocks task completion, loses user work, exposes data, or creates a serious accessibility barrier.
- High: major confusion, broken responsive behavior, inaccessible core interaction, or misleading feedback.
- Medium: inconsistent hierarchy, awkward density, unclear copy, or avoidable friction.
- Low: minor polish issue with limited user impact.

## Output

For each finding provide:

- severity;
- exact page/component and location;
- observed behavior (not speculation);
- why it matters to the student;
- recommended fix;
- how to verify the fix.

Do not praise weak work generically. Do not redesign everything when a small targeted correction is sufficient. Do not modify code during a review-only task unless explicitly asked.
