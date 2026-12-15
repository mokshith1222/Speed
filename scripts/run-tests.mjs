import { execFileSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const rootDir = resolve(process.cwd());
const testDistDir = join(rootDir, '.test-dist');
const tscBin = join(
  rootDir,
  'node_modules',
  'typescript',
  'bin',
  'tsc'
);

try {
  rmSync(testDistDir, { recursive: true, force: true });
  execFileSync(process.execPath, [tscBin, '-p', 'tsconfig.test.json'], {
    stdio: 'inherit',
  });

  const compiledTestsDir = join(testDistDir, 'lib', '__tests__');
  const testFiles = readdirSync(compiledTestsDir)
    .filter((file) => file.endsWith('.test.js'))
    .map((file) => join(compiledTestsDir, file));

  if (testFiles.length === 0) {
    throw new Error('No compiled test files found.');
  }

  execFileSync(process.execPath, ['--test', ...testFiles], {
    stdio: 'inherit',
  });
} finally {
  rmSync(testDistDir, { recursive: true, force: true });
}
