import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.webp': 'image/webp',
};

export function serve(directory) {
  const root = resolve(directory);
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      const file = resolve(root, `.${pathname}`);
      if (file !== root && !file.startsWith(root + sep)) {
        response.writeHead(404).end();
        return;
      }

      const info = await stat(file);
      if (info.isDirectory() && !url.pathname.endsWith('/')) {
        response.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }

      const target = info.isDirectory() ? resolve(file, 'index.html') : file;
      const size = info.isDirectory() ? (await stat(target)).size : info.size;
      response.writeHead(200, {
        'Content-Type': contentTypes[extname(target)] ?? 'application/octet-stream',
        'Content-Length': size,
      });
      if (request.method === 'HEAD') {
        response.end();
        return;
      }
      createReadStream(target).on('error', () => response.destroy()).pipe(response);
    } catch {
      response.writeHead(404).end('Page not found');
    }
  });

  server.listen(Number(process.env.PORT ?? 4175), '127.0.0.1', () => {
    console.log(`Local preview: http://127.0.0.1:${server.address().port}/`);
  });
}
