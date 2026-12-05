import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_UNIX                    as UNIX
} from '../../../src/lib/EOLs.js';

import type {
    ParsedText
} from '../../../src/lib/ParsedText.js';

/**
 * ============
 * UNIX_TYPICAL
 * ============
 */

// The original text
const UNIX_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + UNIX +
  'Page 1: Line 2 - 更多的文字。'                           + UNIX + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + UNIX +
  'Page 2: Line 2 - Continuation of the second page.'     + UNIX +
  'Page 2: Line 3 - Yet another line in the second page.' + UNIX
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_TYPICAL_NORMALIZED = (
  'Page 1: Line 1 - Some text here.'                      + CRLF +
  'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
  'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
  'Page 2: Line 3 - Yet another line in the second page.' + CRLF
);

// Parsed text: Non-Unicode-EOL as LS
const UNIX_TYPICAL_AS_LS: ParsedText = [

    [
        'Page 1: Line 1 - Some text here.',
        'Page 1: Line 2 - 更多的文字。',
        ( FF + 'Page 2: Line 1 - 这是第二页的开头。' ),
        'Page 2: Line 2 - Continuation of the second page.',
        'Page 2: Line 3 - Yet another line in the second page.'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_TYPICAL_AS_PS: ParsedText = [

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
const UNIX_TYPICAL_TOSTRING = (

    'Page 1: Line 1 - Some text here.'                      + LS +
    'Page 1: Line 2 - 更多的文字。'                           + LS +
    ( FF + 'Page 2: Line 1 - 这是第二页的开头。' )             + LS +
    'Page 2: Line 2 - Continuation of the second page.'     + LS +
    'Page 2: Line 3 - Yet another line in the second page.' + LS + PS

);


/**
 * =====================
 * UNIX_NOT_END_WITH_EOL
 * =====================
 * 
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */

// The original text
const UNIX_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + UNIX +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + UNIX +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + UNIX +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_NOT_END_WITH_EOL_NORMALIZED = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Parsed text: Non-Unicode-EOL as LS
const UNIX_NOT_END_WITH_EOL_AS_LS: ParsedText = [

    [
        'Line 1: Page 1 - 这是第一页的开头。',

        ( 'Line 2: Page 1 - More text here.' + FF +
          'Line 2: Page 2 - Still line 2 continues at the second page.' ),

        'Line 3: Page 2 - The start of line 3 on the second page.',

        'Line 4: Page 2 - 这是第二页的最后一行。'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_NOT_END_WITH_EOL_AS_PS: ParsedText = [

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
const UNIX_NOT_END_WITH_EOL_TOSTRING = (

    'Line 1: Page 1 - 这是第一页的开头。'                                    + LS +

    ( 'Line 2: Page 1 - More text here.' + FF +
          'Line 2: Page 2 - Still line 2 continues at the second page.' ) + LS +

    'Line 3: Page 2 - The start of line 3 on the second page.'            + LS +

    'Line 4: Page 2 - 这是第二页的最后一行。'                                 + LS + PS

);


/**
 * ===============
 * UNIX_EMPTY_LINE
 * ===============
 */

// The original text
const UNIX_EMPTY_LINE      = UNIX;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_EMPTY_LINE_NORMALIZED = CRLF;

// Parsed text: Non-Unicode-EOL as LS
const UNIX_EMPTY_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_EMPTY_LINE_AS_PS: ParsedText = [[]];

// toString: LS, PS, and FF
const UNIX_EMPTY_LINE_TOSTRING = LS + PS;


/**
 * ===============
 * UNIX_EMPTY_PAGE
 * ===============
 */

// The original text
const UNIX_EMPTY_PAGE      = FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_EMPTY_PAGE_NORMALIZED = FF;

// Parsed text: Non-Unicode-EOL as LS
const UNIX_EMPTY_PAGE_AS_LS: ParsedText = [[FF]];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_EMPTY_PAGE_AS_PS: ParsedText = UNIX_EMPTY_PAGE_AS_LS;

// toString: LS, PS, and FF
const UNIX_EMPTY_PAGE_TOSTRING = FF + LS + PS;


/**
 * ====================
 * UNIX_EMPTY_LINE_PAGE
 * ====================
 */

// The original text
const UNIX_EMPTY_LINE_PAGE = UNIX + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_EMPTY_LINE_PAGE_NORMALIZED = CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const UNIX_EMPTY_LINE_PAGE_AS_LS: ParsedText = [['', FF]];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_EMPTY_LINE_PAGE_AS_PS: ParsedText = [[], [FF]];

// toString: LS, PS, and FF
const UNIX_EMPTY_LINE_PAGE_TOSTRING = LS + FF + LS + PS;


/**
 * ===========
 * UNIX_SINGLE
 * ===========
 */

// The original text
const UNIX_SINGLE        = '礼';

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_SINGLE_NORMALIZED = '礼';

// Parsed text: Non-Unicode-EOL as LS
const UNIX_SINGLE_AS_LS: ParsedText = [['礼']];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_SINGLE_AS_PS: ParsedText = UNIX_SINGLE_AS_LS;

// toString: LS, PS, and FF
const UNIX_SINGLE_TOSTRING = '礼' + LS + PS;


/**
 * ===============
 * UNIX_SINGLE_EOL
 * ===============
 */

// The original text
const UNIX_SINGLE_EOL    = '礼' + UNIX;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_SINGLE_EOL_NORMALIZED = '礼' + CRLF;

// Parsed text: Non-Unicode-EOL as LS
const UNIX_SINGLE_EOL_AS_LS: ParsedText = [['礼']];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_SINGLE_EOL_AS_PS: ParsedText = [['礼']];

// toString: LS, PS, and FF
const UNIX_SINGLE_EOL_TOSTRING = '礼' + LS + PS;


/**
 * ==============
 * UNIX_SINGLE_FF
 * ==============
 */

// The original text
const UNIX_SINGLE_FF     = '礼' + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_SINGLE_FF_NORMALIZED = '礼' + FF;

// Parsed text: Non-Unicode-EOL as LS
const UNIX_SINGLE_FF_AS_LS: ParsedText = [['礼' + FF]];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_SINGLE_FF_AS_PS: ParsedText = UNIX_SINGLE_FF_AS_LS;

// toString: LS, PS, and FF
const UNIX_SINGLE_FF_TOSTRING = '礼' + FF + LS + PS;


/**
 * ==================
 * UNIX_SINGLE_EOL_FF
 * ==================
 */

// The original text
const UNIX_SINGLE_EOL_FF = '礼' + UNIX + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const UNIX_SINGLE_EOL_FF_NORMALIZED = '礼' + CRLF + FF;

// Parsed text: Non-Unicode-EOL as LS
const UNIX_SINGLE_EOL_FF_AS_LS: ParsedText = [['礼', FF]];

// Parsed text: Non-Unicode-EOL as PS
const UNIX_SINGLE_EOL_FF_AS_PS: ParsedText = [['礼'], [FF]];

// toString: LS, PS, and FF
const UNIX_SINGLE_EOL_FF_TOSTRING = '礼' + LS + FF + LS + PS;




export {

    UNIX_TYPICAL,
    UNIX_TYPICAL_NORMALIZED,
    UNIX_TYPICAL_AS_LS,
    UNIX_TYPICAL_AS_PS,
    UNIX_TYPICAL_TOSTRING,

    UNIX_NOT_END_WITH_EOL,
    UNIX_NOT_END_WITH_EOL_NORMALIZED,
    UNIX_NOT_END_WITH_EOL_AS_LS,
    UNIX_NOT_END_WITH_EOL_AS_PS,
    UNIX_NOT_END_WITH_EOL_TOSTRING,

    UNIX_EMPTY_LINE,
    UNIX_EMPTY_LINE_NORMALIZED,
    UNIX_EMPTY_LINE_AS_LS,
    UNIX_EMPTY_LINE_AS_PS,
    UNIX_EMPTY_LINE_TOSTRING,

    UNIX_EMPTY_PAGE,
    UNIX_EMPTY_PAGE_NORMALIZED,
    UNIX_EMPTY_PAGE_AS_LS,
    UNIX_EMPTY_PAGE_AS_PS,
    UNIX_EMPTY_PAGE_TOSTRING,

    UNIX_EMPTY_LINE_PAGE,
    UNIX_EMPTY_LINE_PAGE_NORMALIZED,
    UNIX_EMPTY_LINE_PAGE_AS_LS,
    UNIX_EMPTY_LINE_PAGE_AS_PS,
    UNIX_EMPTY_LINE_PAGE_TOSTRING,

    UNIX_SINGLE,
    UNIX_SINGLE_NORMALIZED,
    UNIX_SINGLE_AS_LS,
    UNIX_SINGLE_AS_PS,
    UNIX_SINGLE_TOSTRING,

    UNIX_SINGLE_EOL,
    UNIX_SINGLE_EOL_NORMALIZED,
    UNIX_SINGLE_EOL_AS_LS,
    UNIX_SINGLE_EOL_AS_PS,
    UNIX_SINGLE_EOL_TOSTRING,

    UNIX_SINGLE_FF,
    UNIX_SINGLE_FF_NORMALIZED,
    UNIX_SINGLE_FF_AS_LS,
    UNIX_SINGLE_FF_AS_PS,
    UNIX_SINGLE_FF_TOSTRING,

    UNIX_SINGLE_EOL_FF,
    UNIX_SINGLE_EOL_FF_NORMALIZED,
    UNIX_SINGLE_EOL_FF_AS_LS,
    UNIX_SINGLE_EOL_FF_AS_PS,
    UNIX_SINGLE_EOL_FF_TOSTRING

};
