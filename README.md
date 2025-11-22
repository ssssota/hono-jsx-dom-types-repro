# hono/jsx/dom types

`jsxImportSource` で `hono/jsx/dom` を指定した場合に、JSX の DOM タイプが解決されない問題の再現リポジトリ。

## Before

`pnpm-workspace.yaml`

```yaml
# patchedDependencies:
#   hono: patches/hono.patch
```

`pnpm build`

```
❯ pnpm build

> hono-jsx-dom-types-repro@0.0.0 build /Users/sotaro/Dev/github.com/ssssota/hono-jsx-dom-types-repro
> tsc && vite build

src/main.tsx:8:10 - error TS7026: JSX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists.

8   return <h1>Hello</h1>;
           ~~~~

src/main.tsx:8:19 - error TS7026: JSX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists.

8   return <h1>Hello</h1>;
                    ~~~~~


Found 2 errors in the same file, starting at: src/main.tsx:8

 ELIFECYCLE  Command failed with exit code 2.
```

## After (patched)

`pnpm-workspace.yaml`

```yaml
patchedDependencies:
  hono: patches/hono.patch
```

`pnpm build`

```
❯ pnpm build

> hono-jsx-dom-types-repro@0.0.0 build /Users/sotaro/Dev/github.com/ssssota/hono-jsx-dom-types-repro
> tsc && vite build

vite v7.2.4 building client environment for production...
✓ 23 modules transformed.
dist/index.html                  0.47 kB │ gzip: 0.30 kB
dist/assets/index-BmeGit54.css   1.20 kB │ gzip: 0.62 kB
dist/assets/index-DIf1rvd5.js   12.97 kB │ gzip: 5.77 kB
✓ built in 122ms
```
