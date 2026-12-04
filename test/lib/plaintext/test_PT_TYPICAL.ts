/**
 * Test PT_TYPICAL.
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

import { PT_TYPICAL } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_TYPICAL() {

    test('Testing PlainTextUni Class - PT_TYPICAL:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_TYPICAL), (
    'Page 1: Line 1 - Some text here.'                      + CRLF +
    'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
    'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
    'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
    'Page 2: Line 3 - Yet another line in the second page.' + CRLF
                ),
                'Should return a string separated by LS, PS, and CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            const normalized:string = PlainTextUni.normalizeEOL(PT_TYPICAL);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_TYPICAL, eol),
                    normalized.replaceAll(CRLF, eol),
                    'Should return a string separated by LS, PS, and a specific EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_TYPICAL);

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Page 1: Line 1 - Some text here.',
                        'Page 1: Line 2 - 更多的文字。',
                        FF + 'Page 2: Line 1 - 这是第二页的开头。',
                        'Page 2: Line 2 - Continuation of the second page.',
                        'Page 2: Line 3 - Yet another line in the second page.'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_TYPICAL, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Page 1: Line 1 - Some text here.',
                        'Page 1: Line 2 - 更多的文字。',
                        FF + 'Page 2: Line 1 - 这是第二页的开头。',
                        'Page 2: Line 2 - Continuation of the second page.',
                        'Page 2: Line 3 - Yet another line in the second page.'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_TYPICAL, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Page 1: Line 1 - Some text here.'
                    ],

                    [
                        'Page 1: Line 2 - 更多的文字。'
                    ],

                    [
                        FF + 'Page 2: Line 1 - 这是第二页的开头。'
                    ],

                    [
                        'Page 2: Line 2 - Continuation of the second page.'
                    ],

                    [
                        'Page 2: Line 3 - Yet another line in the second page.'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_TYPICAL);

            assert.strictEqual(
                String(pt), (
    'Page 1: Line 1 - Some text here.'                      + LS +
    'Page 1: Line 2 - 更多的文字。'                           + LS + FF +
    'Page 2: Line 1 - 这是第二页的开头。'                      + LS +
    'Page 2: Line 2 - Continuation of the second page.'     + LS +
    'Page 2: Line 3 - Yet another line in the second page.' + LS + PS
                ),
                'Should return a text separated by LS and PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_TYPICAL);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    pt.toString(eol),
                    String(pt).replaceAll(LS, eol).replaceAll(PS, eol),
                    'Should return a text separated by the specified EOL'
                );
                
            }

        });

    });  // End of the top-level test.
}

export { test_PT_TYPICAL };
