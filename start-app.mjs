import http from 'http';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = 4173;
const URL = `http://127.0.0.1:${PORT}/`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function openBrowser() {
  if (process.env.NO_OPEN) return;
  // explorer.exe reliably opens the default browser on Windows with zero shell escaping issues
  exec(`explorer.exe "${URL}"`, err => {
    if (err) {
      exec(`cmd /c start "" "${URL}"`);
    }
  });
}

const server = http.createServer((req, res) => {
  const reqPath = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.on('error', err => {
  if (err && err.code === 'EADDRINUSE') {
    // Already running — just open a browser tab!
    console.log(`电控柜仿真台已在运行，正在打开浏览器: ${URL}`);
    openBrowser();
    setTimeout(() => process.exit(0), 600);
  } else {
    console.error('启动失败:', err);
    process.exit(1);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('======================================================');
  console.log('  电控柜一体工程台已启动！');
  console.log(`  访问地址: ${URL}`);
  console.log('  提示：使用期间请保持此黑色窗口最小化，关闭窗口即退出服务。');
  console.log('======================================================');
  openBrowser();
});
