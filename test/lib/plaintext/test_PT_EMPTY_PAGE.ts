/**
 * Test PT_EMPTY_PAGE.
 */

import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    PlainTextUni,
    NonUnicodeEOL
} from '../../../src/index.js';

import { PT_EMPTY_PAGE } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_EMPTY_PAGE() {

    test('Testing PlainTextUni Class - PT_EMPTY_PAGE:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_EMPTY_PAGE), FF,
                'Should return a FF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_EMPTY_PAGE, eol),
                    FF,
                    'Should return a FF'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_EMPTY_PAGE);

            assert.deepStrictEqual(
                pt.text, [[FF]],
                "Should return [[FF]]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_EMPTY_PAGE, 'LS');

            assert.deepStrictEqual(
                pt.text, [[FF]],
                "Should return [[FF]]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_EMPTY_PAGE, 'PS');

            assert.deepStrictEqual(
                pt.text, [[FF]],
                'Should return [[FF]]'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_EMPTY_PAGE);

            assert.strictEqual(
                String(pt), (FF + LS + PS),
                'Should return FF + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_EMPTY_PAGE);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    (FF + eol + eol),
                    'Should return FF + EOL + EOL'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_EMPTY_PAGE };
