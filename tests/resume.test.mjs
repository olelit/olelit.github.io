import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');

test('resume follows the source PDF section and job order', () => {
  const sections = [
    'Олег Литасов',
    'Образование:',
    'Backend Developer с 6+ годами опыта',
    'Навыки',
    'DYNEVO SOFT',
    'HKS Group',
    'IMediaSolution',
    'MediaMart',
    'Trisoft',
    'Языки',
  ];
  let previousIndex = -1;

  for (const section of sections) {
    const index = html.indexOf(section);
    assert.ok(index > previousIndex, `"${section}" must appear in PDF order`);
    previousIndex = index;
  }

  assert.match(html, /Интеграция 30\+ внешних сервисов и API/);
  assert.match(html, /<\/strong> Высшее, ИИТ БГУИР/);
  assert.match(html, /Английский — Intermediate \(B1\)/);
});

test('resume keeps the PDF link and theme toggle without a monogram', () => {
  assert.match(html, /href="assets\/Oleg-Litasov-CV\.pdf"/);
  assert.match(html, /data-theme-toggle/);
  assert.doesNotMatch(html, />\s*OL\.\s*</);
});

test('theme initializes from system preference and persists explicit choices', (context) => {
  const themePath = resolve(root, 'theme.js');
  assert.ok(existsSync(themePath), 'theme.js is missing');
  const source = readFileSync(themePath, 'utf8');
  const stored = new Map();
  const rootElement = { dataset: {} };
  const label = { textContent: '' };
  const button = {
    attributes: {},
    handlers: {},
    addEventListener(name, callback) {
      this.handlers[name] = callback;
    },
    querySelector() {
      return label;
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
  };
  const contextObject = {
    document: {
      documentElement: rootElement,
      querySelector(selector) {
        assert.equal(selector, '[data-theme-toggle]');
        return button;
      },
    },
    localStorage: {
      getItem(key) {
        return stored.get(key) ?? null;
      },
      setItem(key, value) {
        stored.set(key, value);
      },
    },
    window: {
      matchMedia(query) {
        assert.equal(query, '(prefers-color-scheme: dark)');
        return { matches: true };
      },
    },
  };

  vm.runInNewContext(source, contextObject);
  assert.equal(rootElement.dataset.theme, 'dark');

  button.handlers.click();
  assert.equal(rootElement.dataset.theme, 'light');
  assert.equal(stored.get('resume-theme'), 'light');
  assert.equal(button.attributes['aria-pressed'], 'false');
});

test('saved theme takes precedence over system preference', () => {
  const themePath = resolve(root, 'theme.js');
  assert.ok(existsSync(themePath), 'theme.js is missing');
  const source = readFileSync(themePath, 'utf8');
  const rootElement = { dataset: {} };
  const button = {
    addEventListener() {},
    querySelector() {
      return { textContent: '' };
    },
    setAttribute() {},
  };

  vm.runInNewContext(source, {
    document: {
      documentElement: rootElement,
      querySelector: () => button,
    },
    localStorage: {
      getItem: () => 'light',
      setItem() {},
    },
    window: {
      matchMedia: () => ({ matches: true }),
    },
  });

  assert.equal(rootElement.dataset.theme, 'light');
});
