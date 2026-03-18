# vite-glob-side-effects-repro

Reproduction for `import.meta.glob` executing side effects before static imports.

## Repro

```bash
pnpm install
pnpm dev
```

Open the browser and check the console. Notice that `"hello from b"` prints before `"hello from a"`, even though `./a` is statically imported before `./b.ts` is glob-imported.
