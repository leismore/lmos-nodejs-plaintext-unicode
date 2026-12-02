import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PlainTextUni,
    NonUnicodeEOL
} from '../../src/index.js';

import { EMPTY_STRING } from './cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_empty_string() {

    test('Testing PlainTextUni Class - Empty String:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(EMPTY_STRING), '',
                'Expected to return an empty string'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(EMPTY_STRING, eol), '',
                    'Expected to return an empty string'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(EMPTY_STRING);

            assert.strictEqual(
                pt.text, null,
                'The internal text should be null'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(EMPTY_STRING, 'LS');

            assert.strictEqual(
                pt.text, null,
                'The internal text should be null'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(EMPTY_STRING, 'PS');

            assert.strictEqual(
                pt.text, null,
                'The internal text should be null'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(EMPTY_STRING);

            assert.strictEqual(
                String(pt), '',
                'Expected to return an empty string'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(EMPTY_STRING);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol), '',
                    'Expected to return an empty string'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_empty_string };
