// Plays the real game in headless Chrome with real mouse events and takes the 1280x480 screenshots.
// Usage: node tools/shoot.mjs   (needs google-chrome, or set BROWSER_PATH)
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..', 'game');
const out = path.resolve(import.meta.dirname, '..', 'screenshots');
const mime = { '.html': 'text/html', '.js': 'text/javascript' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const server = http.createServer((req, res) => {
  const file = path.join(root, req.url === '/' ? 'index.html' : req.url);
  if (!file.startsWith(root) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': mime[path.extname(file)] ?? 'application/octet-stream' }).end(fs.readFileSync(file));
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));

const chrome = spawn(process.env.BROWSER_PATH ?? 'google-chrome', ['--headless=new', '--no-sandbox', '--remote-debugging-port=0', `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), 'wick-'))}`, '--mute-audio', 'about:blank']);
const wsUrl = await new Promise((resolve) => { let log = ''; chrome.stderr.on('data', (d) => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) resolve(m[0]); }); });
const tabs = await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json`)).json();
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });

const pending = new Map(); const errors = []; let seq = 0;
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) pending.get(m.id)(m.result);
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text);
};
const cdp = (method, params = {}) => new Promise((r) => { pending.set(++seq, r); ws.send(JSON.stringify({ id: seq, method, params })); });
const run = async (expression) => (await cdp('Runtime.evaluate', { expression, returnByValue: true })).result.value;

await cdp('Runtime.enable'); await cdp('Page.enable');
await cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 480, deviceScaleFactor: 1, mobile: false });
await cdp('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
await wait(1500);

// a real mousemove (and optionally mousedown) on the canvas, in game coordinates
const mouse = (x, y, click = true) => run(`(() => {
  const c = document.getElementById('stage'), r = c.getBoundingClientRect();
  const fire = (type) => c.dispatchEvent(new MouseEvent(type, { clientX: r.left + ${x} * r.width / 1280, clientY: r.top + ${y} * r.height / 480, bubbles: true }));
  fire('mousemove'); if (${click}) fire('mousedown');
})()`);
const holding = (id) => run(`window.__game.state.selected = ${JSON.stringify(id)}`);
const shoot = async (name) => {
  let quality = 90, bytes;
  do {
    const { data } = await cdp('Page.captureScreenshot', { format: 'jpeg', quality });
    fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64'));
    bytes = fs.statSync(path.join(out, name)).size; quality -= 4;
  } while (bytes > 250000);
  console.log(name, bytes);
};

await mouse(790, 270, false); await wait(1200); await shoot('4-harbour.jpg');

await mouse(126, 220); await wait(2000);          // the net: a dried herring
await mouse(525, 300); await wait(2800);          // the crate: a matchbox
await mouse(525, 300, false); await wait(800); await shoot('1-crate-and-fish.jpg');

await mouse(790, 280); await wait(2600);          // walk to the cat
await holding('fish'); await mouse(790, 280); await wait(4800);
await mouse(790, 300); await wait(1500); await shoot('2-the-key.jpg');

await mouse(1085, 290); await wait(5000);         // door
await holding('key'); await mouse(1085, 290); await wait(4800);
await holding('matches'); await mouse(1085, 90); await wait(1500); await shoot('3-lamp-lit.jpg');

console.log(await run('JSON.stringify(window.__game.state.flags)'), errors);
ws.close(); chrome.kill(); server.close();
