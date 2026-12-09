# lmos-nodejs-plaintext-unicode

A class for representing and manipulating Unicode-safe plain text.

## Installation

`npm install @leismore/lmos-nodejs-plaintext-unicode`

## Test

`npm test`

## Build

`npm run build`

## Examples

```typescript
import {

    PlainTextUni,
    NonUnicodeEOL,

    PLAINTEXT_LINE_BREAK        as CRLF,
    PLAINTEXT_PAGE_BREAK        as FF,
    UNICODE_LINE_SEPARATOR      as LS,
    UNICODE_PARAGRAPH_SEPARATOR as PS,
    EOL_MAC_9EARLIER            as MAC9,
    EOL_MAC                     as MAC,
    EOL_UNIX                    as UNIX,
    EOL_WIN                     as WIN,
    EOL_EBCDIC                  as EBCDIC

} from '@leismore/lmos-nodejs-plaintext-unicode';

// Original Text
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
 * Normalize end-of-line characters.
 * The Unicode EOL characters (LS and PS) will be preserved.
 * All non-Unicode EOL characters will be converted to the specified EOL.
 * The page-break character (FF) will also be preserved.
 */
const NORMALIZED = PlainTextUni.normalizeEOL(UNICODE_MIXED, NonUnicodeEOL.PT_LINE_BREAK);

// Create a PlainTextUni instance
const pt = new PlainTextUni(UNICODE_MIXED);

// Convert the instance to a string
const text = String(pt);
```

## API

### Constants

```typescript

import {

    // End-of-line (EOL) characters on different platforms
    PLAINTEXT_LINE_BREAK,
    PLAINTEXT_PAGE_BREAK,
    UNICODE_LINE_SEPARATOR,
    UNICODE_PARAGRAPH_SEPARATOR,
    EOL_MAC_9EARLIER,
    EOL_MAC,
    EOL_UNIX,
    EOL_WIN,
    EOL_EBCDIC,

    // Line-length limits by RFC 5322 (Internet Message Format)
    IMF_LINE_LENGTH_HARD,
    IMF_LINE_LENGTH_SOFT

} from '@leismore/lmos-nodejs-plaintext-unicode';

```

### Misc.

```typescript

// Representing a non-Unicode end-of-line character
enum NonUnicodeEOL {
    PT_LINE_BREAK = PLAINTEXT_LINE_BREAK,
    MAC_9EARLIER  = EOL_MAC_9EARLIER,
    MAC           = EOL_MAC,
    UNIX          = EOL_UNIX,
    WIN           = EOL_WIN,
    EBCDIC        = EOL_EBCDIC
}

/**
 * ParsedText type representing a two-dimensional array of strings,
 * in which each sub-array represents a paragraph,
 * and each string within a sub-array represents a line within that paragraph.
 */
type ParsedText = string[][];

```

### PTUError Class

The `Error` might be thrown by this package. It is a sub-class of `LMError` from [@leismore/lmos-nodejs-lmerror](https://www.npmjs.com/package/@leismore/lmos-nodejs-lmerror).

```typescript

type PTUErrorErr = {
  readonly message: string, // Message for human. Only ASCII printable characters allowed.
  readonly code:    string  // Code for machine. Only letter, number, and underscore allowed.
};

/**
  * @throws {Error}
  *   invalid_error
  *   invalid_error_message
  *   invalid_error_code
  *   invalid_previous
  */
constructor(err: PTUErrorErr, previous?: Error)

```

### PlainTextUni Class

```typescript

public text : ( ParsedText | null );  // Empty string => null

/**
  * 
  * @param text  - The plain-text to be parsed.
  * @param nlfAs - Convert NLFs to Line-Separator (LS) or Paragraph-Separator (PS).
  * @throws {PTUError}
  *   2    not_string
  *   4    not_LS_or_PS
  */
constructor(text: string, nlfAs: ('LS'|'PS') = 'LS')

/**
  * 
  * @param eol - The EOL character to use for the output string. LS & PS by default.
  * @throws {PTUError}
  *   3    invalid_EOL
  */
public toString(eol?: NonUnicodeEOL): string

/**
  * Normalize end-of-line characters.
  * The Unicode EOL characters (LS and PS) will be preserved.
  * All non-Unicode EOL characters will be converted to the specified EOL.
  * The page-break character (FF) will also be preserved.
  * 
  * @throws {PTUError}
  *   2    not_string
  *   3    invalid_EOL
  */
public static normalizeEOL(
    text : string,
    eol  : NonUnicodeEOL = NonUnicodeEOL.PT_LINE_BREAK
): string

```

## License

© [Leismore™](https://www.leismore.co) 2026

[MIT License](https://github.com/leismore/lmos-nodejs-plaintext-unicode/blob/main/LICENSE)

## Donation

* [Leismore™](https://github.com/sponsors/leismore) on GitHub

Help us to pay our bills, so we can focus on developing and maintaining this project.

## Authors

* [Kyle Chinn / 秦凯](https://kyle.chinn.leismore.org) since 08 December 2026

## References

* Leismore™ Plain-Text Specification <https://github.com/leismore/lmos-spec-plaintext>




------------------------------------------------------------------------------

Product of [Leismore™ OpenSource](https://lmos.leismore.org) Project

Supported by [Leismore™](https://www.leismore.co) (Australian Business Number: 25 935 862 619)
