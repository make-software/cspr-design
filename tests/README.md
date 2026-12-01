# React compatibility verification

Use Node 20.20+ or Node 22.12+ (Vite 7), not Node 18.

```sh
npm ci --legacy-peer-deps=false --strict-peer-deps
npx playwright install --with-deps chromium
npm test
npm run test:browser
npm run test:consumer
```

Development uses React 19. The consumer test builds one tarball and installs it
outside the checkout with strict peer checks against React/React DOM 18.3.1
and the locked React 19 development version. Each fixture compiles a typed
consumer with the matching React types, builds it with Vite and runs the
browser tests. The tests exercise tooltips, refs, keyboard interaction, modal
focus, dropdown selection, SVG rendering and table loading placeholders.

## Baseline limitations (not concealed by these tests)

At upstream base `08e1b5c`, `tsc --noEmit` reports 16 SDK/activity-feed diagnostics.
The candidate produces byte-identical output. Vite's declaration plugin prints
these errors but exits successfully; the build is not proof of a green typecheck.

Fresh styled-components 5 dependency resolution has a separate unbounded
Babel-plugin/React-Native peer conflict. Both build and consumer fixtures explicitly
provide `babel-plugin-styled-components@2.1.4`. This is not a library-wide fix or a
reason to enable legacy peers in consumers.

Native Node ESM import fails in both base and candidate at the styled-components
default import; native UMD require fails at browser-only `window` access. This
migration verifies the existing browser/Vite target, not new SSR support.

Generated bundles include upstream FormatJS template-literal trailing spaces;
source-only `git diff --check` is clean. Do not edit generated vendor strings.
