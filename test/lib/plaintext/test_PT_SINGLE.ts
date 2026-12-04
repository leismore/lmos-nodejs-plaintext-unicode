/**
 * Test PT_SINGLE.
 */

import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    PlainTextUni,
    NonUnicodeEOL
} from '../../../src/index.js';

import { PT_SINGLE } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_SINGLE() {

    test('Testing PlainTextUni Class - PT_SINGLE:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_SINGLE), '义',
                'Should return 义'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_SINGLE, eol),
                    '义',
                    'Should return 义'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_SINGLE);

            assert.deepStrictEqual(
                pt.text, [['义']],
                "Should return [['义']]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_SINGLE, 'LS');

            assert.deepStrictEqual(
                pt.text, [['义']],
                "Should return [['义']]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_SINGLE, 'PS');

            assert.deepStrictEqual(
                pt.text, [['义']],
                "Should return [['义']]"
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_SINGLE);

            assert.strictEqual(
                String(pt), ('义' + LS + PS),
                'Should return 义 + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_SINGLE);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    ('义' + eol + eol),
                    'Should return 义 + eol + eol'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_SINGLE };
