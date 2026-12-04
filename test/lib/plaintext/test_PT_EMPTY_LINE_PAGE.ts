/**
 * Test PT_EMPTY_LINE_PAGE.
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

import { PT_EMPTY_LINE_PAGE } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_EMPTY_LINE_PAGE() {

    test('Testing PlainTextUni Class - PT_EMPTY_LINE_PAGE:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_EMPTY_LINE_PAGE), (CRLF + FF),
                'Should return CRLF + FF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_EMPTY_LINE_PAGE, eol),
                    eol + FF,
                    'Should return EOL + FF'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE_PAGE);

            assert.deepStrictEqual(
                pt.text, [[ '', FF ]],
                "Should return [[ '', FF ]]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE_PAGE, 'LS');

            assert.deepStrictEqual(
                pt.text, [[ '', FF ]],
                "Should return [[ '', FF ]]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE_PAGE, 'PS');

            assert.deepStrictEqual(
                pt.text, [ [], [FF] ],
                'Should return [ [], [FF] ]'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE_PAGE);

            assert.strictEqual(
                String(pt), (LS + FF + LS + PS),
                'Should return LS + FF + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_EMPTY_LINE_PAGE);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    (eol + FF + eol + eol),
                    'Should return EOL + FF + EOL + EOL'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_EMPTY_LINE_PAGE };
