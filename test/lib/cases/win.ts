import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_WIN                     as WIN
} from '../../../src/lib/EOLs.js';

import type {
    ParsedText
} from '../../../src/lib/ParsedText.js';

/**
 * ===========
 * WIN_TYPICAL
 * ===========
 */

// The original text
const WIN_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + WIN +
  'Page 1: Line 2 - 更多的文字。'                           + WIN + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + WIN +
  'Page 2: Line 2 - Continuation of the second page.'     + WIN +
  'Page 2: Line 3 - Yet another line in the second page.' + WIN
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_TYPICAL_NORMALIZED = (
  'Page 1: Line 1 - Some text here.'                      + CRLF +
  'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
  'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
  'Page 2: Line 3 - Yet another line in the second page.' + CRLF
);

// Parsed text: Non-Unicode-EOL as LS
const WIN_TYPICAL_AS_LS: ParsedText = [

    [
        'Page 1: Line 1 - Some text here.',
        'Page 1: Line 2 - 更多的文字。',
        ( FF + 'Page 2: Line 1 - 这是第二页的开头。' ),
        'Page 2: Line 2 - Continuation of the second page.',
        'Page 2: Line 3 - Yet another line in the second page.'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const WIN_TYPICAL_AS_PS: ParsedText = [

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
const WIN_TYPICAL_TOSTRING = (
    'Page 1: Line 1 - Some text here.'                      + LS +
    'Page 1: Line 2 - 更多的文字。'                           + LS +
    ( FF + 'Page 2: Line 1 - 这是第二页的开头。' )             + LS +
    'Page 2: Line 2 - Continuation of the second page.'     + LS +
    'Page 2: Line 3 - Yet another line in the second page.' + LS + PS
);


/**
 * ====================
 * WIN_NOT_END_WITH_EOL
 * ====================
 * 
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */

// The original text
const WIN_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + WIN +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + WIN +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + WIN +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_NOT_END_WITH_EOL_NORMALIZED = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Parsed text: Non-Unicode-EOL as LS
const WIN_NOT_END_WITH_EOL_AS_LS: ParsedText = [
    [
        'Line 1: Page 1 - 这是第一页的开头。',

        ( 'Line 2: Page 1 - More text here.' + FF +
          'Line 2: Page 2 - Still line 2 continues at the second page.' ),
        
        'Line 3: Page 2 - The start of line 3 on the second page.',
        'Line 4: Page 2 - 这是第二页的最后一行。'
    ]
];

// Parsed text: Non-Unicode-EOL as PS
const WIN_NOT_END_WITH_EOL_AS_PS: ParsedText = [
    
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
const WIN_NOT_END_WITH_EOL_TOSTRING = (
    'Line 1: Page 1 - 这是第一页的开头。'                                + LS +

    ( 'Line 2: Page 1 - More text here.' + FF +
      'Line 2: Page 2 - Still line 2 continues at the second page.' ) + LS +

    'Line 3: Page 2 - The start of line 3 on the second page.'        + LS +
    'Line 4: Page 2 - 这是第二页的最后一行。'                             + LS + PS
);


/**
 * ==============
 * WIN_EMPTY_LINE
 * ==============
 */

// The original text
const WIN_EMPTY_LINE      = WIN;

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_EMPTY_LINE_NORMALIZED = CRLF;

// Parsed text: Non-Unicode-EOL as LS
const WIN_EMPTY_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const WIN_EMPTY_LINE_AS_PS: ParsedText = [[]];

// toString: LS, PS, and FF
const WIN_EMPTY_LINE_TOSTRING = LS + PS;


/**
 * ==============
 * WIN_EMPTY_PAGE
 * ==============
 */

// The original text
const WIN_EMPTY_PAGE      = FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_EMPTY_PAGE_NORMALIZED = FF;

// Parsed text: Non-Unicode-EOL as LS
const WIN_EMPTY_PAGE_AS_LS: ParsedText = [[FF]];

// Parsed text: Non-Unicode-EOL as PS
const WIN_EMPTY_PAGE_AS_PS: ParsedText = WIN_EMPTY_PAGE_AS_LS;

// toString: LS, PS, and FF
const WIN_EMPTY_PAGE_TOSTRING = FF + LS + PS;


/**
 * ===================
 * WIN_EMPTY_LINE_PAGE
 * ===================
 */

// The original text
const WIN_EMPTY_LINE_PAGE = WIN + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_EMPTY_LINE_PAGE_NORMALIZED = CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const WIN_EMPTY_LINE_PAGE_AS_LS: ParsedText = [['', FF]];

// Parsed text: Non-Unicode-EOL as PS
const WIN_EMPTY_LINE_PAGE_AS_PS: ParsedText = [[], [FF]];

// toString: LS, PS, and FF
const WIN_EMPTY_LINE_PAGE_TOSTRING = LS + FF + LS + PS;


/**
 * ==========
 * WIN_SINGLE
 * ==========
 */

// The original text
const WIN_SINGLE        = '信';

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_SINGLE_NORMALIZED = '信';

// Parsed text: Non-Unicode-EOL as LS
const WIN_SINGLE_AS_LS: ParsedText = [['信']];

// Parsed text: Non-Unicode-EOL as PS
const WIN_SINGLE_AS_PS: ParsedText = WIN_SINGLE_AS_LS;

// toString: LS, PS, and FF
const WIN_SINGLE_TOSTRING = '信' + LS + PS;


/**
 * ==============
 * WIN_SINGLE_EOL
 * ==============
 */

// The original text
const WIN_SINGLE_EOL    = '信' + WIN;

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_SINGLE_EOL_NORMALIZED = '信' + CRLF;

// Parsed text: Non-Unicode-EOL as LS
const WIN_SINGLE_EOL_AS_LS: ParsedText = [['信']];

// Parsed text: Non-Unicode-EOL as PS
const WIN_SINGLE_EOL_AS_PS: ParsedText = [['信']];

// toString: LS, PS, and FF
const WIN_SINGLE_EOL_TOSTRING = '信' + LS + PS;


/**
 * =============
 * WIN_SINGLE_FF
 * =============
 */

// The original text
const WIN_SINGLE_FF     = '信' + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_SINGLE_FF_NORMALIZED = '信' + FF;

// Parsed text: Non-Unicode-EOL as LS
const WIN_SINGLE_FF_AS_LS: ParsedText = [['信' + FF]];

// Parsed text: Non-Unicode-EOL as PS
const WIN_SINGLE_FF_AS_PS: ParsedText = WIN_SINGLE_FF_AS_LS;

// toString: LS, PS, and FF
const WIN_SINGLE_FF_TOSTRING = '信' + FF + LS + PS;


/**
 * =================
 * WIN_SINGLE_EOL_FF
 * =================
 */

// The original text
const WIN_SINGLE_EOL_FF = '信' + WIN + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const WIN_SINGLE_EOL_FF_NORMALIZED = '信' + CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const WIN_SINGLE_EOL_FF_AS_LS: ParsedText = [['信', FF]];

// Parsed text: Non-Unicode-EOL as PS
const WIN_SINGLE_EOL_FF_AS_PS: ParsedText = [['信'], [FF]];

// toString: LS, PS, and FF
const WIN_SINGLE_EOL_FF_TOSTRING = '信' + LS + FF + LS + PS;




export {

    WIN_TYPICAL,
    WIN_TYPICAL_NORMALIZED,
    WIN_TYPICAL_AS_LS,
    WIN_TYPICAL_AS_PS,
    WIN_TYPICAL_TOSTRING,

    WIN_NOT_END_WITH_EOL,
    WIN_NOT_END_WITH_EOL_NORMALIZED,
    WIN_NOT_END_WITH_EOL_AS_LS,
    WIN_NOT_END_WITH_EOL_AS_PS,
    WIN_NOT_END_WITH_EOL_TOSTRING,

    WIN_EMPTY_LINE,
    WIN_EMPTY_LINE_NORMALIZED,
    WIN_EMPTY_LINE_AS_LS,
    WIN_EMPTY_LINE_AS_PS,
    WIN_EMPTY_LINE_TOSTRING,

    WIN_EMPTY_PAGE,
    WIN_EMPTY_PAGE_NORMALIZED,
    WIN_EMPTY_PAGE_AS_LS,
    WIN_EMPTY_PAGE_AS_PS,
    WIN_EMPTY_PAGE_TOSTRING,

    WIN_EMPTY_LINE_PAGE,
    WIN_EMPTY_LINE_PAGE_NORMALIZED,
    WIN_EMPTY_LINE_PAGE_AS_LS,
    WIN_EMPTY_LINE_PAGE_AS_PS,
    WIN_EMPTY_LINE_PAGE_TOSTRING,

    WIN_SINGLE,
    WIN_SINGLE_NORMALIZED,
    WIN_SINGLE_AS_LS,
    WIN_SINGLE_AS_PS,
    WIN_SINGLE_TOSTRING,

    WIN_SINGLE_EOL,
    WIN_SINGLE_EOL_NORMALIZED,
    WIN_SINGLE_EOL_AS_LS,
    WIN_SINGLE_EOL_AS_PS,
    WIN_SINGLE_EOL_TOSTRING,

    WIN_SINGLE_FF,
    WIN_SINGLE_FF_NORMALIZED,
    WIN_SINGLE_FF_AS_LS,
    WIN_SINGLE_FF_AS_PS,
    WIN_SINGLE_FF_TOSTRING,

    WIN_SINGLE_EOL_FF,
    WIN_SINGLE_EOL_FF_NORMALIZED,
    WIN_SINGLE_EOL_FF_AS_LS,
    WIN_SINGLE_EOL_FF_AS_PS,
    WIN_SINGLE_EOL_FF_TOSTRING

};
