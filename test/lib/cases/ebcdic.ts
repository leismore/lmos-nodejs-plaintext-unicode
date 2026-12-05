import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_EBCDIC                  as EBCDIC
} from '../../../src/lib/EOLs.js';

import type {
    ParsedText
} from '../../../src/lib/ParsedText.js';

/**
 * ==============
 * EBCDIC_TYPICAL
 * ==============
 */

// The original text
const EBCDIC_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + EBCDIC +
  'Page 1: Line 2 - 更多的文字。'                           + EBCDIC + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + EBCDIC +
  'Page 2: Line 2 - Continuation of the second page.'     + EBCDIC +
  'Page 2: Line 3 - Yet another line in the second page.' + EBCDIC
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_TYPICAL_NORMALIZED = (
  'Page 1: Line 1 - Some text here.'                      + CRLF +
  'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
  'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
  'Page 2: Line 3 - Yet another line in the second page.' + CRLF
);

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_TYPICAL_AS_LS: ParsedText = [
  
    [
        'Page 1: Line 1 - Some text here.',
        'Page 1: Line 2 - 更多的文字。',
        ( FF + 'Page 2: Line 1 - 这是第二页的开头。' ),
        'Page 2: Line 2 - Continuation of the second page.',
        'Page 2: Line 3 - Yet another line in the second page.'

    ]

];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_TYPICAL_AS_PS: ParsedText = [

    [
        'Page 1: Line 1 - Some text here.'
    ],

    [
        'Page 1: Line 2 - 更多的文字。'
    ],

    [
        ( FF + 'Page 2: Line 1 - 这是第二页的开头。' )
    ],

    [
        'Page 2: Line 2 - Continuation of the second page.'
    ],

    [
        'Page 2: Line 3 - Yet another line in the second page.'
    ]

];

// toString: LS, PS, and FF
const EBCDIC_TYPICAL_TOSTRING = (

    'Page 1: Line 1 - Some text here.'                      + LS +
    'Page 1: Line 2 - 更多的文字。'                           + LS +
    ( FF + 'Page 2: Line 1 - 这是第二页的开头。' )             + LS +
    'Page 2: Line 2 - Continuation of the second page.'     + LS +
    'Page 2: Line 3 - Yet another line in the second page.' + LS + PS

);


/**
 * =======================
 * EBCDIC_NOT_END_WITH_EOL
 * =======================
 * 
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */

// The original text
const EBCDIC_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + EBCDIC +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + EBCDIC +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + EBCDIC +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_NOT_END_WITH_EOL_NORMALIZED = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_NOT_END_WITH_EOL_AS_LS: ParsedText = [
  [
    'Line 1: Page 1 - 这是第一页的开头。',

    ( 'Line 2: Page 1 - More text here.' + FF +
      'Line 2: Page 2 - Still line 2 continues at the second page.' ),

    'Line 3: Page 2 - The start of line 3 on the second page.',
    'Line 4: Page 2 - 这是第二页的最后一行。'
  ]
];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_NOT_END_WITH_EOL_AS_PS: ParsedText = [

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

];

// toString: LS, PS, and FF
const EBCDIC_NOT_END_WITH_EOL_TOSTRING = (

    'Line 1: Page 1 - 这是第一页的开头。'                                + LS +

    ( 'Line 2: Page 1 - More text here.' + FF +
      'Line 2: Page 2 - Still line 2 continues at the second page.' ) + LS +

    'Line 3: Page 2 - The start of line 3 on the second page.'        + LS +
    'Line 4: Page 2 - 这是第二页的最后一行。'                             + LS + PS

);


/**
 * =================
 * EBCDIC_EMPTY_LINE
 * =================
 */

// The original text
const EBCDIC_EMPTY_LINE      = EBCDIC;

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_EMPTY_LINE_NORMALIZED = CRLF;

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_EMPTY_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_EMPTY_LINE_AS_PS: ParsedText = [[]];

// toString: LS, PS, and FF
const EBCDIC_EMPTY_LINE_TOSTRING = LS + PS;


/**
 * =================
 * EBCDIC_EMPTY_PAGE
 * =================
 */

// The original text
const EBCDIC_EMPTY_PAGE      = FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_EMPTY_PAGE_NORMALIZED = FF;

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_EMPTY_PAGE_AS_LS: ParsedText = [[FF]];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_EMPTY_PAGE_AS_PS: ParsedText = EBCDIC_EMPTY_PAGE_AS_LS;

// toString: LS, PS, and FF
const EBCDIC_EMPTY_PAGE_TOSTRING = FF + LS + PS;


/**
 * ======================
 * EBCDIC_EMPTY_LINE_PAGE
 * ======================
 */

// The original text
const EBCDIC_EMPTY_LINE_PAGE = EBCDIC + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_EMPTY_LINE_PAGE_NORMALIZED = CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_EMPTY_LINE_PAGE_AS_LS: ParsedText = [['', FF]];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_EMPTY_LINE_PAGE_AS_PS: ParsedText = [[], [FF]];

// toString: LS, PS, and FF
const EBCDIC_EMPTY_LINE_PAGE_TOSTRING = LS + FF + LS + PS;


