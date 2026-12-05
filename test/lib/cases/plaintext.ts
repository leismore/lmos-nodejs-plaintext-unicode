import {
    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS
} from '../../../src/lib/EOLs.js';

import type {
    ParsedText
} from '../../../src/lib/ParsedText.js';

/**
 * ==========
 * PT_TYPICAL
 * ==========
 */

// The original text
const PT_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + CRLF +
  'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
  'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
  'Page 2: Line 3 - Yet another line in the second page.' + CRLF
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_TYPICAL_NORMALIZED = PT_TYPICAL;

// Parsed text: Non-Unicode-EOL as LS
const PT_TYPICAL_AS_LS: ParsedText = [

    [
        'Page 1: Line 1 - Some text here.',
        'Page 1: Line 2 - 更多的文字。',
        FF + 'Page 2: Line 1 - 这是第二页的开头。',
        'Page 2: Line 2 - Continuation of the second page.',
        'Page 2: Line 3 - Yet another line in the second page.'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const PT_TYPICAL_AS_PS: ParsedText = [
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
const PT_TYPICAL_TOSTRING = (
    'Page 1: Line 1 - Some text here.'                      + LS +
    'Page 1: Line 2 - 更多的文字。'                           + LS + FF +
    'Page 2: Line 1 - 这是第二页的开头。'                      + LS +
    'Page 2: Line 2 - Continuation of the second page.'     + LS +
    'Page 2: Line 3 - Yet another line in the second page.' + LS + PS
);


/**
 * ====================
 * PT_NOT_END_WITH_CRLF
 * ====================
 * 
 * Some lines are broken by page-breaks
 * and the last line does not end with CRLF.
 */

// The original text
const PT_NOT_END_WITH_CRLF = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
  'Line 2: Page 1 - More text here.'                            + FF   +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_NOT_END_WITH_CRLF_NORMALIZED = PT_NOT_END_WITH_CRLF;

// Parsed text: Non-Unicode-EOL as LS
const PT_NOT_END_WITH_CRLF_AS_LS: ParsedText = [
    [
        'Line 1: Page 1 - 这是第一页的开头。',

        ( 'Line 2: Page 1 - More text here.' + FF +
          'Line 2: Page 2 - Still line 2 continues at the second page.' ),
                        
        'Line 3: Page 2 - The start of line 3 on the second page.',
        'Line 4: Page 2 - 这是第二页的最后一行。'
    ]
];

// Parsed text: Non-Unicode-EOL as PS
const PT_NOT_END_WITH_CRLF_AS_PS: ParsedText = [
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
const PT_NOT_END_WITH_CRLF_TOSTRING = (
    'Line 1: Page 1 - 这是第一页的开头。'                            + LS +
    'Line 2: Page 1 - More text here.'                            + FF +
    'Line 2: Page 2 - Still line 2 continues at the second page.' + LS +
    'Line 3: Page 2 - The start of line 3 on the second page.'    + LS +
    'Line 4: Page 2 - 这是第二页的最后一行。'                         + LS + PS
);


/**
 * =============
 * PT_EMPTY_LINE
 * =============
 */

// The original text
const PT_EMPTY_LINE      = CRLF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_EMPTY_LINE_NORMALIZED = PT_EMPTY_LINE;

// Parsed text: Non-Unicode-EOL as LS
const PT_EMPTY_LINE_AS_LS: ParsedText = [['']];

// Parsed text: Non-Unicode-EOL as PS
const PT_EMPTY_LINE_AS_PS: ParsedText = [[]];

// toString: LS, PS, and FF
const PT_EMPTY_LINE_TOSTRING = LS + PS;


/**
 * =============
 * PT_EMPTY_PAGE
 * =============
 */

// The original text
const PT_EMPTY_PAGE      = FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_EMPTY_PAGE_NORMALIZED = PT_EMPTY_PAGE;

// Parsed text: Non-Unicode-EOL as LS
const PT_EMPTY_PAGE_AS_LS: ParsedText = [[FF]];

// Parsed text: Non-Unicode-EOL as PS
const PT_EMPTY_PAGE_AS_PS: ParsedText = PT_EMPTY_PAGE_AS_LS;

// toString: LS, PS, and FF
const PT_EMPTY_PAGE_TOSTRING = FF + LS + PS;


/**
 * ==================
 * PT_EMPTY_LINE_PAGE
 * ==================
 */

// The original text
const PT_EMPTY_LINE_PAGE = CRLF + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_EMPTY_LINE_PAGE_NORMALIZED = PT_EMPTY_LINE_PAGE;

// Parsed text: Non-Unicode-EOL as LS
const PT_EMPTY_LINE_PAGE_AS_LS: ParsedText = [['', FF]];

// Parsed text: Non-Unicode-EOL as PS
const PT_EMPTY_LINE_PAGE_AS_PS: ParsedText = [
    [],
    [FF]
];

// toString: LS, PS, and FF
const PT_EMPTY_LINE_PAGE_TOSTRING = LS + FF + LS + PS;


/**
 * =========
 * PT_SINGLE
 * =========
 */

// The original text
const PT_SINGLE            = '义';

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_SINGLE_NORMALIZED = PT_SINGLE;

// Parsed text: Non-Unicode-EOL as LS
const PT_SINGLE_AS_LS: ParsedText = [['义']];

// Parsed text: Non-Unicode-EOL as PS
const PT_SINGLE_AS_PS: ParsedText = PT_SINGLE_AS_LS;

// toString: LS, PS, and FF
const PT_SINGLE_TOSTRING = '义' + LS + PS;


/**
 * ==============
 * PT_SINGLE_CRLF
 * ==============
 */

// The original text
const PT_SINGLE_CRLF       = '义' + CRLF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_SINGLE_CRLF_NORMALIZED = PT_SINGLE_CRLF;

// Parsed text: Non-Unicode-EOL as LS
const PT_SINGLE_CRLF_AS_LS: ParsedText = [['义']];

// Parsed text: Non-Unicode-EOL as PS
const PT_SINGLE_CRLF_AS_PS: ParsedText = [['义']];

// toString: LS, PS, and FF
const PT_SINGLE_CRLF_TOSTRING = '义' + LS + PS;


/**
 * ============
 * PT_SINGLE_FF
 * ============
 */

// The original text
const PT_SINGLE_FF         = '义' + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_SINGLE_FF_NORMALIZED = PT_SINGLE_FF;

// Parsed text: Non-Unicode-EOL as LS
const PT_SINGLE_FF_AS_LS: ParsedText = [['义'+FF]];

// Parsed text: Non-Unicode-EOL as PS
const PT_SINGLE_FF_AS_PS: ParsedText = PT_SINGLE_FF_AS_LS;

// toString: LS, PS, and FF
const PT_SINGLE_FF_TOSTRING = '义' + FF + LS + PS;


/**
 * =================
 * PT_SINGLE_CRLF_FF
 * =================
 */

// The original text
const PT_SINGLE_CRLF_FF    = '义' + CRLF + FF;

// normalizeEOL: Non-Unicode-EOL as CRLF
const PT_SINGLE_CRLF_FF_NORMALIZED = PT_SINGLE_CRLF_FF;

// Parsed text: Non-Unicode-EOL as LS
const PT_SINGLE_CRLF_FF_AS_LS: ParsedText = [['义', FF]];

// Parsed text: Non-Unicode-EOL as PS
const PT_SINGLE_CRLF_FF_AS_PS: ParsedText = [['义'], [FF]];

// toString: LS, PS, and FF
const PT_SINGLE_CRLF_FF_TOSTRING = '义' + LS + FF + LS + PS;




export {
    
    PT_TYPICAL,
    PT_TYPICAL_NORMALIZED,
    PT_TYPICAL_AS_LS,
    PT_TYPICAL_AS_PS,
    PT_TYPICAL_TOSTRING,

    PT_NOT_END_WITH_CRLF,
    PT_NOT_END_WITH_CRLF_NORMALIZED,
    PT_NOT_END_WITH_CRLF_AS_LS,
    PT_NOT_END_WITH_CRLF_AS_PS,
    PT_NOT_END_WITH_CRLF_TOSTRING,

    PT_EMPTY_LINE,
    PT_EMPTY_LINE_NORMALIZED,
    PT_EMPTY_LINE_AS_LS,
    PT_EMPTY_LINE_AS_PS,
    PT_EMPTY_LINE_TOSTRING,

    PT_EMPTY_PAGE,
    PT_EMPTY_PAGE_NORMALIZED,
    PT_EMPTY_PAGE_AS_LS,
    PT_EMPTY_PAGE_AS_PS,
    PT_EMPTY_PAGE_TOSTRING,

    PT_EMPTY_LINE_PAGE,
    PT_EMPTY_LINE_PAGE_NORMALIZED,
    PT_EMPTY_LINE_PAGE_AS_LS,
    PT_EMPTY_LINE_PAGE_AS_PS,
    PT_EMPTY_LINE_PAGE_TOSTRING,

    PT_SINGLE,
    PT_SINGLE_NORMALIZED,
    PT_SINGLE_AS_LS,
    PT_SINGLE_AS_PS,
    PT_SINGLE_TOSTRING,

    PT_SINGLE_CRLF,
    PT_SINGLE_CRLF_NORMALIZED,
    PT_SINGLE_CRLF_AS_LS,
    PT_SINGLE_CRLF_AS_PS,
    PT_SINGLE_CRLF_TOSTRING,

    PT_SINGLE_FF,
    PT_SINGLE_FF_NORMALIZED,
    PT_SINGLE_FF_AS_LS,
    PT_SINGLE_FF_AS_PS,
    PT_SINGLE_FF_TOSTRING,

    PT_SINGLE_CRLF_FF,
    PT_SINGLE_CRLF_FF_NORMALIZED,
    PT_SINGLE_CRLF_FF_AS_LS,
    PT_SINGLE_CRLF_FF_AS_PS,
    PT_SINGLE_CRLF_FF_TOSTRING

};
