const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('script.js', 'utf8');
const setup = source.match(/^function setupAppVideoSources\(\) \{[\s\S]*?^\}$/m);
assert.ok(setup, 'Installed-app media adapter must exist');

function run({ app, direct = false, known = true }) {
  const original = 'assets/example.mp4';
  const input = { getAttribute: () => original };
  const video = {
    loads: 0,
    hasAttribute: () => direct,
    getAttribute: () => original,
    querySelectorAll: () => [input],
    removeAttribute(name) { this.removed = name; },
    prepend(node) { this.source = node; },
    load() { this.loads++; }
  };
  const document = {
    baseURI: 'https://appassets.androidplatform.net/index.html',
    querySelectorAll: () => [video],
    createElement: () => ({})
  };
  const context = vm.createContext({
    document,
    window: app ? { minsoCatalogStatus() {} } : {},
    URL,
    getAppVideoSource(path) {
      assert.equal(path, original);
      return known ? { src: original + '.webp', type: 'video/mp4' } : null;
    }
  });
  vm.runInContext(setup[0] + '\nsetupAppVideoSources();', context);
  return { video, input };
}

const app = run({ app: true });
assert.equal(app.input.src, 'assets/example.mp4.webp');
assert.equal(app.input.type, 'video/mp4');
assert.equal(app.video.loads, 1);

const direct = run({ app: true, direct: true });
assert.equal(direct.video.removed, 'src');
assert.equal(direct.video.source.src, 'assets/example.mp4.webp');
assert.equal(direct.video.source.type, 'video/mp4');

const website = run({ app: false });
assert.equal(website.input.src, undefined);
assert.equal(website.video.loads, 0);

const unknown = run({ app: true, known: false });
assert.equal(unknown.input.src, undefined);
assert.equal(unknown.video.loads, 0);
console.log('PASS: source elements and direct video URLs use compatible app media; website and unknown sources remain unchanged.');