/**
 * =============
 * EBCDIC_SINGLE
 * =============
 */

// The original text
const EBCDIC_SINGLE        = '智';

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_SINGLE_NORMALIZED = '智';

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_SINGLE_AS_LS: ParsedText = [['智']];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_SINGLE_AS_PS: ParsedText = EBCDIC_SINGLE_AS_LS;

// toString: LS, PS, and FF
const EBCDIC_SINGLE_TOSTRING = '智' + LS + PS;


/**
 * =================
 * EBCDIC_SINGLE_EOL
 * =================
 */

// The original text
const EBCDIC_SINGLE_EOL    = '智' + EBCDIC;

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_SINGLE_EOL_NORMALIZED = '智' + CRLF;

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_SINGLE_EOL_AS_LS: ParsedText = [['智']];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_SINGLE_EOL_AS_PS: ParsedText = [['智']];

// toString: LS, PS, and FF
const EBCDIC_SINGLE_EOL_TOSTRING = '智' + LS + PS;


/**
 * ================
 * EBCDIC_SINGLE_FF
 * ================
 */

// The original text
const EBCDIC_SINGLE_FF     = '智' + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_SINGLE_FF_NORMALIZED = '智' + FF;

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_SINGLE_FF_AS_LS: ParsedText = [['智' + FF]];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_SINGLE_FF_AS_PS: ParsedText = EBCDIC_SINGLE_FF_AS_LS;

// toString: LS, PS, and FF
const EBCDIC_SINGLE_FF_TOSTRING = '智' + FF + LS + PS;


/**
 * ====================
 * EBCDIC_SINGLE_EOL_FF
 * ====================
 */

// The original text
const EBCDIC_SINGLE_EOL_FF = '智' + EBCDIC + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const EBCDIC_SINGLE_EOL_FF_NORMALIZED = '智' + CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const EBCDIC_SINGLE_EOL_FF_AS_LS: ParsedText = [['智', FF]];

// Parsed text: Non-Unicode-EOL as PS
const EBCDIC_SINGLE_EOL_FF_AS_PS: ParsedText = [['智'], [FF]];

// toString: LS, PS, and FF
const EBCDIC_SINGLE_EOL_FF_TOSTRING = '智' + LS + FF + LS + PS;




export {

    EBCDIC_TYPICAL,
    EBCDIC_TYPICAL_NORMALIZED,
    EBCDIC_TYPICAL_AS_LS,
    EBCDIC_TYPICAL_AS_PS,
    EBCDIC_TYPICAL_TOSTRING,

    EBCDIC_NOT_END_WITH_EOL,
    EBCDIC_NOT_END_WITH_EOL_NORMALIZED,
    EBCDIC_NOT_END_WITH_EOL_AS_LS,
    EBCDIC_NOT_END_WITH_EOL_AS_PS,
    EBCDIC_NOT_END_WITH_EOL_TOSTRING,

    EBCDIC_EMPTY_LINE,
    EBCDIC_EMPTY_LINE_NORMALIZED,
    EBCDIC_EMPTY_LINE_AS_LS,
    EBCDIC_EMPTY_LINE_AS_PS,
    EBCDIC_EMPTY_LINE_TOSTRING,

    EBCDIC_EMPTY_PAGE,
    EBCDIC_EMPTY_PAGE_NORMALIZED,
    EBCDIC_EMPTY_PAGE_AS_LS,
    EBCDIC_EMPTY_PAGE_AS_PS,
    EBCDIC_EMPTY_PAGE_TOSTRING,

    EBCDIC_EMPTY_LINE_PAGE,
    EBCDIC_EMPTY_LINE_PAGE_NORMALIZED,
    EBCDIC_EMPTY_LINE_PAGE_AS_LS,
    EBCDIC_EMPTY_LINE_PAGE_AS_PS,
    EBCDIC_EMPTY_LINE_PAGE_TOSTRING,

    EBCDIC_SINGLE,
    EBCDIC_SINGLE_NORMALIZED,
    EBCDIC_SINGLE_AS_LS,
    EBCDIC_SINGLE_AS_PS,
    EBCDIC_SINGLE_TOSTRING,

    EBCDIC_SINGLE_EOL,
    EBCDIC_SINGLE_EOL_NORMALIZED,
    EBCDIC_SINGLE_EOL_AS_LS,
    EBCDIC_SINGLE_EOL_AS_PS,
    EBCDIC_SINGLE_EOL_TOSTRING,

    EBCDIC_SINGLE_FF,
    EBCDIC_SINGLE_FF_NORMALIZED,
    EBCDIC_SINGLE_FF_AS_LS,
    EBCDIC_SINGLE_FF_AS_PS,
    EBCDIC_SINGLE_FF_TOSTRING,

    EBCDIC_SINGLE_EOL_FF,
    EBCDIC_SINGLE_EOL_FF_NORMALIZED,
    EBCDIC_SINGLE_EOL_FF_AS_LS,
    EBCDIC_SINGLE_EOL_FF_AS_PS,
    EBCDIC_SINGLE_EOL_FF_TOSTRING

};
