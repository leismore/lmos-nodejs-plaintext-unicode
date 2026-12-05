/**
 * PTUTester class is a utility for testing PlainTextUni class.
 */

import assert                          from 'node:assert/strict';
import test                            from 'node:test';

import {
    PlainTextUni,
    NonUnicodeEOL,
    PLAINTEXT_LINE_BREAK        as CRLF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS
} from '../../src/index.js';

import type { Case }                   from './cases/index.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

class PTUTester {

    protected readonly case: Case;

    constructor(testCase: Case) {
        this.case = testCase;
    }

    public testAll(): void {
        this.testNormalizeEOL();
        this.testConstructor();
        this.testToString();
    }

    public testNormalizeEOL(): void {

        test(`PlainTextUni.normalizeEOL - ${this.case.name}`, async (t) => {

            // Default EOL
            await t.test('Default EOL', () => {

                assert.strictEqual(
                    PlainTextUni.normalizeEOL(this.case.original),
                    this.case.normalized,
                    'Should return a string separated by LS, PS, and CRLF'
                );

            });

            // Specific EOL
            await t.test('Specific EOL', () => {

                for (const eol of ALL_NON_UNICODE_EOL) {

                    assert.strictEqual(
                        PlainTextUni.normalizeEOL(this.case.original, eol),
                        this.case.normalized.replaceAll(CRLF, eol),
                        'Should return a string separated by LS, PS, and a specific EOL'
                    );

                }
            });
            
        }); // End of the top-level test.

    }

    public testConstructor(): void {

        test(`PlainTextUni.constructor - ${this.case.name}`, async (t) => {

            // Default nlfAs
            await t.test('Default nlfAs', () => {

                const pt = new PlainTextUni(this.case.original);

                assert.deepStrictEqual(
                    pt.text,
                    this.case.asLS,
                    'Should parse the text into an array of paragraphs and lines'
                );

            });

            // nlfAs = LS
            await t.test('nlfAs = LS', () => {

                const pt = new PlainTextUni(this.case.original, 'LS');

                assert.deepStrictEqual(
                    pt.text,
                    this.case.asLS,
                    'Should parse the text into an array of paragraphs and lines'
                );

            });

            // nlfAs = PS
            await t.test('nlfAs = PS', () => {

                const pt = new PlainTextUni(this.case.original, 'PS');

                assert.deepStrictEqual(
                    pt.text,
                    this.case.asPS,
                    'Should parse the text into an array of paragraphs and lines'
                );

            });

        }); // End of the top-level test.
    }

    public testToString(): void {

        test(`PlainTextUni.toString - ${this.case.name}`, async (t) => {

            // Default EOL
            await t.test('Default EOL', () => {

                const pt = new PlainTextUni(this.case.original);

                assert.strictEqual(
                    pt.toString(),
                    this.case.toString,
                    'Should return a text separated by LS and PS'
                );

            });

            // Specific EOL
            await t.test('Specific EOL', () => {

                for (const eol of ALL_NON_UNICODE_EOL) {

                    const pt = new PlainTextUni(this.case.original);

                    assert.strictEqual(
                        pt.toString(eol),
                        this.case.toString.replaceAll(LS, eol).replaceAll(PS, eol),
                        'Should return a text separated by the specified EOL'
                    );

                }
            });

        }); // End of the top-level test.

    }
}

export { PTUTester };
