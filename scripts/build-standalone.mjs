import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tmpDir = path.join(rootDir, '.standalone-tmp');
const docsDir = path.join(rootDir, 'docs');
const outputFile = path.join(docsDir, 'index.html');

async function buildStandalone() {
  fs.rmSync(tmpDir, { recursive: true, force: true });

  await build({
    root: rootDir,
    configFile: path.join(rootDir, 'vite.config.ts'),
    base: './',
    build: {
      outDir: tmpDir,
      emptyOutDir: true,
      copyPublicDir: false,
      cssCodeSplit: false,
      assetsInlineLimit: 0,
      modulePreload: false,
      rollupOptions: {
        output: {
          format: 'iife',
          inlineDynamicImports: true,
          entryFileNames: 'assets/app.js',
          assetFileNames: 'assets/[name][extname]',
        },
      },
    },
  });

  const rawHtml = fs.readFileSync(path.join(tmpDir, 'index.html'), 'utf8');
  const assetsDir = path.join(tmpDir, 'assets');
  const assetFiles = fs.readdirSync(assetsDir);

  const cssFile = assetFiles.find((f) => f.endsWith('.css'));
  const jsFile = assetFiles.find((f) => f.endsWith('.js'));

  if (!cssFile || !jsFile) {
    throw new Error(`Expected CSS and JS bundles in ${assetsDir}, found: ${assetFiles.join(', ')}`);
  }

  let css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
  const js = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8');

  // Inline .woff2 fonts as base64 data URIs and drop legacy .woff/.ttf fallbacks
  // to keep the standalone HTML file compact while preserving full offline KaTeX math rendering.
  css = css.replace(
    /,?\s*url\([^)]+\.(?:woff|ttf)\)\s*format\(["'][^"']+["']\)/g,
    ''
  );

  css = css.replace(
    /url\((["']?)([^)"']+\.woff2)\1\)/g,
    (_match, _quote, relUrl) => {
      const cleaned = relUrl.replace(/^\.?\//, '');
      const candidates = [
        path.join(tmpDir, cleaned),
        path.join(assetsDir, path.basename(cleaned)),
      ];
      const fontPath = candidates.find((p) => fs.existsSync(p));
      if (!fontPath) {
        throw new Error(`Could not locate font file for ${relUrl}`);
      }
      const b64 = fs.readFileSync(fontPath).toString('base64');
      return `url("data:font/woff2;base64,${b64}")`;
    }
  );

  // Verify no uninlined local asset URLs remain in CSS
  const lingeringUrls = css.match(/url\((?!["']?data:)[^)]+\)/g);
  if (lingeringUrls && lingeringUrls.length > 0) {
    throw new Error(`Uninlined CSS asset URLs remain: ${lingeringUrls.slice(0, 5).join(', ')}`);
  }

  // Escape any closing tags inside inline style/script blocks
  const safeCss = css.replace(/<\/style/gi, '<\\/style');
  const safeJs = js.replace(/<\/script/gi, '<\\/script');

  // Remove external stylesheet link and script tag emitted by Vite
  let standaloneHtml = rawHtml
    .replace(/<link[^>]+rel=["']stylesheet["'][^>]*>\s*/gi, '')
    .replace(/<script[^>]+src=["'][^"']+["'][^>]*><\/script>\s*/gi, '');

  // Inject inline <style> before </head> and inline <script> before </body>
  // Use callback functions so '$' patterns inside minified JS/CSS are preserved verbatim.
  standaloneHtml = standaloneHtml.replace(
    /<\/head>/i,
    () => `    <style>${safeCss}</style>\n  </head>`
  );
  standaloneHtml = standaloneHtml.replace(
    /<\/body>/i,
    () => `    <script>${safeJs}</script>\n  </body>`
  );

  fs.mkdirSync(docsDir, { recursive: true });
  fs.writeFileSync(outputFile, standaloneHtml, 'utf8');
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const sizeKb = (Buffer.byteLength(standaloneHtml, 'utf8') / 1024).toFixed(1);
  console.log(`Built standalone HTML: ${outputFile} (${sizeKb} KB)`);
}

buildStandalone().catch((err) => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
