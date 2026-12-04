/**
 * Test UNICODE_MIXED.
 */

import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_MAC_9EARLIER            as MAC9,
    EOL_MAC                     as MAC,
    EOL_UNIX                    as UNIX,
    EOL_WIN                     as WIN,
    EOL_EBCDIC                  as EBCDIC,
    PlainTextUni,
    NonUnicodeEOL
} from '../../../src/index.js';

import { UNICODE_MIXED } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_UNICODE_MIXED() {

    test('Testing PlainTextUni Class - UNICODE_MIXED:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(UNICODE_MIXED), (
    'Paragraph 1: Line 1 - Some text here.'                           + LS     +
    'Paragraph 1: Line 2 - 更多的文字。'                                + CRLF   + PS   +
    'Paragraph 2: Line 1 - 这是第二段的开头。'                           + FF     + CRLF +
    'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + CRLF   +
    'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + PS     +
    'Paragraph 3: Line 1 - The start of a new paragraph.'             + CRLF   +
    'Paragraph 3: Line 2 - Continuation of the third paragraph.'      + CRLF   +
    'Paragraph 3: Line 3 - The final line of the third paragraph.'    + CRLF   + PS   +
    'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'
                ),
                'Should return a string separated by LS, PS, and CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            const normalized:string = PlainTextUni.normalizeEOL(UNICODE_MIXED);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(UNICODE_MIXED, eol),
                    normalized.replaceAll(CRLF, eol),
                    'Should return a string separated by LS, PS, and a specific EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(UNICODE_MIXED);

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - Some text here.',
                        'Paragraph 1: Line 2 - 更多的文字。'
                    ],

                    [
                        'Paragraph 2: Line 1 - 这是第二段的开头。' + FF,
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - Yet another line in the second paragraph.'
                    ],

                    [
                        'Paragraph 3: Line 1 - The start of a new paragraph.',
                        'Paragraph 3: Line 2 - Continuation of the third paragraph.',
                        'Paragraph 3: Line 3 - The final line of the third paragraph.'
                    ],

                    [
                        'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(UNICODE_MIXED, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - Some text here.',
                        'Paragraph 1: Line 2 - 更多的文字。'
                    ],

                    [
                        'Paragraph 2: Line 1 - 这是第二段的开头。' + FF,
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - Yet another line in the second paragraph.'
                    ],

                    [
                        'Paragraph 3: Line 1 - The start of a new paragraph.',
                        'Paragraph 3: Line 2 - Continuation of the third paragraph.',
                        'Paragraph 3: Line 3 - The final line of the third paragraph.'
                    ],

                    [
                        'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(UNICODE_MIXED, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - Some text here.',
                        'Paragraph 1: Line 2 - 更多的文字。'
                    ],

                    [],

                    [
                        'Paragraph 2: Line 1 - 这是第二段的开头。' + FF
                    ],

                    [
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.'
                    ],

                    [
                        'Paragraph 2: Line 3 - Yet another line in the second paragraph.'
                    ],

                    [
                        'Paragraph 3: Line 1 - The start of a new paragraph.'
                    ],

                    [
                        'Paragraph 3: Line 2 - Continuation of the third paragraph.'
                    ],

                    [
                        'Paragraph 3: Line 3 - The final line of the third paragraph.'
                    ],

                    [],

                    [
                        'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'
                    ]
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(UNICODE_MIXED);

            assert.strictEqual(
                String(pt), (
    'Paragraph 1: Line 1 - Some text here.'                           + LS     +
    'Paragraph 1: Line 2 - 更多的文字。'                                + LS     + PS   +
    'Paragraph 2: Line 1 - 这是第二段的开头。'                           + FF     + LS   +
    'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS     +
    'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + LS     + PS   +
    'Paragraph 3: Line 1 - The start of a new paragraph.'             + LS     +
    'Paragraph 3: Line 2 - Continuation of the third paragraph.'      + LS     +
    'Paragraph 3: Line 3 - The final line of the third paragraph.'    + LS     + PS   +
    'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'       + LS     + PS
                ),
                'Should return a text separated by LS and PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(UNICODE_MIXED);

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

export { test_UNICODE_MIXED };
