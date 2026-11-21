import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { extname, join, normalize, resolve } from 'node:path';
import sharp from 'sharp';

const PORT = 3847;
const DEBUG_PORT = 9224;
const ROOT = resolve('out');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TEMP_DIR = '/tmp/ledger-preview';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.woff2': 'font/woff2',
};

async function findFile(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile() ? filePath : info.isDirectory() ? findFile(join(filePath, 'index.html')) : null;
  } catch {
    return null;
  }
}

// 1. Start static server
const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  let pathname = decodeURIComponent(url.pathname);
  const target = normalize(join(ROOT, pathname));
  const found = await findFile(target);
  const finalPath = found ?? join(ROOT, '404.html');
  try {
    const body = await readFile(finalPath);
    res.writeHead(found ? 200 : 404, { 'Content-Type': mimeTypes[extname(finalPath)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(500).end('Error');
  }
});

await new Promise(r => server.listen(PORT, r));
console.log(`Server running at http://localhost:${PORT}`);

// 2. Launch headless Chrome with remote debugging
const chrome = spawn(CHROME_PATH, [
  '--headless=new',
  `--remote-debugging-port=${DEBUG_PORT}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-gpu',
  '--disable-extensions',
  '--hide-scrollbars',
]);

await new Promise(resolve => setTimeout(resolve, 1500));

// Connect to CDP
async function getWebSocketDebuggerUrl() {
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      const data = await res.json();
      if (data.webSocketDebuggerUrl) return data.webSocketDebuggerUrl;
    } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error('Chrome remote debugging did not respond');
}

const browserWsUrl = await getWebSocketDebuggerUrl();

class CDPClient {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 1;
    this.callbacks = new Map();
    this.events = new Map();

    this.ready = new Promise(resolve => {
      this.ws.onopen = resolve;
    });

    this.ws.onmessage = msg => {
      const parsed = JSON.parse(msg.data);
      if (parsed.id && this.callbacks.has(parsed.id)) {
        const { resolve, reject } = this.callbacks.get(parsed.id);
        this.callbacks.delete(parsed.id);
        if (parsed.error) reject(parsed.error);
        else resolve(parsed.result);
      }
      if (parsed.method && this.events.has(parsed.method)) {
        this.events.get(parsed.method)(parsed.params);
      }
    };
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, handler) {
    this.events.set(method, handler);
  }

  close() {
    this.ws.close();
  }
}

async function createTarget() {
  const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new?about:blank`, { method: 'PUT' });
  const data = await res.json();
  return new CDPClient(data.webSocketDebuggerUrl);
}

await mkdir(TEMP_DIR, { recursive: true });
await mkdir('jamstacks', { recursive: true });

async function capturePage(client, urlPath, options) {
  const { width, height, isMobile, colorScheme } = options;

  await client.send('Page.enable');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: isMobile,
  });

  await client.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value: colorScheme }],
  });

  // Navigate
  await client.send('Page.navigate', { url: `http://localhost:${PORT}${urlPath}` });
  await new Promise(r => setTimeout(r, 600)); // wait for font rendering & client hydration

  // If dark mode, ensure theme script or dark class is active
  if (colorScheme === 'dark') {
    await client.send('Runtime.evaluate', {
      expression: 'document.documentElement.classList.add("dark"); document.documentElement.classList.remove("light");',
    });
    await new Promise(r => setTimeout(r, 150));
  } else {
    await client.send('Runtime.evaluate', {
      expression: 'document.documentElement.classList.remove("dark"); document.documentElement.classList.add("light");',
    });
    await new Promise(r => setTimeout(r, 150));
  }

  const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
  return Buffer.from(data, 'base64');
}

const client = await createTarget();

const pages = [
  { path: '/', name: 'home' },
  { path: '/services/', name: 'services' },
  { path: '/fees/', name: 'fees' },
  { path: '/tax-dates/', name: 'tax-dates' },
  { path: '/contact/', name: 'contact' },
  { path: '/404.html', name: '404' },
];

console.log('Capturing review screenshots...');

for (const p of pages) {
  // Desktop light
  const dLightPng = await capturePage(client, p.path, { width: 1440, height: 900, isMobile: false, colorScheme: 'light' });
  await sharp(dLightPng).jpeg({ quality: 90 }).toFile(`${TEMP_DIR}/${p.name}-1440-light.jpg`);

  // Desktop dark
  const dDarkPng = await capturePage(client, p.path, { width: 1440, height: 900, isMobile: false, colorScheme: 'dark' });
  await sharp(dDarkPng).jpeg({ quality: 90 }).toFile(`${TEMP_DIR}/${p.name}-1440-dark.jpg`);

  // Mobile light
  const mLightPng = await capturePage(client, p.path, { width: 390, height: 844, isMobile: true, colorScheme: 'light' });
  await sharp(mLightPng).jpeg({ quality: 90 }).toFile(`${TEMP_DIR}/${p.name}-390-light.jpg`);

  // Mobile dark
  const mDarkPng = await capturePage(client, p.path, { width: 390, height: 844, isMobile: true, colorScheme: 'dark' });
  await sharp(mDarkPng).jpeg({ quality: 90 }).toFile(`${TEMP_DIR}/${p.name}-390-dark.jpg`);

  console.log(`Captured ${p.name} (desktop & mobile, light & dark)`);
}

// Save official gallery screenshots for Home
console.log('Generating jamstacks/home-light.jpg and jamstacks/home-dark.jpg...');
const homeLightBuffer = await sharp(`${TEMP_DIR}/home-1440-light.jpg`)
  .jpeg({ quality: 86 })
  .toBuffer();
await writeFile('jamstacks/home-light.jpg', homeLightBuffer);

const homeDarkBuffer = await sharp(`${TEMP_DIR}/home-1440-dark.jpg`)
  .jpeg({ quality: 86 })
  .toBuffer();
await writeFile('jamstacks/home-dark.jpg', homeDarkBuffer);

const lightBytes = homeLightBuffer.length;
const darkBytes = homeDarkBuffer.length;
const lightSha = createHash('sha256').update(homeLightBuffer).digest('hex');
const darkSha = createHash('sha256').update(homeDarkBuffer).digest('hex');

const report = {
  templateId: 'next-accountant-ledger',
  captures: [
    {
      mode: 'light',
      file: 'jamstacks/home-light.jpg',
      bytes: lightBytes,
      sha256: lightSha,
    },
    {
      mode: 'dark',
      file: 'jamstacks/home-dark.jpg',
      bytes: darkBytes,
      sha256: darkSha,
    },
  ],
};

await writeFile('jamstacks/screenshots.json', JSON.stringify(report, null, 2));
console.log('Saved jamstacks/screenshots.json');

client.close();
chrome.kill();
server.close();
console.log('Finished capturing screenshots.');
