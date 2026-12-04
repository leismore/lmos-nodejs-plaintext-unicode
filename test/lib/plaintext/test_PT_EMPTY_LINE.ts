/**
 * Test PT_EMPTY_LINE.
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

import { PT_EMPTY_LINE } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_EMPTY_LINE() {

    test('Testing PlainTextUni Class - PT_EMPTY_LINE:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_EMPTY_LINE), CRLF,
                'Should return a CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_EMPTY_LINE, eol),
                    eol,
                    'Should return the specific EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE);

            assert.deepStrictEqual(
                pt.text, [['']],
                "Should return [['']]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE, 'LS');

            assert.deepStrictEqual(
                pt.text, [['']],
                "Should return [['']]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE, 'PS');

            assert.deepStrictEqual(
                pt.text, [[]],
                'Should return [[]]'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE);

            assert.strictEqual(
                String(pt), (LS + PS),
                'Should return LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    (eol + eol),
                    'Should return two specified EOL characters'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_EMPTY_LINE };
