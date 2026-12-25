import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
export function serve(port = 0) {
  const server = createServer(async (req, res) => {
    let file = req.url.split('?')[0].slice(1) || 'index.html';
    if (!/^[a-zA-Z0-9.-]+\.(html|js)$/.test(file)) {
      res.writeHead(404);
      return res.end();
    }
    try {
      const body = await readFile(new URL('./dist/' + file, import.meta.url));
      res.setHeader(
        'Content-Type',
        file.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8',
      );
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)));
}
if (pathToFileURL(process.argv[1]).href === import.meta.url) {
  const server = await serve(Number(process.env.PORT || 35088));
  console.log('http://127.0.0.1:' + server.address().port);
}
