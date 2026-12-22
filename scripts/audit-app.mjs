import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'espree';
import { ESLint } from 'eslint';
import globals from 'globals';
import hooks from 'eslint-plugin-react-hooks';

const root = process.cwd();
const reachable = new Set();
function visit(file) {
  file = path.resolve(file);
  if (reachable.has(file) || !/\.jsx?$/.test(file)) return;
  reachable.add(file);
  const ast = parse(fs.readFileSync(file, 'utf8'), {
    ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true },
  });
  function walk(node) {
    if (!node || typeof node !== 'object') return;
    const source = ['ImportDeclaration', 'ExportNamedDeclaration', 'ExportAllDeclaration', 'ImportExpression'].includes(node.type)
      ? node.source?.value : null;
    if (typeof source === 'string' && source.startsWith('.')) {
      const base = path.resolve(path.dirname(file), source);
      const resolved = [base, base + '.js', base + '.jsx', path.join(base, 'index.js'), path.join(base, 'index.jsx')]
        .find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      if (resolved) visit(resolved);
      else throw new Error('Missing relative module: ' + file + ': ' + source);
    }
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') walk(value);
    }
  }
  walk(ast);
}
visit(path.join(root, 'src/main.jsx'));
const lint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: {
    files: ['**/*.{js,jsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node }, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': hooks },
    rules: { 'no-undef': 'error', 'no-dupe-keys': 'error', 'no-unreachable': 'error', 'react-hooks/rules-of-hooks': 'error' },
  },
});
const results = await lint.lintFiles(['src']);
const summarize = result => ({
  file: path.relative(root, result.filePath),
  messages: result.messages.map(({ line, ruleId, message }) => ({ line, rule: ruleId, message })),
});
const activeIssues = results.filter(result => reachable.has(result.filePath) && result.messages.length).map(summarize);
const inactiveIssues = results.filter(result => !reachable.has(result.filePath) && result.messages.length).map(summarize);
const report = {
  scope: 'Static import graph from src/main.jsx, including literal dynamic imports. Not device or Firebase integration testing.',
  activeModules: reachable.size,
  activeIssues,
  inactiveIssues,
};
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/app-audit.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ activeModules: report.activeModules, activeIssues, inactiveFilesWithIssues: inactiveIssues.map(item => item.file) }, null, 2));
process.exitCode = activeIssues.length ? 1 : 0;
