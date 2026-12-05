import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_MAC                     as MAC
} from '../../../src/lib/EOLs.js';

import type {
    ParsedText
} from '../../../src/lib/ParsedText.js';

/**
 * ===========
 * MAC_TYPICAL
 * ===========
 */

// The original text
const MAC_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + MAC +
  'Page 1: Line 2 - 更多的文字。'                           + MAC + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + MAC +
  'Page 2: Line 2 - Continuation of the second page.'     + MAC +
  'Page 2: Line 3 - Yet another line in the second page.' + MAC
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_TYPICAL_NORMALIZED = (
  'Page 1: Line 1 - Some text here.'                      + CRLF +
  'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
  'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
  'Page 2: Line 3 - Yet another line in the second page.' + CRLF
);

// Parsed text: Non-Unicode-EOL as LS
const MAC_TYPICAL_AS_LS: ParsedText = [

    [
        'Page 1: Line 1 - Some text here.',
        'Page 1: Line 2 - 更多的文字。',
        ( FF + 'Page 2: Line 1 - 这是第二页的开头。' ),
        'Page 2: Line 2 - Continuation of the second page.',
        'Page 2: Line 3 - Yet another line in the second page.'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const MAC_TYPICAL_AS_PS: ParsedText = [

    [
        'Page 1: Line 1 - Some text here.'
    ],

    [
        'Page 1: Line 2 - 更多的文字。'
    ],

    [
        FF + 'Page 2: Line 1 - 这是第二页的开头。'
    ],

    [
        'Page 2: Line 2 - Continuation of the second page.'
    ],

    [
        'Page 2: Line 3 - Yet another line in the second page.'
    ]

];

// toString: LS, PS, and FF
const MAC_TYPICAL_TOSTRING = (

    'Page 1: Line 1 - Some text here.' + LS +
    'Page 1: Line 2 - 更多的文字。' + LS +
    ( FF + 'Page 2: Line 1 - 这是第二页的开头。' ) + LS +
    'Page 2: Line 2 - Continuation of the second page.' + LS +
    'Page 2: Line 3 - Yet another line in the second page.' + LS + PS

);


/**
 * ====================
 * MAC_NOT_END_WITH_EOL
 * ====================
 * 
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */

// The original text
const MAC_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + MAC +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + MAC +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + MAC +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_NOT_END_WITH_EOL_NORMALIZED = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
  'Line 4: Page 2 - 这是第二页的最后一行。' 
);

// Parsed text: Non-Unicode-EOL as LS
const MAC_NOT_END_WITH_EOL_AS_LS: ParsedText = [

    [
        'Line 1: Page 1 - 这是第一页的开头。',

        ( 'Line 2: Page 1 - More text here.' + FF +
          'Line 2: Page 2 - Still line 2 continues at the second page.' ),

        'Line 3: Page 2 - The start of line 3 on the second page.',
        'Line 4: Page 2 - 这是第二页的最后一行。'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const MAC_NOT_END_WITH_EOL_AS_PS: ParsedText = [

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
const MAC_NOT_END_WITH_EOL_TOSTRING = (

    'Line 1: Page 1 - 这是第一页的开头。'                                    + LS +

    ( 'Line 2: Page 1 - More text here.' + FF +
          'Line 2: Page 2 - Still line 2 continues at the second page.' ) + LS +

    'Line 3: Page 2 - The start of line 3 on the second page.'            + LS +

    'Line 4: Page 2 - 这是第二页的最后一行。'                                 + LS + PS

);


/**
 * ==============
 * MAC_EMPTY_LINE
 * ==============
 */

// The original text
const MAC_EMPTY_LINE      = MAC;

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_EMPTY_LINE_NORMALIZED = CRLF;

// Parsed text: Non-Unicode-EOL as LS
const MAC_EMPTY_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const MAC_EMPTY_LINE_AS_PS: ParsedText = [[]];

// toString: LS, PS, and FF
const MAC_EMPTY_LINE_TOSTRING = LS + PS;


/**
 * ==============
 * MAC_EMPTY_PAGE
 * ==============
 */

// The original text
const MAC_EMPTY_PAGE      = FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_EMPTY_PAGE_NORMALIZED = FF;

// Parsed text: Non-Unicode-EOL as LS
const MAC_EMPTY_PAGE_AS_LS: ParsedText = [[FF]];

// Parsed text: Non-Unicode-EOL as PS
const MAC_EMPTY_PAGE_AS_PS: ParsedText = MAC_EMPTY_PAGE_AS_LS;

// toString: LS, PS, and FF
const MAC_EMPTY_PAGE_TOSTRING = FF + LS + PS;


/**
 * ===================
 * MAC_EMPTY_LINE_PAGE
 * ===================
 */

// The original text
const MAC_EMPTY_LINE_PAGE = MAC + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_EMPTY_LINE_PAGE_NORMALIZED = CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const MAC_EMPTY_LINE_PAGE_AS_LS: ParsedText = [['', FF]];

// Parsed text: Non-Unicode-EOL as PS
const MAC_EMPTY_LINE_PAGE_AS_PS: ParsedText = [[], [FF]];

// toString: LS, PS, and FF
const MAC_EMPTY_LINE_PAGE_TOSTRING = LS + FF + LS + PS;


/**
 * ==========
 * MAC_SINGLE
 * ==========
 */

// The original text
const MAC_SINGLE        = '仁';

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_SINGLE_NORMALIZED = '仁';

// Parsed text: Non-Unicode-EOL as LS
const MAC_SINGLE_AS_LS: ParsedText = [['仁']];

// Parsed text: Non-Unicode-EOL as PS
const MAC_SINGLE_AS_PS: ParsedText = MAC_SINGLE_AS_LS;

// toString: LS, PS, and FF
const MAC_SINGLE_TOSTRING = '仁' + LS + PS;


/**
 * ==============
 * MAC_SINGLE_EOL
 * ==============
 */

// The original text
const MAC_SINGLE_EOL    = '仁' + MAC;

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_SINGLE_EOL_NORMALIZED = '仁' + CRLF;

// Parsed text: Non-Unicode-EOL as LS
const MAC_SINGLE_EOL_AS_LS: ParsedText = [['仁']];

// Parsed text: Non-Unicode-EOL as PS
const MAC_SINGLE_EOL_AS_PS: ParsedText = [['仁']];

// toString: LS, PS, and FF
const MAC_SINGLE_EOL_TOSTRING = '仁' + LS + PS;


/**
 * =============
 * MAC_SINGLE_FF
 * =============
 */

// The original text
const MAC_SINGLE_FF     = '仁' + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_SINGLE_FF_NORMALIZED = '仁' + FF;

// Parsed text: Non-Unicode-EOL as LS
const MAC_SINGLE_FF_AS_LS: ParsedText = [['仁' + FF]];

// Parsed text: Non-Unicode-EOL as PS
const MAC_SINGLE_FF_AS_PS: ParsedText = MAC_SINGLE_FF_AS_LS;

// toString: LS, PS, and FF
const MAC_SINGLE_FF_TOSTRING = '仁' + FF + LS + PS;


/**
 * =================
 * MAC_SINGLE_EOL_FF
 * =================
 */

// The original text
const MAC_SINGLE_EOL_FF = '仁' + MAC + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const MAC_SINGLE_EOL_FF_NORMALIZED = '仁' + CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const MAC_SINGLE_EOL_FF_AS_LS: ParsedText = [['仁', FF]];

// Parsed text: Non-Unicode-EOL as PS
const MAC_SINGLE_EOL_FF_AS_PS: ParsedText = [['仁'], [FF]];

// toString: LS, PS, and FF
const MAC_SINGLE_EOL_FF_TOSTRING = '仁' + LS + FF + LS + PS;




export {
    MAC_TYPICAL,
    MAC_TYPICAL_NORMALIZED,
    MAC_TYPICAL_AS_LS,
    MAC_TYPICAL_AS_PS,
    MAC_TYPICAL_TOSTRING,

    MAC_NOT_END_WITH_EOL,
    MAC_NOT_END_WITH_EOL_NORMALIZED,
    MAC_NOT_END_WITH_EOL_AS_LS,
    MAC_NOT_END_WITH_EOL_AS_PS,
    MAC_NOT_END_WITH_EOL_TOSTRING,

    MAC_EMPTY_LINE,
    MAC_EMPTY_LINE_NORMALIZED,
    MAC_EMPTY_LINE_AS_LS,
    MAC_EMPTY_LINE_AS_PS,
    MAC_EMPTY_LINE_TOSTRING,

    MAC_EMPTY_PAGE,
    MAC_EMPTY_PAGE_NORMALIZED,
    MAC_EMPTY_PAGE_AS_LS,
    MAC_EMPTY_PAGE_AS_PS,
    MAC_EMPTY_PAGE_TOSTRING,

    MAC_EMPTY_LINE_PAGE,
    MAC_EMPTY_LINE_PAGE_NORMALIZED,
    MAC_EMPTY_LINE_PAGE_AS_LS,
    MAC_EMPTY_LINE_PAGE_AS_PS,
    MAC_EMPTY_LINE_PAGE_TOSTRING,

    MAC_SINGLE,
    MAC_SINGLE_NORMALIZED,
    MAC_SINGLE_AS_LS,
    MAC_SINGLE_AS_PS,
    MAC_SINGLE_TOSTRING,

    MAC_SINGLE_EOL,
    MAC_SINGLE_EOL_NORMALIZED,
    MAC_SINGLE_EOL_AS_LS,
    MAC_SINGLE_EOL_AS_PS,
    MAC_SINGLE_EOL_TOSTRING,

    MAC_SINGLE_FF,
    MAC_SINGLE_FF_NORMALIZED,
    MAC_SINGLE_FF_AS_LS,
    MAC_SINGLE_FF_AS_PS,
    MAC_SINGLE_FF_TOSTRING,

    MAC_SINGLE_EOL_FF,
    MAC_SINGLE_EOL_FF_NORMALIZED,
    MAC_SINGLE_EOL_FF_AS_LS,
    MAC_SINGLE_EOL_FF_AS_PS,
    MAC_SINGLE_EOL_FF_TOSTRING
};
