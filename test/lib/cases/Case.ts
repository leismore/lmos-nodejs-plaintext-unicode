/**
 * Case type definition
 */

import type { ParsedText } from '../../../src/index.js';

type Case = {
    name        : string;
    original    : string;
    normalized  : string;
    asLS        : ParsedText | null;
    asPS        : ParsedText | null;
    toString    : string;
};

export type { Case };
