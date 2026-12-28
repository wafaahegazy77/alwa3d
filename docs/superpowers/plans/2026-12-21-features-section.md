# Features Section Implementation Plan

**Goal:** Extract the homepage features sequence into a self-contained React section.

**Architecture:** Keep API content rendering on the server. Scope GSAP and ScrollTrigger to a client wrapper, and move section styles into a CSS module.

**Tech Stack:** Next.js, React, SCSS modules, GSAP, Node test runner.

- [x] Test path progress and card placement, then implement the geometry helpers.
- [x] Extract the markup, styles and scoped scroll animation. Remove the legacy initializer.
- [x] Run the geometry tests and production build, then review the diff.
