/**
 * Test UNICODE_SINGLE_PS.
 */

import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    PlainTextUni,
    NonUnicodeEOL
} from '../../../src/index.js';

import { UNICODE_SINGLE_PS } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_UNICODE_SINGLE_PS() {

    test('Testing PlainTextUni Class - UNICODE_SINGLE_PS:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(UNICODE_SINGLE_PS), ('爱' + PS),
                'Should return 爱 + PS'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(UNICODE_SINGLE_PS, eol),
                    ('爱' + PS),
                    'Should return 爱 + PS'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_PS);

            assert.deepStrictEqual(
                pt.text,
                [['爱']],
                "Should return [['爱']]"
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_PS, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [['爱']],
                "Should return [['爱']]"
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_PS, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [['爱']],
                "Should return [['爱']]"
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_PS);

            assert.strictEqual(
                String(pt), ('爱' + LS + PS),
                'Should return 爱 + LS + PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(UNICODE_SINGLE_PS);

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

export { test_UNICODE_SINGLE_PS };
