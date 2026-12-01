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
} from '../../src/lib/EOLs.js';

const EMPTY_STRING = '';


/**
 * =======
 * Unicode
 * =======
 */


const UNICODE_TYPICAL = (
  'Paragraph 1: Line 1 - Some text here.'                           + LS +
  'Paragraph 1: Line 2 - 更多的文字。'                                + LS + PS +
  'Paragraph 2: Line 1 - 这是第二段的开头。'                           + LS +
  'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
  'Paragraph 2: Line 3 - Yet another line in the second paragraph.' + LS + PS
);

/**
 * The last paragraph does not end with PS
 * and the last line does not end with LS.
 */
const UNICODE_NOT_END_WITH_LSPS = (
    'Paragraph 1: Line 1 - 这是第一段的开头。'                           + LS +
    'Paragraph 1: Line 2 - More text here.'                           + PS +
    'Paragraph 2: Line 1 - Another paragraph starts here.'            + LS +
    'Paragraph 2: Line 2 - Continuation of the second paragraph.'     + LS +
    'Paragraph 2: Line 3 - 这是第二段的最后一行。'
);

// Empty paragraph and line
const UNICODE_EMPTY_PARAGRAPH      = PS;
const UNICODE_EMPTY_LINE           = LS;
const UNICODE_EMPTY_PARAGRAPH_LINE = LS + PS;

// Single character
const UNICODE_SINGLE            = '爱';
const UNICODE_SINGLE_LS         = '爱' + LS;
const UNICODE_SINGLE_PS         = '爱' + PS;
const UNICODE_SINGLE_LSPS       = '爱' + LS + PS;

// Mixed with other EOLs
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


/**
 * ==========
 * Plain Text
 * ==========
 */


const PT_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + CRLF +
  'Page 1: Line 2 - 更多的文字。'                           + CRLF + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + CRLF +
  'Page 2: Line 2 - Continuation of the second page.'     + CRLF +
  'Page 2: Line 3 - Yet another line in the second page.' + CRLF
);

/**
 * Some lines are broken by page-breaks
 * and the last line does not end with CRLF.
 */
const PT_NOT_END_WITH_CRLF = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + CRLF +
  'Line 2: Page 1 - More text here.'                            + FF   +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + CRLF +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + CRLF +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Empty line and empty page
const PT_EMPTY_LINE      = CRLF;
const PT_EMPTY_PAGE      = FF;
const PT_EMPTY_LINE_PAGE = CRLF + FF;

// Single character
const PT_SINGLE            = '义';
const PT_SINGLE_CRLF       = '义' + CRLF;
const PT_SINGLE_FF         = '义' + FF;
const PT_SINGLE_CRLF_FF    = '义' + CRLF + FF;


/**
 * ===============
 * Mac 9 & Earlier
 * ===============
 */


const MAC9_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + MAC9 +
  'Page 1: Line 2 - 更多的文字。'                           + MAC9 + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + MAC9 +
  'Page 2: Line 2 - Continuation of the second page.'     + MAC9 +
  'Page 2: Line 3 - Yet another line in the second page.' + MAC9
);

/**
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */
const MAC9_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + MAC9 +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + MAC9 +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + MAC9 +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Empty line and empty page
const MAC9_EMPTY_LINE      = MAC9;
const MAC9_EMPTY_PAGE      = FF;
const MAC9_EMPTY_LINE_PAGE = MAC9 + FF;

// Single character
const MAC9_SINGLE        = '忠';
const MAC9_SINGLE_EOL    = '忠' + MAC9;
const MAC9_SINGLE_FF     = '忠' + FF;
const MAC9_SINGLE_EOL_FF = '忠' + MAC9 + FF;


/**
 * ===
 * Mac
 * ===
 */


const MAC_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + MAC +
  'Page 1: Line 2 - 更多的文字。'                           + MAC + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + MAC +
  'Page 2: Line 2 - Continuation of the second page.'     + MAC +
  'Page 2: Line 3 - Yet another line in the second page.' + MAC
);

