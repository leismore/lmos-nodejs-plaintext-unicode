/**
 * Class PlainTextUni for handling plain text with Unicode support.
 */

import { PTUError } from './PTUError.js';
import { NonUnicodeEOL } from './NonUnicodeEOL.js';
import type { ParsedText } from './ParsedText.js';

import {
    UNICODE_LINE_SEPARATOR,
    UNICODE_PARAGRAPH_SEPARATOR,
    PLAINTEXT_LINE_BREAK,
    EOL_UNIX
} from './EOLs.js';

const ALL_NON_UNICODE_EOL = [ ... new Set( Object.values(NonUnicodeEOL) ) ];

class PlainTextUni {

    public text : ( ParsedText | null );  // Empty string => null

    /**
     * 
     * @param text  - The plain-text to be parsed.
     * @param nlfAs - Convert NLFs to Line-Separator (LS) or Paragraph-Separator (PS).
     * @throws {PTUError}
     *   2    not_string
     *   4    not_LS_or_PS
     */
    constructor(text: string, nlfAs: ('LS'|'PS') = 'LS') {

        // Declarations
        let paragraphs : string[]   = [];
        let lines      : string[]   = [];
        let final      : ParsedText = [];

        // Check inputs
        if (typeof text !== 'string') {
            throw new PTUError({
                code: '2',
                message: 'not_string'
            });
        }

        if (nlfAs !== 'LS' && nlfAs !== 'PS') {
            throw new PTUError({
                code: '4',
                message: 'not_LS_or_PS'
            });
        }

        // Empty string
        if (text === '') {
            this.text = null;
            return;
        }

        // Normalize NLFs
        text = PlainTextUni.normalizeEOL(text);

        if (nlfAs === 'PS') {
            text = text.replaceAll(PLAINTEXT_LINE_BREAK, UNICODE_PARAGRAPH_SEPARATOR);
        } else {
            text = text.replaceAll(PLAINTEXT_LINE_BREAK, UNICODE_LINE_SEPARATOR);
        }

        // Parse the text
        if (text.at(-1) === UNICODE_PARAGRAPH_SEPARATOR) {
            text = text.slice(0, -1);
        }

        if (text === '') {
            this.text = [[]];
            return;
        }

        paragraphs = text.split(UNICODE_PARAGRAPH_SEPARATOR);

        for (const paragraph of paragraphs) {

            if (paragraph === '') {
                final.push([]);
                continue;
            }

            lines = paragraph.split(UNICODE_LINE_SEPARATOR);
            
            if (lines.at(-1) === '') {
                lines.pop();
            }

            final.push(lines);
        }

        this.text = final;
    }

    /**
     * 
     * @param eol - The EOL character to use for the output string. LS & PS by default.
     * @throws {PTUError}
     *   3    invalid_EOL
     */
    public toString(eol?: NonUnicodeEOL): string {

        // Declarations
        let output = '';

        // Check inputs
        if ( eol !== undefined && !ALL_NON_UNICODE_EOL.includes(eol) )
        {
            throw new PTUError({
                code: '3',
                message: 'invalid_EOL'
            });
        }
        
        // Empty string
        if (this.text === null) {
            return '';
        }

        // Convert to string using Unicode EOL characters
        for (const paragraph of this.text) {

            if (paragraph.length === 0) {
                output += UNICODE_PARAGRAPH_SEPARATOR;
                continue;
            } else {
                const p:string = (
                    paragraph.join(UNICODE_LINE_SEPARATOR) +
                    UNICODE_LINE_SEPARATOR                 +
                    UNICODE_PARAGRAPH_SEPARATOR
                );
                output += p;
            }

        }

        // Unicode EOLs to the specified EOL, if provided
        if (eol !== undefined) {
            output = output.replaceAll(UNICODE_PARAGRAPH_SEPARATOR, eol);
            output = output.replaceAll(UNICODE_LINE_SEPARATOR, eol);
        }

        return output;
    }

    /**
     * Normalize end-of-line characters.
     * The Unicode EOL characters (LS and PS) will be preserved.
     * All non-Unicode EOL characters will be converted to the specified EOL.
     * The page-break character (FF) will also be preserved.
     * 
     * @throws {PTUError}
     *   2    not_string
     *   3    invalid_EOL
     */
    public static normalizeEOL(
        text : string,
        eol  : NonUnicodeEOL = NonUnicodeEOL.PT_LINE_BREAK
    ): string {

        let normalizedText: string;
        
        // Check inputs
        if (typeof text !== 'string') {
            throw new PTUError({
                code: '2',
                message: 'not_string'
            });
        }

        if ( !ALL_NON_UNICODE_EOL.includes(eol) ) {
            throw new PTUError({
                code: '3',
                message: 'invalid_EOL'
            });
        }

        // Normalize non-Unicode EOL characters
        normalizedText = text.replaceAll(PLAINTEXT_LINE_BREAK, EOL_UNIX);

        for (const nonUnicodeEOL of ALL_NON_UNICODE_EOL) {

            if ( nonUnicodeEOL !== PLAINTEXT_LINE_BREAK &&
                 nonUnicodeEOL !== EOL_UNIX
            ) {
                normalizedText = normalizedText.replaceAll(nonUnicodeEOL, EOL_UNIX);
            }

        }

        normalizedText = normalizedText.replaceAll(EOL_UNIX, eol);

        return normalizedText;

    }
}

export { PlainTextUni };
