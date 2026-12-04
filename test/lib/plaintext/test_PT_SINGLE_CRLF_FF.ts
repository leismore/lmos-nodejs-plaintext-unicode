/**
 * Test PT_SINGLE_CRLF_FF.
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

import { PT_SINGLE_CRLF_FF } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_SINGLE_CRLF_FF() {

    test('Testing PlainTextUni Class - PT_SINGLE_CRLF_FF:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_SINGLE_CRLF_FF), ('义' + CRLF + FF),
                'Should return 义 + CRLF + FF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_SINGLE_CRLF_FF, eol),
                    '义' + eol + FF,
                    'Should return 义 + EOL + FF'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF_FF);

            assert.deepStrictEqual(
                pt.text, [['义', FF]],
                "Should return [['义', FF]]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF_FF, 'LS');

            assert.deepStrictEqual(
                pt.text, [['义', FF]],
                "Should return [['义', FF]]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF_FF, 'PS');

            assert.deepStrictEqual(
                pt.text, [['义'], [FF]],
                "Should return [['义'], [FF]]"
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF_FF);

            assert.strictEqual(
                String(pt), ('义' + LS + FF + LS + PS),
                'Should return 义 + LS + FF + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_SINGLE_CRLF_FF);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    ('义' + eol + FF + eol + eol),
                    'Should return 义 + EOL + FF + EOL + EOL'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_SINGLE_CRLF_FF };
