import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PlainTextUni,
    PTUError,
    NonUnicodeEOL
} from '../../src/index.js';

import { EMPTY_STRING } from './cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_empty_string() {

    test('Testing PlainTextUni Class - Empty String:', async (t) => {

        // PlainTextUni.normalizeEOL
        await t.test('PlainTextUni.normalizeEOL: Invalid text', () => {
            assert.throws(() => {
                // @ts-expect-error
                PlainTextUni.normalizeEOL(123);
            }, PTUError, 'A PTUError should be thrown');
        });

        await t.test('PlainTextUni.normalizeEOL: Invalid EOL', () => {
            assert.throws(() => {
                // @ts-expect-error
                PlainTextUni.normalizeEOL(EMPTY_STRING, 'invalid');
            }, PTUError, 'A PTUError should be thrown');
        });

        await t.test('PlainTextUni.normalizeEOL: Empty string', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(EMPTY_STRING), '',
                'Expected to return an empty string'
            );

            for (const eol of ALL_NON_UNICODE_EOL) {
                assert.strictEqual(
                    PlainTextUni.normalizeEOL(EMPTY_STRING, eol), '',
                    'Expected to return an empty string'
                );
            }

        });

        // Creating PlainTextUni instance
        await t.test('New PlainTextUni: Invalid text', () => {

            assert.throws(() => {
                // @ts-expect-error
                new PlainTextUni(123);
            }, PTUError, 'A PTUError should be thrown');
            
        });

        await t.test('New PlainTextUni: Invalid nlfAs', () => {

            assert.throws(() => {
                // @ts-expect-error
                new PlainTextUni(EMPTY_STRING, 'invalid');
            }, PTUError, 'A PTUError should be thrown');

        });

        await t.test('New PlainTextUni: Empty string', () => {

            let pt: PlainTextUni;

            pt = new PlainTextUni(EMPTY_STRING);
            assert.strictEqual(
                pt.text, null,
                'The internal text should be null'
            );

            pt = new PlainTextUni(EMPTY_STRING, 'LS');
            assert.strictEqual(
                pt.text, null,
                'The internal text should be null'
            );

            pt = new PlainTextUni(EMPTY_STRING, 'PS');
            assert.strictEqual(
                pt.text, null,
                'The internal text should be null'
            );

        });

        // toString
        await t.test('toString: Invalid EOL', () => {

            const pt = new PlainTextUni(EMPTY_STRING);

            assert.throws(() => {
                // @ts-expect-error
                pt.toString('invalid');
            }, PTUError, 'A PTUError should be thrown');

        });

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
