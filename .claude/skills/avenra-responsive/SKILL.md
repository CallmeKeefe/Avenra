---
name: avenra-responsive
description: Build or audit Avenra's responsive UI across mobile, tablet, laptop, and desktop. Use whenever layout, navigation, forms, evidence panels, or session flows change.
---

# Responsive UI Engineering

## Required approach

Design mobile-first, then expand the layout deliberately. Do not simply shrink the desktop design.

## Viewport checks

At minimum inspect:

- 360px: narrow Android phone
- 390px: common modern phone
- 768px: tablet portrait
- 1024px: tablet landscape / small laptop
- 1280px: laptop
- 1440px: desktop

If the project supports a narrower device, include it. Do not claim a viewport was tested unless it was actually opened and checked.

## Layout rules

- Mobile: one clear primary column, simple navigation, reachable controls, no horizontal scrolling, no cramped multi-column panels.
- Tablet: use available width intelligently; avoid awkward half-desktop layouts and excessive empty space.
- Desktop: use wider evidence and comparison layouts where they improve the task; preserve readable maximum line lengths.
- Reflow content based on available space, not device labels alone.
- Use responsive typography and spacing with sensible bounds.
- Keep primary actions visible and predictable.
- Long source titles, URLs, citations, and user-entered text must wrap safely.
- Forms must remain usable with mobile keyboards and touch input.
- Dialogs and menus must fit within the viewport and remain keyboard accessible.

## Avenra-specific behavior

- The seven-stage thinking workflow should feel focused on mobile: show the current stage and a clear next action, not seven dense panels at once.
- Evidence comparison may become stacked sections on mobile and side-by-side panels on wide screens.
- Reflection comparison must remain understandable when stacked vertically.
- Preserve the student's reasoning and context when navigating between stages.

## Verification

Use browser automation or real browser inspection when available. Check:

- horizontal overflow;
- clipped text and controls;
- touch target comfort;
- navigation and menu behavior;
- keyboard focus and tab order;
- long and short content;
- loading, empty, error, and success states;
- reduced-motion behavior.

Report tested viewport widths and actual findings. Fix the root cause rather than adding isolated pixel patches.
