// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Tests of the embed markup.
 *
 * @copyright  2026 Boban Blagojević
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildEmbedHtml, readSettings, escapeHtml} from '../amd/src/embed.js';

const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const attribute = (html, name) => {
    const match = html.match(new RegExp(`${name}="([^"]*)"`));
    return match ? unescape(match[1]) : null;
};

test('without a title the embed names the preset', () => {
    const {html} = buildEmbedHtml({preset: 'design-discount', title: '  '}, 'x < y');
    assert.equal(attribute(html, 'data-preset'), 'design-discount');
    assert.equal(attribute(html, 'data-config'), null);
    assert.ok(html.includes('<p>x &lt; y</p>'));
});

test('with a title the embed carries the scenario and can be edited again', () => {
    const title = '"Our" <program> & co';
    const {html} = buildEmbedHtml({preset: 'design-discount', title}, '');
    assert.ok(!html.includes('<program>'));
    assert.deepEqual(readSettings(null, attribute(html, 'data-config')),
        {preset: 'design-discount', title, readonly: false, custom: ''});
});

test('readonly mode and custom JSON round-trip', () => {
    const {html} = buildEmbedHtml({preset: 'design-discount', title: '', readonly: true}, '');
    assert.equal(attribute(html, 'data-readonly'), '1');
    assert.deepEqual(readSettings(attribute(html, 'data-preset'), null, attribute(html, 'data-readonly')),
        {preset: 'design-discount', title: '', readonly: true, custom: ''});

    const changed = JSON.parse(attribute(buildEmbedHtml({preset: 'design-discount', title: 't'}, '').html, 'data-config'));
    changed.task.maxTests = 1;
    const customEmbed = buildEmbedHtml({preset: 'design-discount', title: '', custom: JSON.stringify(changed)}, '');
    assert.equal(customEmbed.ok, true);
    const read = readSettings(null, attribute(customEmbed.html, 'data-config'));
    assert.equal(JSON.parse(read.custom).task.maxTests, 1);
});

test('what the dialog cannot edit', () => {
    assert.equal(buildEmbedHtml({preset: 'nothing', title: ''}, '').ok, false);
    assert.equal(buildEmbedHtml({preset: 'design-discount', title: 'a'.repeat(201)}, '').ok, false);
    assert.equal(buildEmbedHtml({preset: 'design-discount', title: '', custom: '{bad'}, '').ok, false);
    assert.equal(readSettings('nothing', null), null);
    assert.equal(readSettings(null, '{'), null);
    assert.deepEqual(readSettings('design-discount', null),
        {preset: 'design-discount', title: '', readonly: false, custom: ''});
});

test('escaping', () => {
    assert.equal(escapeHtml('<a href="x">\'&'), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;');
});
