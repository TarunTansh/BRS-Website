const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'analytics.js'), 'utf8');

function setup(options = {}) {
    const tags = [];
    const listeners = {};
    const errors = [];
    class Element {
        constructor(href) {
            this.link = href ? new URL(href) : null;
        }
        closest() {
            return this.link;
        }
    }
    const window = {
        location: new URL(options.url || 'https://bharatrojgarsewa.com/lucknow-intereview-details/'),
        doNotTrack: options.windowDoNotTrack
    };
    window.self = window;
    window.top = options.embedded ? {} : window;
    const document = {
        referrer: options.referrer || '',
        title: 'Bharat Rojgar Mahotsav',
        head: { appendChild: (tag) => tags.push(tag) },
        createElement: () => ({
            listeners: {},
            addEventListener(name, listener) { this.listeners[name] = listener; }
        }),
        addEventListener(name, listener) { listeners[name] = listener; }
    };
    const context = vm.createContext({
        window, document, Element, URL, URLSearchParams,
        navigator: {
            globalPrivacyControl: options.globalPrivacyControl,
            doNotTrack: options.doNotTrack
        },
        console: { error: (message) => errors.push(message) }
    });
    vm.runInContext(source, context);
    return {
        window, tags, listeners, errors,
        runAgain: () => vm.runInContext(source, context),
        calls: () => Array.from(window.dataLayer || [], (args) => Array.from(args)),
        click: (href) => listeners.click({ target: new Element(href) })
    };
}

test('loads one GA4 tag and sends one page view with ads disabled', () => {
    const instance = setup();
    assert.equal(instance.tags.length, 1);
    assert.equal(instance.tags[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-8FQNEKGXCZ');
    assert.equal(instance.tags[0].async, true);
    const config = instance.calls().find(([command]) => command === 'config');
    assert.equal(config[1], 'G-8FQNEKGXCZ');
    assert.equal(config[2].allow_google_signals, false);
    assert.equal(config[2].allow_ad_personalization_signals, false);
    assert.equal(config[2].send_page_view, false);
    assert.equal(instance.calls().filter(([, name]) => name === 'page_view').length, 1);
    instance.runAgain();
    assert.equal(instance.tags.length, 1);
    assert.equal(instance.calls().filter(([, name]) => name === 'page_view').length, 1);
});

test('does not collect query strings, fragments, or referrer paths', () => {
    const instance = setup({
        url: 'https://bharatrojgarsewa.com/register.html?name=PRIVATE&phone=SECRET#private',
        referrer: 'https://example.com/private-person?email=SECRET#private'
    });
    const config = instance.calls().find(([command]) => command === 'config')[2];
    assert.equal(config.page_location, 'https://bharatrojgarsewa.com/register.html');
    assert.equal(config.page_referrer, 'https://example.com');
    assert.doesNotMatch(JSON.stringify(instance.calls()), /PRIVATE|SECRET|private-person/);
});

test('supports recognized campaign source/medium without copying arbitrary parameters', () => {
    const instance = setup({
        url: 'https://bharatrojgarsewa.com/lucknow-intereview-details/?utm_source=whatsapp&utm_medium=social&utm_campaign=PRIVATE'
    });
    const config = instance.calls().find(([command]) => command === 'config')[2];
    assert.equal(config.campaign_source, 'whatsapp');
    assert.equal(config.campaign_medium, 'social');
    assert.equal(config.campaign_name, '/lucknow-intereview-details/');
    assert.doesNotMatch(JSON.stringify(instance.calls()), /PRIVATE/);
    const unknown = setup({ url: 'https://bharatrojgarsewa.com/?utm_source=PRIVATE&utm_medium=PRIVATE' });
    assert.doesNotMatch(JSON.stringify(unknown.calls()), /PRIVATE/);
});

for (const [name, options] of [
    ['localhost', { url: 'http://localhost:8766/' }],
    ['local IP', { url: 'http://127.0.0.1:8766/' }],
    ['untrusted hostname', { url: 'https://bharatrojgarsewa.com.example.org/' }],
    ['HTTP', { url: 'http://bharatrojgarsewa.com/' }],
    ['embedded visualization', { embedded: true }],
    ['Global Privacy Control', { globalPrivacyControl: true }],
    ['Do Not Track', { doNotTrack: '1' }],
    ['window Do Not Track', { windowDoNotTrack: '1' }]
]) {
    test(`does not track ${name}`, () => {
        const instance = setup(options);
        assert.equal(instance.tags.length, 0);
        assert.equal(instance.calls().length, 0);
        assert.equal(instance.listeners.click, undefined);
    });
}

test('supports the www production host', () => {
    assert.equal(setup({ url: 'https://www.bharatrojgarsewa.com/' }).tags.length, 1);
});

test('tracks contact methods and maps, never contact recipients or map URLs', () => {
    const instance = setup();
    instance.click('tel:+919336224197');
    instance.click('mailto:private@example.com');
    instance.click('https://wa.me/919993335498?text=PRIVATE');
    instance.click('https://maps.app.goo.gl/PRIVATE');
    instance.click('https://maps.google.com/?q=PRIVATE');
    instance.click('https://www.google.com/maps?q=PRIVATE');
    instance.click('https://example.org/');
    instance.click('https://maps.app.goo.gl.example.org/');
    instance.click('https://bharatrojgarsewa.com/index-hi.html');
    const events = instance.calls().filter(([command, name]) => command === 'event' && name !== 'page_view');
    assert.equal(events.length, 6);
    assert.deepEqual(events.slice(0, 3).map(([, , params]) => params.contact_method), ['phone', 'email', 'whatsapp']);
    assert.equal(events.filter(([, name]) => name === 'map_click').length, 3);
    assert.doesNotMatch(JSON.stringify(instance.calls()), /93362|99933|private@example|PRIVATE/);
    for (const [, , params] of events) {
        assert.equal(params.send_to, 'G-8FQNEKGXCZ');
        assert.equal(params.page_path, '/lucknow-intereview-details/');
        assert.equal(params.link_url, undefined);
    }
});

test('ignores non-link and non-element clicks', () => {
    const instance = setup();
    instance.click();
    instance.listeners.click({ target: {} });
    assert.equal(instance.calls().length, 3);
});

test('reports tag loading failure without breaking page interaction', () => {
    const instance = setup();
    instance.tags[0].listeners.error();
    assert.equal(instance.errors.length, 1);
    instance.click('tel:+919336224197');
    assert.equal(instance.calls().at(-1)[1], 'contact_click');
});