/**
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */
const MAC_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + MAC +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + MAC +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + MAC +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Empty line and empty page
const MAC_EMPTY_LINE      = MAC;
const MAC_EMPTY_PAGE      = FF;
const MAC_EMPTY_LINE_PAGE = MAC + FF;

// Single character
const MAC_SINGLE        = '仁';
const MAC_SINGLE_EOL    = '仁' + MAC;
const MAC_SINGLE_FF     = '仁' + FF;
const MAC_SINGLE_EOL_FF = '仁' + MAC + FF;


/**
 * ====
 * Unix
 * ====
 */


const UNIX_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + UNIX +
  'Page 1: Line 2 - 更多的文字。'                           + UNIX + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + UNIX +
  'Page 2: Line 2 - Continuation of the second page.'     + UNIX +
  'Page 2: Line 3 - Yet another line in the second page.' + UNIX
);

/**
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */
const UNIX_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + UNIX +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + UNIX +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + UNIX +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Empty line and empty page
const UNIX_EMPTY_LINE      = UNIX;
const UNIX_EMPTY_PAGE      = FF;
const UNIX_EMPTY_LINE_PAGE = UNIX + FF;

// Single character
const UNIX_SINGLE        = '礼';
const UNIX_SINGLE_EOL    = '礼' + UNIX;
const UNIX_SINGLE_FF     = '礼' + FF;
const UNIX_SINGLE_EOL_FF = '礼' + UNIX + FF;


/**
 * =======
 * Windows
 * =======
 */


const WIN_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + WIN +
  'Page 1: Line 2 - 更多的文字。'                           + WIN + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + WIN +
  'Page 2: Line 2 - Continuation of the second page.'     + WIN +
  'Page 2: Line 3 - Yet another line in the second page.' + WIN
);

/**
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */
const WIN_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + WIN +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + WIN +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + WIN +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Empty line and empty page
const WIN_EMPTY_LINE      = WIN;
const WIN_EMPTY_PAGE      = FF;
const WIN_EMPTY_LINE_PAGE = WIN + FF;

// Single character
const WIN_SINGLE        = '信';
const WIN_SINGLE_EOL    = '信' + WIN;
const WIN_SINGLE_FF     = '信' + FF;
const WIN_SINGLE_EOL_FF = '信' + WIN + FF;


/**
 * ======
 * EBCDIC
 * ======
 */

const EBCDIC_TYPICAL = (
  'Page 1: Line 1 - Some text here.'                      + EBCDIC +
  'Page 1: Line 2 - 更多的文字。'                           + EBCDIC + FF +
  'Page 2: Line 1 - 这是第二页的开头。'                      + EBCDIC +
  'Page 2: Line 2 - Continuation of the second page.'     + EBCDIC +
  'Page 2: Line 3 - Yet another line in the second page.' + EBCDIC
);

/**
 * Some lines are broken by page-breaks
 * and the last line does not end with an EOL.
 */
const EBCDIC_NOT_END_WITH_EOL = (
  'Line 1: Page 1 - 这是第一页的开头。'                            + EBCDIC +
  'Line 2: Page 1 - More text here.'                            + FF +
  'Line 2: Page 2 - Still line 2 continues at the second page.' + EBCDIC +
  'Line 3: Page 2 - The start of line 3 on the second page.'    + EBCDIC +
  'Line 4: Page 2 - 这是第二页的最后一行。'
);

// Empty line and empty page
const EBCDIC_EMPTY_LINE      = EBCDIC;
const EBCDIC_EMPTY_PAGE      = FF;
const EBCDIC_EMPTY_LINE_PAGE = EBCDIC + FF;

// Single character
const EBCDIC_SINGLE        = '智';
const EBCDIC_SINGLE_EOL    = '智' + EBCDIC;
const EBCDIC_SINGLE_FF     = '智' + FF;
const EBCDIC_SINGLE_EOL_FF = '智' + EBCDIC + FF;


