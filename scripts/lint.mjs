import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { transform } from 'esbuild';

const rootFiles = ['server.js', 'vite.config.js'];
for (const rel of rootFiles) {
  execFileSync(process.execPath, ['--check', path.resolve(rel)], { stdio: 'inherit' });
}

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectFiles(full);
    return /\.(js|jsx)$/.test(entry.name) ? [full] : [];
  });
}

const files = [...collectFiles('server'), ...collectFiles('src')];
for (const file of files) {
  const code = fs.readFileSync(file, 'utf8');
  await transform(code, {
    loader: file.endsWith('.jsx') ? 'jsx' : 'js',
    jsx: 'automatic',
    sourcefile: file,
  });
}

console.log(`Validated ${rootFiles.length + files.length} pure JavaScript/JSX files.`);
