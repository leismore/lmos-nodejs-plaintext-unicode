/**
 * Test PT_NOT_END_WITH_CRLF.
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

import { PT_NOT_END_WITH_CRLF } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_PT_NOT_END_WITH_CRLF() {

    test('Testing PlainTextUni Class - PT_NOT_END_WITH_CRLF:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(PT_NOT_END_WITH_CRLF), (
    'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
    'Line 2: Page 1 - More text here.'                            + FF   +
    'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
    'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
    'Line 4: Page 2 - 这是第二页的最后一行。'
                ),
                'Should return a string separated by LS, PS, and CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            const normalized:string = PlainTextUni.normalizeEOL(PT_NOT_END_WITH_CRLF);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(PT_NOT_END_WITH_CRLF, eol),
                    normalized.replaceAll(CRLF, eol),
                    'Should return a string separated by LS, PS, and a specific EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(PT_NOT_END_WITH_CRLF);

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Line 1: Page 1 - 这是第一页的开头。',

                        ( 'Line 2: Page 1 - More text here.' + FF +
                          'Line 2: Page 2 - Still line 2 continues at the second page.' ),
                        
                        'Line 3: Page 2 - The start of line 3 on the second page.',
                        'Line 4: Page 2 - 这是第二页的最后一行。'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(PT_NOT_END_WITH_CRLF, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Line 1: Page 1 - 这是第一页的开头。',

                        ( 'Line 2: Page 1 - More text here.' + FF +
                          'Line 2: Page 2 - Still line 2 continues at the second page.' ),
                        
                        'Line 3: Page 2 - The start of line 3 on the second page.',
                        'Line 4: Page 2 - 这是第二页的最后一行。'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(PT_NOT_END_WITH_CRLF, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Line 1: Page 1 - 这是第一页的开头。'
                    ],

                    [
                        ( 'Line 2: Page 1 - More text here.' + FF +
                          'Line 2: Page 2 - Still line 2 continues at the second page.' )
                    ],

                    [
                        'Line 3: Page 2 - The start of line 3 on the second page.'
                    ],

                    [
                        'Line 4: Page 2 - 这是第二页的最后一行。'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(PT_NOT_END_WITH_CRLF);

            assert.strictEqual(
                String(pt), (
    'Line 1: Page 1 - 这是第一页的开头。'                            + LS +
    'Line 2: Page 1 - More text here.'                            + FF +
    'Line 2: Page 2 - Still line 2 continues at the second page.' + LS +
    'Line 3: Page 2 - The start of line 3 on the second page.'    + LS +
    'Line 4: Page 2 - 这是第二页的最后一行。'                         + LS + PS
                ),
                'Should return a text separated by LS and PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(PT_NOT_END_WITH_CRLF);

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

export { test_PT_NOT_END_WITH_CRLF };