/**
 * =============
 * Miscellaneous
 * =============
 */


const MISC_MIXED_EOLS = (
  'Paragraph 1 - Line 1 - Page 1: Some text here.' + CRLF +
  'Paragraph 1 - Line 2 - Page 1: Some more text here.' + FF +
  'Paragraph 1 - Line 2 - Page 2: 还是第二行，在第二页继续。' + LS +
  'Paragraph 1 - Line 3 - Page 2: 这是第三行，在第二页。' + PS +
  'Paragraph 2 - Line 1 - Page 2: The start of paragraph 2 on the second page.' + MAC9 +
  'Paragraph 2 - Line 2 - Page 2: Yet another line in the second page.' + MAC +
  'Paragraph 2 - Line 3 - Page 2: The last line on the second page.' + UNIX + FF +
  'Paragraph 2 - Line 4 - Page 3: The start of paragraph 2 on the third page.' + WIN +
  'Paragraph 2 - Line 5 - Page 3: The very last line with mixed EOLs.' + EBCDIC
);


/**
 * =======
 * Exports
 * =======
 */

export {
  EMPTY_STRING,

  UNICODE_TYPICAL,
  UNICODE_NOT_END_WITH_LSPS,
  UNICODE_EMPTY_PARAGRAPH,
  UNICODE_EMPTY_LINE,
  UNICODE_EMPTY_PARAGRAPH_LINE,
  UNICODE_SINGLE,
  UNICODE_SINGLE_LS,
  UNICODE_SINGLE_PS,
  UNICODE_SINGLE_LSPS,
  UNICODE_MIXED,
  
  PT_TYPICAL,
  PT_NOT_END_WITH_CRLF,
  PT_EMPTY_LINE,
  PT_EMPTY_PAGE,
  PT_EMPTY_LINE_PAGE,
  PT_SINGLE,
  PT_SINGLE_CRLF,
  PT_SINGLE_FF,
  PT_SINGLE_CRLF_FF,
  
  MAC9_TYPICAL,
  MAC9_NOT_END_WITH_EOL,
  MAC9_EMPTY_LINE,
  MAC9_EMPTY_PAGE,
  MAC9_EMPTY_LINE_PAGE,
  MAC9_SINGLE,
  MAC9_SINGLE_EOL,
  MAC9_SINGLE_FF,
  MAC9_SINGLE_EOL_FF,
  
  MAC_TYPICAL,
  MAC_NOT_END_WITH_EOL,
  MAC_EMPTY_LINE,
  MAC_EMPTY_PAGE,
  MAC_EMPTY_LINE_PAGE,
  MAC_SINGLE,
  MAC_SINGLE_EOL,
  MAC_SINGLE_FF,
  MAC_SINGLE_EOL_FF,
  
  UNIX_TYPICAL,
  UNIX_NOT_END_WITH_EOL,
  UNIX_EMPTY_LINE,
  UNIX_EMPTY_PAGE,
  UNIX_EMPTY_LINE_PAGE,
  UNIX_SINGLE,
  UNIX_SINGLE_EOL,
  UNIX_SINGLE_FF,
  UNIX_SINGLE_EOL_FF,
  
  WIN_TYPICAL,
  WIN_NOT_END_WITH_EOL,
  WIN_EMPTY_LINE,
  WIN_EMPTY_PAGE,
  WIN_EMPTY_LINE_PAGE,
  WIN_SINGLE,
  WIN_SINGLE_EOL,
  WIN_SINGLE_FF,
  WIN_SINGLE_EOL_FF,
  
  EBCDIC_TYPICAL,
  EBCDIC_NOT_END_WITH_EOL,
  EBCDIC_EMPTY_LINE,
  EBCDIC_EMPTY_PAGE,
  EBCDIC_EMPTY_LINE_PAGE,
  EBCDIC_SINGLE,
  EBCDIC_SINGLE_EOL,
  EBCDIC_SINGLE_FF,
  EBCDIC_SINGLE_EOL_FF,
  
  MISC_MIXED_EOLS
};
