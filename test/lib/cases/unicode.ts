import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_MAC_9EARLIER            as MAC9,
    EOL_MAC                     as MAC,
    EOL_UNIX                    as UNIX,
    EOL_WIN                     as WIN,
    EOL_EBCDIC                  as EBCDIC
} from '../../../src/lib/EOLs.js';

import type {
    ParsedText
} from '../../../src/lib/ParsedText.js';

/**
 * ===============
 * UNICODE_TYPICAL
 * ===============
 */

// The original text
const UNICODE_TYPICAL = (
  'Paragraph 1: Line 1 - Some text here.'                           + LS +
  'Paragraph 1: Line 2 - 更多的文字。'                                + LS + PS +
  'Paragraph 2: Line 1 - 这是第二段的开头。'                           + LS +
  'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
  'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + LS + PS
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_TYPICAL_NORMALIZED = UNICODE_TYPICAL;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_TYPICAL_AS_LS: ParsedText = [

    [
        'Paragraph 1: Line 1 - Some text here.',
        'Paragraph 1: Line 2 - 更多的文字。'
    ],

    [
        'Paragraph 2: Line 1 - 这是第二段的开头。',
        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
        'Paragraph 2: Line 3 - Yet another line in the second paragraph.'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_TYPICAL_AS_PS: ParsedText = UNICODE_TYPICAL_AS_LS;

// toString: LS, PS, and FF
const UNICODE_TYPICAL_TOSTRING = UNICODE_TYPICAL;


/**
 * =========================
 * UNICODE_NOT_END_WITH_LSPS
 * =========================
 * 
 * The last paragraph does not end with PS
 * and the last line does not end with LS.
 */

// The original text
const UNICODE_NOT_END_WITH_LSPS = (
    'Paragraph 1: Line 1 - 这是第一段的开头。'                           + LS +
    'Paragraph 1: Line 2 - More text here.'                           + PS +
    'Paragraph 2: Line 1 - Another paragraph starts here.'            + LS +
    'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
    'Paragraph 2: Line 3 - 这是第二段的最后一行。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_NOT_END_WITH_LSPS_NORMALIZED = UNICODE_NOT_END_WITH_LSPS;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_NOT_END_WITH_LSPS_AS_LS: ParsedText = [

    [
        'Paragraph 1: Line 1 - 这是第一段的开头。',
        'Paragraph 1: Line 2 - More text here.'
    ],

    [
        'Paragraph 2: Line 1 - Another paragraph starts here.',
        'Paragraph 2: Line 2 - Continuation of the second paragraph.',
        'Paragraph 2: Line 3 - 这是第二段的最后一行。'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_NOT_END_WITH_LSPS_AS_PS: ParsedText = UNICODE_NOT_END_WITH_LSPS_AS_LS;

// toString: LS, PS, and FF
const UNICODE_NOT_END_WITH_LSPS_TOSTRING = (
    'Paragraph 1: Line 1 - 这是第一段的开头。'                       + LS +
    'Paragraph 1: Line 2 - More text here.'                       + LS + PS +
    'Paragraph 2: Line 1 - Another paragraph starts here.'        + LS +
    'Paragraph 2: Line 2 - Continuation of the second paragraph.' + LS +
    'Paragraph 2: Line 3 - 这是第二段的最后一行。'                    + LS + PS
);


/**
 * =======================
 * UNICODE_EMPTY_PARAGRAPH
 * =======================
 */

// The original text
const UNICODE_EMPTY_PARAGRAPH      = PS;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_EMPTY_PARAGRAPH_NORMALIZED = UNICODE_EMPTY_PARAGRAPH;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_EMPTY_PARAGRAPH_AS_LS: ParsedText = [[]];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_EMPTY_PARAGRAPH_AS_PS: ParsedText = UNICODE_EMPTY_PARAGRAPH_AS_LS;

// toString: LS, PS, and FF
const UNICODE_EMPTY_PARAGRAPH_TOSTRING = PS;


/**
 * ==================
 * UNICODE_EMPTY_LINE
 * ==================
 */

// The original text
const UNICODE_EMPTY_LINE           = LS;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_EMPTY_LINE_NORMALIZED = UNICODE_EMPTY_LINE;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_EMPTY_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_EMPTY_LINE_AS_PS: ParsedText = UNICODE_EMPTY_LINE_AS_LS;

// toString: LS, PS, and FF
const UNICODE_EMPTY_LINE_TOSTRING = LS + PS;


/**
 * ============================
 * UNICODE_EMPTY_PARAGRAPH_LINE
 * ============================
 */

// The original text
const UNICODE_EMPTY_PARAGRAPH_LINE = LS + PS;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_EMPTY_PARAGRAPH_LINE_NORMALIZED = UNICODE_EMPTY_PARAGRAPH_LINE;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_EMPTY_PARAGRAPH_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_EMPTY_PARAGRAPH_LINE_AS_PS: ParsedText = UNICODE_EMPTY_PARAGRAPH_LINE_AS_LS;

// toString: LS, PS, and FF
const UNICODE_EMPTY_PARAGRAPH_LINE_TOSTRING = LS + PS;


/**
 * ==============
 * UNICODE_SINGLE
 * ==============
 */

// The original text
const UNICODE_SINGLE            = '爱';

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_SINGLE_NORMALIZED = UNICODE_SINGLE;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_SINGLE_AS_LS: ParsedText = [['爱']];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_SINGLE_AS_PS: ParsedText = UNICODE_SINGLE_AS_LS;

// toString: LS, PS, and FF
const UNICODE_SINGLE_TOSTRING = '爱' + LS + PS;


/**
 * =================
 * UNICODE_SINGLE_LS
 * =================
 */

// The original text
const UNICODE_SINGLE_LS         = '爱' + LS;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_SINGLE_LS_NORMALIZED = UNICODE_SINGLE_LS;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_SINGLE_LS_AS_LS: ParsedText = [['爱']];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_SINGLE_LS_AS_PS: ParsedText = UNICODE_SINGLE_LS_AS_LS;

// toString: LS, PS, and FF
const UNICODE_SINGLE_LS_TOSTRING = '爱' + LS + PS;


/**
 * =================
 * UNICODE_SINGLE_PS
 * =================
 */

// The original text
const UNICODE_SINGLE_PS         = '爱' + PS;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_SINGLE_PS_NORMALIZED = UNICODE_SINGLE_PS;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_SINGLE_PS_AS_LS: ParsedText = [['爱']];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_SINGLE_PS_AS_PS: ParsedText = UNICODE_SINGLE_PS_AS_LS;

// toString: LS, PS, and FF
const UNICODE_SINGLE_PS_TOSTRING = '爱' + LS + PS;


/**
 * ===================
 * UNICODE_SINGLE_LSPS
 * ===================
 */

// The original text
const UNICODE_SINGLE_LSPS       = '爱' + LS + PS;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_SINGLE_LSPS_NORMALIZED = UNICODE_SINGLE_LSPS;

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_SINGLE_LSPS_AS_LS: ParsedText = [['爱']];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_SINGLE_LSPS_AS_PS: ParsedText = UNICODE_SINGLE_LSPS_AS_LS;

// toString: LS, PS, and FF
const UNICODE_SINGLE_LSPS_TOSTRING = '爱' + LS + PS;


/**
 * =============
 * UNICODE_MIXED
 * =============
 * 
 * Mixed with other EOLs
 */

// The original text
const UNICODE_MIXED = (
  'Paragraph 1: Line 1 - Some text here.'                           + LS     +
  'Paragraph 1: Line 2 - 更多的文字。'                                + CRLF   + PS   +
  'Paragraph 2: Line 1 - 这是第二段的开头。'                           + FF     + UNIX +
  'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + MAC9   +
  'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + PS     +
  'Paragraph 3: Line 1 - The start of a new paragraph.'             + WIN    +
  'Paragraph 3: Line 2 - Continuation of the third paragraph.'      + MAC    +
  'Paragraph 3: Line 3 - The final line of the third paragraph.'    + EBCDIC + PS   +
  'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNICODE_MIXED_NORMALIZED = (
  'Paragraph 1: Line 1 - Some text here.'                           + LS     +
  'Paragraph 1: Line 2 - 更多的文字。'                                + CRLF   + PS   +
  'Paragraph 2: Line 1 - 这是第二段的开头。'                           + FF     + CRLF +
  'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + CRLF   +
  'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + PS     +
  'Paragraph 3: Line 1 - The start of a new paragraph.'             + CRLF   +
  'Paragraph 3: Line 2 - Continuation of the third paragraph.'      + CRLF   +
  'Paragraph 3: Line 3 - The final line of the third paragraph.'    + CRLF   + PS   +
  'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'
);

// Parsed text: Non-Unicode-EOL as LS
const UNICODE_MIXED_AS_LS: ParsedText = [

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

];

// Parsed text: Non-Unicode-EOL as PS
const UNICODE_MIXED_AS_PS: ParsedText = [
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
];

// toString: LS, PS, and FF
const UNICODE_MIXED_TOSTRING = (
    'Paragraph 1: Line 1 - Some text here.'                           + LS     +
    'Paragraph 1: Line 2 - 更多的文字。'                                + LS     + PS   +
    'Paragraph 2: Line 1 - 这是第二段的开头。'                           + FF     + LS   +
    'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS     +
    'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + LS     + PS   +
    'Paragraph 3: Line 1 - The start of a new paragraph.'             + LS     +
    'Paragraph 3: Line 2 - Continuation of the third paragraph.'      + LS     +
    'Paragraph 3: Line 3 - The final line of the third paragraph.'    + LS     + PS   +
    'Paragraph 4: Line 1 - 新的段落，既没有行结束符也没有段落结束符。'       + LS     + PS
);




export {
    UNICODE_TYPICAL,
    UNICODE_TYPICAL_NORMALIZED,
    UNICODE_TYPICAL_AS_LS,
    UNICODE_TYPICAL_AS_PS,
    UNICODE_TYPICAL_TOSTRING,

    UNICODE_NOT_END_WITH_LSPS,
    UNICODE_NOT_END_WITH_LSPS_NORMALIZED,
    UNICODE_NOT_END_WITH_LSPS_AS_LS,
    UNICODE_NOT_END_WITH_LSPS_AS_PS,
    UNICODE_NOT_END_WITH_LSPS_TOSTRING,

    UNICODE_EMPTY_PARAGRAPH,
    UNICODE_EMPTY_PARAGRAPH_NORMALIZED,
    UNICODE_EMPTY_PARAGRAPH_AS_LS,
    UNICODE_EMPTY_PARAGRAPH_AS_PS,
    UNICODE_EMPTY_PARAGRAPH_TOSTRING,

    UNICODE_EMPTY_LINE,
    UNICODE_EMPTY_LINE_NORMALIZED,
    UNICODE_EMPTY_LINE_AS_LS,
    UNICODE_EMPTY_LINE_AS_PS,
    UNICODE_EMPTY_LINE_TOSTRING,

    UNICODE_EMPTY_PARAGRAPH_LINE,
    UNICODE_EMPTY_PARAGRAPH_LINE_NORMALIZED,
    UNICODE_EMPTY_PARAGRAPH_LINE_AS_LS,
    UNICODE_EMPTY_PARAGRAPH_LINE_AS_PS,
    UNICODE_EMPTY_PARAGRAPH_LINE_TOSTRING,

    UNICODE_SINGLE,
    UNICODE_SINGLE_NORMALIZED,
    UNICODE_SINGLE_AS_LS,
    UNICODE_SINGLE_AS_PS,
    UNICODE_SINGLE_TOSTRING,

    UNICODE_SINGLE_LS,
    UNICODE_SINGLE_LS_NORMALIZED,
    UNICODE_SINGLE_LS_AS_LS,
    UNICODE_SINGLE_LS_AS_PS,
    UNICODE_SINGLE_LS_TOSTRING,

    UNICODE_SINGLE_PS,
    UNICODE_SINGLE_PS_NORMALIZED,
    UNICODE_SINGLE_PS_AS_LS,
    UNICODE_SINGLE_PS_AS_PS,
    UNICODE_SINGLE_PS_TOSTRING,

    UNICODE_SINGLE_LSPS,
    UNICODE_SINGLE_LSPS_NORMALIZED,
    UNICODE_SINGLE_LSPS_AS_LS,
    UNICODE_SINGLE_LSPS_AS_PS,
    UNICODE_SINGLE_LSPS_TOSTRING,

    UNICODE_MIXED,
    UNICODE_MIXED_NORMALIZED,
    UNICODE_MIXED_AS_LS,
    UNICODE_MIXED_AS_PS,
    UNICODE_MIXED_TOSTRING

};
