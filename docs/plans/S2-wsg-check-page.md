# S2: Replace "Coming Soon" on the WSG-Check page

Repository: sustainablewebsites2. Starts when: now. Branch:
`codex/S2-wsg-check-page`.

## Problem

On 2026-12-21, <https://sustainablewebsites.com/wsg-check> still said "Coming
Soon". The tool is released: v0.8.1 on npm, a web check at
<https://wsg-check.com>, and an MCP server. ADR-0007 already says this page must
change.

## Do

1. Rewrite `content/wsg-check.md`: what the tool does, who it is for, how to run
   it, and what it can't judge. Link the main call to action to
   <https://wsg-check.com>. Keep a second link to `/contact` in the body.
2. Check every statement against the wsg-check README and `docs/architecture.md`
   on its `main` branch. Say that it reads one page's HTML and does not run
   scripts. Don't give a number of checks or guidelines, since those change.
3. Change the page component only if an outside link needs it.
4. Leave the services copy and the navigation order alone. Both wait for owner
   decisions.

## Acceptance criteria

- "Coming Soon" is gone from the built page, and a test proves it.
- The call to action works with a keyboard and has a clear name.
- The copy does not say or imply that the tool certifies conformance.
- All commands in `AGENTS.md` pass.

## Handoff

Open a draft pull request that includes before and after screenshots at phone and
desktop width, and ends with:

- Acceptance criteria, each with the test or command that proves it
- Not done, and why
- Copy the owner should read closely

After the owner merges and it deploys, check the live page.
