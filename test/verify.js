import test from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';

const ROOT = process.cwd();

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

function wordCount(markdown) {
  const withoutFences = markdown.replace(/```[\s\S]*?```/g, '');
  return withoutFences.split(/\s+/).filter((t) => t.length > 0).length;
}

function extractMdLinks(markdown, fromDir) {
  const links = [];
  const re = /\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  while ((match = re.exec(markdown)) !== null) {
    links.push({ text: match[1], target: match[2] });
  }
  return links;
}

function resolveLink(target, fromFile) {
  if (/^https?:\/\//i.test(target) || /^mailto:/i.test(target)) return null;
  const dir = path.dirname(fromFile);
  return path.normalize(path.join(dir, target));
}

test('README.md exists', () => {
  assert.ok(exists('README.md'), 'README.md must exist');
});

test('README has a Usage section', () => {
  const readme = read('README.md');
  assert.ok(/^#+\s*Usage\s*$/m.test(readme), 'README must contain a Usage section heading');
});

test('README has copy-paste commands', () => {
  const readme = read('README.md');
  const blocks = readme.match(/```[\s\S]*?```/g) || [];
  assert.ok(blocks.length >= 2, 'README should contain copy-paste command blocks');
  const hasCommand = blocks.some((b) => /^(git|cd|open|start|xdg-open|npm)/m.test(b.replace(/^```\w*\n/, '')));
  assert.ok(hasCommand, 'README code blocks should contain copy-paste commands');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
});

test('LICENSE exists with exact copyright line', () => {
  assert.ok(exists('LICENSE'), 'LICENSE must exist');
  const license = read('LICENSE');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must contain the exact line Copyright (c) 2026 Asdale Dynamics, LLC'
  );
});

test('package.json has a test script', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.scripts && pkg.scripts.test, 'package.json must have a test script');
});

test('docs folder has 4 guides', () => {
  const docs = [
    'docs/getting-started.md',
    'docs/logging-maintenance-requests.md',
    'docs/drafting-lease-notices.md',
    'docs/organizing-vendor-contacts.md'
  ];
  for (const doc of docs) {
    assert.ok(exists(doc), `${doc} must exist`);
  }
});

test('each doc has 3000+ words', () => {
  const docs = [
    'docs/getting-started.md',
    'docs/logging-maintenance-requests.md',
    'docs/drafting-lease-notices.md',
    'docs/organizing-vendor-contacts.md'
  ];
  for (const doc of docs) {
    const count = wordCount(read(doc));
    assert.ok(count >= 3000, `${doc} must have 3000+ words, has ${count}`);
  }
});

test('docs local links resolve', () => {
  const docs = [
    'docs/getting-started.md',
    'docs/logging-maintenance-requests.md',
    'docs/drafting-lease-notices.md',
    'docs/organizing-vendor-contacts.md'
  ];
  let checked = 0;
  for (const doc of docs) {
    const md = read(doc);
    for (const link of extractMdLinks(md, doc)) {
      const resolved = resolveLink(link.target, doc);
      if (!resolved) continue;
      assert.ok(exists(resolved), `broken link in ${doc}: ${link.target}`);
      checked++;
    }
  }
  assert.ok(checked > 0, 'docs should contain local links to verify');
});

test('site files exist', () => {
  const files = [
    'site/index.html',
    'site/maintenance.html',
    'site/notices.html',
    'site/vendors.html',
    'site/css/style.css'
  ];
  for (const file of files) {
    assert.ok(exists(file), `${file} must exist`);
  }
});

test('site HTML links resolve', () => {
  const pages = ['site/index.html', 'site/maintenance.html', 'site/notices.html', 'site/vendors.html'];
  let checked = 0;
  for (const page of pages) {
    const html = read(page);
    const re = /href="([^"]+)"/g;
    let match;
    while ((match = re.exec(html)) !== null) {
      const target = match[1].split('#')[0];
      if (!target) continue;
      const resolved = resolveLink(target, page);
      if (!resolved) continue;
      assert.ok(exists(resolved), `broken link in ${page}: ${match[1]} -> ${resolved}`);
      checked++;
    }
  }
  assert.ok(checked > 0, 'site pages should contain local links to verify');
});

test('site has print styles', () => {
  const css = read('site/css/style.css');
  assert.ok(css.includes('@media print'), 'site CSS must include print styles');
});

test('no stubs, TODO, FIXME, or lorem placeholder content', () => {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (full === 'test/verify.js') continue;
      if (entry.isDirectory() && full !== '.git' && !full.includes('node_modules')) walk(full);
      else if (entry.isFile() && /\.(md|html|css|js|json|txt)$/i.test(entry.name)) files.push(full);
    }
  }
  walk('.');
  const bad = [];
  for (const file of files) {
    const content = read(file);
    if (/\bTODO\b|\bFIXME\b|lorem ipsum/i.test(content)) bad.push(file);
  }
  assert.deepStrictEqual(bad, [], `files contain stub/TODO/placeholder content: ${bad.join(', ')}`);
});
