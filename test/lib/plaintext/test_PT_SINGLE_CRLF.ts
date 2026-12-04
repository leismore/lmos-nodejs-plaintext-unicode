/**
 * Test PT_SINGLE_CRLF.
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

import { PT_SINGLE_CRLF } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_SINGLE_CRLF() {

    test('Testing PlainTextUni Class - PT_SINGLE_CRLF:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_SINGLE_CRLF), ('义' + CRLF),
                'Should return 义 + CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_SINGLE_CRLF, eol),
                    '义' + eol,
                    'Should return 义 + EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF);

            assert.deepStrictEqual(
                pt.text, [['义']],
                "Should return [['义']]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF, 'LS');

            assert.deepStrictEqual(
                pt.text, [['义']],
                "Should return [['义']]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF, 'PS');

            assert.deepStrictEqual(
                pt.text, [['义']],
                "Should return [['义']]"
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF);

            assert.strictEqual(
                String(pt), ('义' + LS + PS),
                'Should return 义 + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    ('义' + eol + eol),
                    'Should return 义 + EOL + EOL'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_SINGLE_CRLF };
