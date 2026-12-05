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
 * MISC_MIXED_EOLS
 * ===============
 */

// The original text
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

// normalizeEOL: Non-Unicode-EOL as CRLF
const MISC_MIXED_EOLS_NORMALIZED = (
  'Paragraph 1 - Line 1 - Page 1: Some text here.'                              + CRLF +
  'Paragraph 1 - Line 2 - Page 1: Some more text here.'                         + FF +
  'Paragraph 1 - Line 2 - Page 2: 还是第二行，在第二页继续。'                       + LS +
  'Paragraph 1 - Line 3 - Page 2: 这是第三行，在第二页。'                           + PS +
  'Paragraph 2 - Line 1 - Page 2: The start of paragraph 2 on the second page.' + CRLF +
  'Paragraph 2 - Line 2 - Page 2: Yet another line in the second page.'         + CRLF +
  'Paragraph 2 - Line 3 - Page 2: The last line on the second page.'            + CRLF + FF +
  'Paragraph 2 - Line 4 - Page 3: The start of paragraph 2 on the third page.'  + CRLF +
  'Paragraph 2 - Line 5 - Page 3: The very last line with mixed EOLs.'          + CRLF
);

// Parsed text: Non-Unicode-EOL as LS
const MISC_MIXED_EOLS_AS_LS: ParsedText = [

    [
        'Paragraph 1 - Line 1 - Page 1: Some text here.',

        ( 'Paragraph 1 - Line 2 - Page 1: Some more text here.' + FF +
          'Paragraph 1 - Line 2 - Page 2: 还是第二行，在第二页继续。' ),

        'Paragraph 1 - Line 3 - Page 2: 这是第三行，在第二页。'
    ],

    [
        'Paragraph 2 - Line 1 - Page 2: The start of paragraph 2 on the second page.',
        'Paragraph 2 - Line 2 - Page 2: Yet another line in the second page.',
        'Paragraph 2 - Line 3 - Page 2: The last line on the second page.',
        ( FF + 'Paragraph 2 - Line 4 - Page 3: The start of paragraph 2 on the third page.' ),
        'Paragraph 2 - Line 5 - Page 3: The very last line with mixed EOLs.'
    ]

];

// Parsed text: Non-Unicode-EOL as PS
const MISC_MIXED_EOLS_AS_PS: ParsedText = [

    [
        'Paragraph 1 - Line 1 - Page 1: Some text here.'
    ],

    [
        ( 'Paragraph 1 - Line 2 - Page 1: Some more text here.' + FF +
          'Paragraph 1 - Line 2 - Page 2: 还是第二行，在第二页继续。' ),

        'Paragraph 1 - Line 3 - Page 2: 这是第三行，在第二页。'
    ],

    [
        'Paragraph 2 - Line 1 - Page 2: The start of paragraph 2 on the second page.'
    ],

    [
        'Paragraph 2 - Line 2 - Page 2: Yet another line in the second page.'
    ],

    [
        'Paragraph 2 - Line 3 - Page 2: The last line on the second page.'
    ],

    [
        FF + 'Paragraph 2 - Line 4 - Page 3: The start of paragraph 2 on the third page.'
    ],

    [
        'Paragraph 2 - Line 5 - Page 3: The very last line with mixed EOLs.'
    ]

];

// toString: LS, PS, and FF
const MISC_MIXED_EOLS_TOSTRING = (

  'Paragraph 1 - Line 1 - Page 1: Some text here.'                    + LS +

  ( 'Paragraph 1 - Line 2 - Page 1: Some more text here.' + FF +
  'Paragraph 1 - Line 2 - Page 2: 还是第二行，在第二页继续。' )            + LS +

  'Paragraph 1 - Line 3 - Page 2: 这是第三行，在第二页。'                + LS + PS +


  'Paragraph 2 - Line 1 - Page 2: The start of paragraph 2 on the second page.' + LS +
  'Paragraph 2 - Line 2 - Page 2: Yet another line in the second page.'         + LS +
  'Paragraph 2 - Line 3 - Page 2: The last line on the second page.'            + LS +

  ( FF + 'Paragraph 2 - Line 4 - Page 3: The start of paragraph 2 on the third page.' ) + LS +

  'Paragraph 2 - Line 5 - Page 3: The very last line with mixed EOLs.'  + LS + PS
);




export {
    MISC_MIXED_EOLS,
    MISC_MIXED_EOLS_NORMALIZED,
    MISC_MIXED_EOLS_AS_LS,
    MISC_MIXED_EOLS_AS_PS,
    MISC_MIXED_EOLS_TOSTRING
};
