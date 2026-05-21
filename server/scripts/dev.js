import { spawn } from 'node:child_process';

const processes = [
  spawn('node', ['server/index.js'], { stdio: 'inherit' }),
  spawn('./node_modules/.bin/vite', ['--host', '127.0.0.1', '--port', '5173'], { stdio: 'inherit' }),
];

function stop() {
  processes.forEach((process) => {
    if (!process.killed) {
      process.kill('SIGTERM');
    }
  });
}

process.on('SIGINT', () => {
  stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  stop();
  process.exit(0);
});
