# React compatibility verification

Use Node 20.20+ or Node 22.12+ (Vite 7), not Node 18.

```sh
npm ci --legacy-peer-deps=false --strict-peer-deps
npx tsc --noEmit
npx playwright install --with-deps chromium
npm test
npm run test:browser
npm run test:consumer
```

The library supports React 18.3 and 19. Development uses React 19, and the
packed-consumer fixture uses React 18.3.1 with the same Playwright version as
the library checkout.

- Unit tests cover null handling and child ref/event/name/description preservation.
- `npm test` also runs `test:types`: a strict `tsc` pass over `tests/**/*.test-d.tsx`
  that pins consumer-facing Accordion types (render-prop `children`, wrapper props).
- Chromium tests load rebuilt distribution JS and exercise keyboard/hover behavior,
  accessible descriptions, Escape/focus/Tab, non-button anchors, ref composition,
  portal rendering, content, opacity, padding and width.
- The consumer script builds and packs the library, installs its tarball outside
  the checkout with strict peer checks, verifies no symlink or Reakit package,
  then production-builds a Vite app and runs the same Chromium behavior tests.
  It prints the temporary fixture path for inspection. No publish occurs.

## Baseline limitations (not concealed by these tests)

PR CI runs `tsc --noEmit` separately to catch compiler errors, since Vite's
declaration build can succeed while reporting diagnostics.

Fresh styled-components 5 dependency resolution has a separate unbounded
Babel-plugin/React-Native peer conflict. Both build and consumer fixtures explicitly
provide `babel-plugin-styled-components@2.1.4`. This is not a library-wide fix or a
reason to enable legacy peers in consumers.

Native Node ESM import fails in both base and candidate at the styled-components
default import; native UMD require fails at browser-only `window` access. This
migration verifies the existing browser/Vite target, not new SSR support.

Generated bundles include upstream FormatJS template-literal trailing spaces;
source-only `git diff --check` is clean. Do not edit generated vendor strings.
