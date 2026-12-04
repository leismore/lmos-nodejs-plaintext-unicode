/**
 * Test UNICODE_SINGLE_LS.
 */

import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    PlainTextUni,
    NonUnicodeEOL
} from '../../../src/index.js';

import { UNICODE_SINGLE_LS } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_UNICODE_SINGLE_LS() {

    test('Testing PlainTextUni Class - UNICODE_SINGLE_LS:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(UNICODE_SINGLE_LS), ('爱' + LS),
                'Should return 爱 + LS'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(UNICODE_SINGLE_LS, eol),
                    ('爱' + LS),
                    'Should return 爱 + LS'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_LS);

            assert.deepStrictEqual(
                pt.text,
                [['爱']],
                "Should return [['爱']]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_LS, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [['爱']],
                "Should return [['爱']]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_LS, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [['爱']],
                "Should return [['爱']]"
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_LS);

            assert.strictEqual(
                String(pt), ('爱' + LS + PS),
                'Should return 爱 + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_LS);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    ('爱' + eol + eol),
                    'Should return 爱 + two specified EOL characters'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_UNICODE_SINGLE_LS };
