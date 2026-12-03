/**
 * Test Unicode cases.
 */

import assert                   from 'node:assert/strict';
import test                     from 'node:test';

import {
    PLAINTEXT_LINE_BREAK as CRLF,
    UNICODE_LINE_SEPARATOR as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    PlainTextUni,
    NonUnicodeEOL
} from '../../src/index.js';

import {
    UNICODE_TYPICAL,
    UNICODE_NOT_END_WITH_LSPS,
    UNICODE_EMPTY_PARAGRAPH,
    UNICODE_EMPTY_LINE,
    UNICODE_EMPTY_PARAGRAPH_LINE,
    UNICODE_SINGLE,
    UNICODE_SINGLE_LS,
    UNICODE_SINGLE_PS,
    UNICODE_SINGLE_LSPS,
    UNICODE_MIXED
} from './cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_unicode() {

    test('Testing PlainTextUni Class - UNICODE_TYPICAL:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(UNICODE_TYPICAL), (
            'Paragraph 1: Line 1 - Some text here.'                           + LS +
            'Paragraph 1: Line 2 - 更多的文字。'                                + LS + PS +
            'Paragraph 2: Line 1 - 这是第二段的开头。'                           + LS +
            'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
            'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + LS + PS
                ),
                'Should return a string separated by LS, PS, and CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            const normalized:string = PlainTextUni.normalizeEOL(UNICODE_TYPICAL);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(UNICODE_TYPICAL, eol),
                    normalized.replaceAll(CRLF, eol),
                    'Should return a string separated by LS, PS, and a specific EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(UNICODE_TYPICAL);

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - Some text here.',
                        'Paragraph 1: Line 2 - 更多的文字。',
                        ''
                    ],
                    [
                        'Paragraph 2: Line 1 - 这是第二段的开头。',
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - Yet another line in the second paragraph.',
                        ''
                    ],
                    []
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(UNICODE_TYPICAL, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - Some text here.',
                        'Paragraph 1: Line 2 - 更多的文字。',
                        ''
                    ],
                    [
                        'Paragraph 2: Line 1 - 这是第二段的开头。',
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - Yet another line in the second paragraph.',
                        ''
                    ],
                    []
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(UNICODE_TYPICAL, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - Some text here.',
                        'Paragraph 1: Line 2 - 更多的文字。',
                        ''
                    ],
                    [
                        'Paragraph 2: Line 1 - 这是第二段的开头。',
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - Yet another line in the second paragraph.',
                        ''
                    ],
                    []
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(UNICODE_TYPICAL);

            assert.strictEqual(
                String(pt), (
            'Paragraph 1: Line 1 - Some text here.'                           + LS +
            'Paragraph 1: Line 2 - 更多的文字。'                                + LS + PS +
            'Paragraph 2: Line 1 - 这是第二段的开头。'                           + LS +
            'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
            'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + LS + PS
                ),
                'Should return a text separated by LS and PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(UNICODE_TYPICAL);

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

export { test_unicode };
