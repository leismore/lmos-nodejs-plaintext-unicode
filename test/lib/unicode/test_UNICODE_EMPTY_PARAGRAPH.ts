/**
 * Test UNICODE_EMPTY_PARAGRAPH.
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

import { UNICODE_EMPTY_PARAGRAPH } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_UNICODE_EMPTY_PARAGRAPH() {

    test('Testing PlainTextUni Class - UNICODE_EMPTY_PARAGRAPH:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(UNICODE_EMPTY_PARAGRAPH), PS,
                'Should return a PS character'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            const normalized:string = PlainTextUni.normalizeEOL(UNICODE_EMPTY_PARAGRAPH);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(UNICODE_EMPTY_PARAGRAPH, eol),
                    normalized.replaceAll(CRLF, eol),
                    'Should return a PS character'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(UNICODE_EMPTY_PARAGRAPH);

            assert.deepStrictEqual(
                pt.text,
                [
                    [],
                    []
                ],
                'Should return [ [],[] ]'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(UNICODE_EMPTY_PARAGRAPH, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [],
                    []
                ],
                'Should return [ [],[] ]'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(UNICODE_EMPTY_PARAGRAPH, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [],
                    []
                ],
                'Should return [ [],[] ]'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(UNICODE_EMPTY_PARAGRAPH);

            assert.strictEqual(
                String(pt), PS,
                'Should return a PS character'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(UNICODE_EMPTY_PARAGRAPH);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    eol,
                    'Should return the specified EOL character'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_UNICODE_EMPTY_PARAGRAPH };
