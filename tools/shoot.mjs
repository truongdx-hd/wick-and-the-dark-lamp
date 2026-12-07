// Plays the real game in headless Chrome with real mouse events and takes the 1280x800 screenshots.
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
await cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await cdp('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
await wait(1500);

// a real mousemove (and optionally mousedown) on the canvas, in 960x600 game coordinates
const mouse = (x, y, click = true) => run(`(() => {
  const c = document.getElementById('stage'), r = c.getBoundingClientRect();
  const fire = (type) => c.dispatchEvent(new MouseEvent(type, { clientX: r.left + ${x} * r.width / 960, clientY: r.top + ${y} * r.height / 600, bubbles: true }));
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

const key = (code) => run(`window.dispatchEvent(new KeyboardEvent('keydown', { code: '${code}' }))`);
const slotOf = async (id) => 1 + await run(`window.__game.state.inventory.indexOf('${id}')`);
const hold = async (id) => key('Digit' + await slotOf(id));
const go = async (x, y, ms = 3000) => { await mouse(x, y); await wait(ms); };

await go(110, 320);                                   // take a herring without asking
await go(300, 390);                                   // the salt crate: lamp oil
await go(462, 360);                                   // Marrow saw that
await mouse(413, 203); await wait(200);               // ask after her boy
await hold('fish'); await mouse(645, 385, false); await wait(500); await shoot('1-ask-marrow.jpg');

await go(645, 385);                                   // the cat takes the herring
await go(645, 400);                                   // pick up the key
await go(462, 360);                                   // she remembers, and gives her matches

await hold('key'); await go(846, 390);
const dial = async (x, times) => { for (let k = 0; k < times; k++) { await mouse(x, 306); await wait(120); } };
await dial(300, 1); await dial(480, 1); await mouse(660, 306, false); await wait(400); await shoot('3-his-rhyme.jpg');
await dial(660, 4);
await go(846, 390);                                   // climb to the lamp room
await go(640, 360); await go(640, 360);               // turn the lens to Gull Rock
await go(120, 370, 3500);                             // read his logbook
await hold('oil'); await mouse(480, 300, false); await wait(400); await shoot('2-lamp-room.jpg');
await go(480, 300, 3000);
await hold('matches'); await mouse(480, 300); await wait(6000); await mouse(700, 190, false); await wait(300); await shoot('4-lamp-lit.jpg');

console.log(await run('JSON.stringify(window.__game.state.flags)'), errors);
ws.close(); chrome.kill(); server.close();
