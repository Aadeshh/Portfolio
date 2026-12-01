import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/content.mjs';
import { casePage, homePage } from '../src/pages.mjs';

const output = new URL('../dist/', import.meta.url);
const sourceAssets = new URL('../src/assets/', import.meta.url);
const outputAssets = new URL('assets/', output);
const assets = ['site.css', 'portrait.webp', 'portrait-small.webp', 'contact.js'];
const resume = 'resume/Aadesh_Thoppae.pdf';

await rm(output, { recursive: true, force: true });
await Promise.all([
  mkdir(outputAssets, { recursive: true }),
  mkdir(new URL('resume/', output), { recursive: true }),
]);
await Promise.all([
  ...assets.map(name => copyFile(new URL(name, sourceAssets), new URL(name, outputAssets))),
  copyFile(new URL(`../public/${resume}`, import.meta.url), new URL(resume, output)),
  writeFile(new URL('index.html', output), homePage()),
  writeFile(new URL('.nojekyll', output), ''),
  ...projects.map(async (project, index) => {
    const directory = new URL(`work/${project.id}/`, output);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), casePage(project, index));
  }),
]);

console.log(`Built ${1 + projects.length} pages in dist/`);

if (process.argv.includes('--serve')) {
  const { serve } = await import('./serve.mjs');
  serve(fileURLToPath(output));
}
