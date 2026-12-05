/**
 * Case type definition
 */

import { ParsedText } from '../../../src/lib/ParsedText.js';

type Case = {
    name        : string;
    original    : string;
    normalized  : string;
    asLS        : ParsedText | null;
    asPS        : ParsedText | null;
    toString    : string;
};

export { Case };
