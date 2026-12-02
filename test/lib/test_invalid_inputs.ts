import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PlainTextUni,
    PTUError
} from '../../src/index.js';

function test_invalid_inputs() {

    test('Testing PlainTextUni Class - Invalid Inputs:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Invalid text', () => {

            assert.throws(() => {
                // @ts-expect-error
                PlainTextUni.normalizeEOL(123);
            }, PTUError, 'A PTUError should be thrown');

        });

        await t.test('normalizeEOL: Invalid EOL', () => {

            assert.throws(() => {
                // @ts-expect-error
                PlainTextUni.normalizeEOL('some text here', 'invalid');
            }, PTUError, 'A PTUError should be thrown');

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Invalid text', () => {

            assert.throws(() => {
                // @ts-expect-error
                new PlainTextUni(123);
            }, PTUError, 'A PTUError should be thrown');
            
        });

        await t.test('new PlainTextUni: Invalid nlfAs', () => {

            assert.throws(() => {
                // @ts-expect-error
                new PlainTextUni('some text here', 'invalid');
            }, PTUError, 'A PTUError should be thrown');

        });

        // toString
        await t.test('toString: Invalid EOL', () => {

            const pt = new PlainTextUni('some text here.');

            assert.throws(() => {
                // @ts-expect-error
                pt.toString('invalid');
            }, PTUError, 'A PTUError should be thrown');

        });

    });  // End of the top-level test.

}

export { test_invalid_inputs };
