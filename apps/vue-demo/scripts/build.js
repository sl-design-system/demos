import { context } from 'esbuild';
import { sassPlugin } from 'esbuild-sass-plugin';
import vue from 'esbuild-plugin-vue-next';
import fs from 'node:fs/promises';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const filename = fileURLToPath(import.meta.url),
dirname = path.dirname(filename),
rootDir = path.resolve(dirname, '..'),
outdir = path.resolve(rootDir, 'dist'),
isWatch = process.argv.includes('--watch');

const isCustomElement = (tag) => tag.startsWith('sl-');

// esbuild-plugin-vue-next parses SFCs without `isCustomElement`, and since Vue 3.4
// the template compiler reuses that AST. `sl-*` tags then compile to components,
// and in `<script setup>` files named after their tag (e.g. sl-avatar.vue) the tag
// resolves to the file itself and recurses forever. Pass the option to the parser
// of the compiler-sfc instance the plugin uses.
const require = createRequire(import.meta.url);
const compilerSfc = createRequire(require.resolve('esbuild-plugin-vue-next'))('@vue/compiler-sfc');
const parseSfc = compilerSfc.parse;
let patchedParseCalls = 0;
compilerSfc.parse = (source, options = {}) => {
  patchedParseCalls++;
  return parseSfc(source, {
    ...options,
    templateParseOptions: { ...options.templateParseOptions, isCustomElement },
  });
};

// The workaround above fails silently (blank pages, green build), so check that
// it still works: compile a `<script setup>` SFC named after its `sl-*` tag the
// way the plugin does, and make sure the tag doesn't compile to a component.
const checkCustomElementCompile = () => {
  const { descriptor } = compilerSfc.parse("<template><sl-check></sl-check></template>\n<script setup>const label = 'check';</script>", {
    filename: 'sl-check.vue',
  });
  const { content } = compilerSfc.compileScript(descriptor, {
    id: 'sl-check',
    inlineTemplate: true,
    templateOptions: { compilerOptions: { isCustomElement } },
  });

  if (content.includes('resolveComponent')) {
    throw new Error(
      'Vue compiles `sl-*` tags to components again, so the isCustomElement workaround in scripts/build.js no longer works.'
    );
  }

  // Only count the parses the plugin does during the build.
  patchedParseCalls = 0;
};

const buildOptions = {
  entryPoints: [path.resolve(rootDir, 'src', 'main.ts')],
  bundle: true,
  outdir: outdir,
  format: 'esm',
  minify: !isWatch,
  sourcemap: isWatch ? 'inline' : true,
  plugins: [
    sassPlugin(),
    vue({ templateOptions: { compilerOptions: { isCustomElement } } }),
  ],
};

const runBuild = async () => {
  checkCustomElementCompile();

  await fs.rm(outdir, { recursive: true, force: true });
  await fs.mkdir(outdir, { recursive: true });
  await fs.cp(path.resolve(rootDir, 'public'), outdir, { recursive: true });

  const ctx = await context(buildOptions);

  if (isWatch) {
    await ctx.watch();
    const esbuildServer = await ctx.serve({ servedir: outdir, port: 10008 });

    // Proxy that falls back to index.html for unknown paths (SPA support)
    http
      .createServer((req, res) => {
        const forwardReq = http.request(
          { hostname: esbuildServer.host, port: esbuildServer.port, path: req.url, method: req.method, headers: req.headers },
          (forwardRes) => {
            if (forwardRes.statusCode === 404) {
              http.request(
                { hostname: esbuildServer.host, port: esbuildServer.port, path: '/index.html', method: req.method, headers: req.headers },
                (indexRes) => {
                  res.writeHead(indexRes.statusCode, indexRes.headers);
                  indexRes.pipe(res);
                }
              ).end();
            } else {
              res.writeHead(forwardRes.statusCode, forwardRes.headers);
              forwardRes.pipe(res);
            }
          }
        );
        req.pipe(forwardReq);
      })
      .listen(8008);

    console.log('Development server started at http://localhost:8008');
  } else {
    await ctx.rebuild();
    await ctx.dispose();

    // 0 calls means the plugin no longer uses the compiler-sfc instance patched above.
    if (patchedParseCalls === 0) {
      throw new Error('esbuild-plugin-vue-next did not use the patched SFC parser; see the isCustomElement workaround in scripts/build.js.');
    }

    console.log('Build complete!');
  }
};

runBuild();
