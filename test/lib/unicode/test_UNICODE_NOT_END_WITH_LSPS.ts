/**
 * Test UNICODE_NOT_END_WITH_LSPS.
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

import { UNICODE_NOT_END_WITH_LSPS } from '../cases.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

function test_UNICODE_NOT_END_WITH_LSPS() {

    test('Testing PlainTextUni Class - UNICODE_NOT_END_WITH_LSPS:', async (t) => {

        // normalizeEOL
        await t.test('normalizeEOL: Default EOL', () => {

            assert.strictEqual(
                PlainTextUni.normalizeEOL(UNICODE_NOT_END_WITH_LSPS), (
            'Paragraph 1: Line 1 - 这是第一段的开头。'                           + LS +
            'Paragraph 1: Line 2 - More text here.'                           + PS +
            'Paragraph 2: Line 1 - Another paragraph starts here.'            + LS +
            'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
            'Paragraph 2: Line 3 - 这是第二段的最后一行。'
                ),
                'Should return a string separated by LS, PS, and CRLF'
            );

        });

        await t.test('normalizeEOL: Specific EOL', () => {

            const normalized:string = PlainTextUni.normalizeEOL(UNICODE_NOT_END_WITH_LSPS);

            for (const eol of ALL_NON_UNICODE_EOL) {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(UNICODE_NOT_END_WITH_LSPS, eol),
                    normalized.replaceAll(CRLF, eol),
                    'Should return a string separated by LS, PS, and a specific EOL'
                );

            }

        });

        // new PlainTextUni
        await t.test('new PlainTextUni: Default nlfAs', () => {

            const pt = new PlainTextUni(UNICODE_NOT_END_WITH_LSPS);

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - 这是第一段的开头。',
                        'Paragraph 1: Line 2 - More text here.',
                        ''
                    ],
                    [
                        'Paragraph 2: Line 1 - Another paragraph starts here.',
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - 这是第二段的最后一行。',
                        ''
                    ],
                    []
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As LS', () => {

            const pt = new PlainTextUni(UNICODE_NOT_END_WITH_LSPS, 'LS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - 这是第一段的开头。',
                        'Paragraph 1: Line 2 - More text here.',
                        ''
                    ],
                    [
                        'Paragraph 2: Line 1 - Another paragraph starts here.',
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - 这是第二段的最后一行。',
                        ''
                    ],
                    []
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        await t.test('new PlainTextUni: As PS', () => {

            const pt = new PlainTextUni(UNICODE_NOT_END_WITH_LSPS, 'PS');

            assert.deepStrictEqual(
                pt.text,
                [
                    [
                        'Paragraph 1: Line 1 - 这是第一段的开头。',
                        'Paragraph 1: Line 2 - More text here.',
                        ''
                    ],
                    [
                        'Paragraph 2: Line 1 - Another paragraph starts here.',
                        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
                        'Paragraph 2: Line 3 - 这是第二段的最后一行。',
                        ''
                    ],
                    []
                ],
                'Should parse the text into an array of paragraphs and lines'
            );

        });

        // toString
        await t.test('toString: Default EOL', () => {

            const pt = new PlainTextUni(UNICODE_NOT_END_WITH_LSPS);

            assert.strictEqual(
                String(pt), (
            'Paragraph 1: Line 1 - 这是第一段的开头。'                           + LS +
            'Paragraph 1: Line 2 - More text here.'                           + LS + PS +
            'Paragraph 2: Line 1 - Another paragraph starts here.'            + LS +
            'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
            'Paragraph 2: Line 3 - 这是第二段的最后一行。'                        + LS + PS
                ),
                'Should return a text separated by LS and PS'
            );

        });

        await t.test('toString: Specific EOL', () => {

            const pt = new PlainTextUni(UNICODE_NOT_END_WITH_LSPS);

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

export { test_UNICODE_NOT_END_WITH_LSPS };
