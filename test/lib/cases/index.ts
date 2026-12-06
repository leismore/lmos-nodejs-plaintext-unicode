/**
 * Export all test cases
 */

import type { Case } from './Case.js';

import {
    EMPTY_STRING,
    EMPTY_STRING_NORMALIZED,
    EMPTY_STRING_AS_LS,
    EMPTY_STRING_AS_PS,
    EMPTY_STRING_TOSTRING
} from './empty_string.js';

import {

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

} from './unicode.js';

import {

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

} from './plaintext.js';

import {

    MAC9_TYPICAL,
    MAC9_TYPICAL_NORMALIZED,
    MAC9_TYPICAL_AS_LS,
    MAC9_TYPICAL_AS_PS,
    MAC9_TYPICAL_TOSTRING,

    MAC9_NOT_END_WITH_EOL,
    MAC9_NOT_END_WITH_EOL_NORMALIZED,
    MAC9_NOT_END_WITH_EOL_AS_LS,
    MAC9_NOT_END_WITH_EOL_AS_PS,
    MAC9_NOT_END_WITH_EOL_TOSTRING,

    MAC9_EMPTY_LINE,
    MAC9_EMPTY_LINE_NORMALIZED,
    MAC9_EMPTY_LINE_AS_LS,
    MAC9_EMPTY_LINE_AS_PS,
    MAC9_EMPTY_LINE_TOSTRING,

    MAC9_EMPTY_PAGE,
    MAC9_EMPTY_PAGE_NORMALIZED,
    MAC9_EMPTY_PAGE_AS_LS,
    MAC9_EMPTY_PAGE_AS_PS,
    MAC9_EMPTY_PAGE_TOSTRING,

    MAC9_EMPTY_LINE_PAGE,
    MAC9_EMPTY_LINE_PAGE_NORMALIZED,
    MAC9_EMPTY_LINE_PAGE_AS_LS,
    MAC9_EMPTY_LINE_PAGE_AS_PS,
    MAC9_EMPTY_LINE_PAGE_TOSTRING,

    MAC9_SINGLE,
    MAC9_SINGLE_NORMALIZED,
    MAC9_SINGLE_AS_LS,
    MAC9_SINGLE_AS_PS,
    MAC9_SINGLE_TOSTRING,

    MAC9_SINGLE_EOL,
    MAC9_SINGLE_EOL_NORMALIZED,
    MAC9_SINGLE_EOL_AS_LS,
    MAC9_SINGLE_EOL_AS_PS,
    MAC9_SINGLE_EOL_TOSTRING,

    MAC9_SINGLE_FF,
    MAC9_SINGLE_FF_NORMALIZED,
    MAC9_SINGLE_FF_AS_LS,
    MAC9_SINGLE_FF_AS_PS,
    MAC9_SINGLE_FF_TOSTRING,

    MAC9_SINGLE_EOL_FF,
    MAC9_SINGLE_EOL_FF_NORMALIZED,
    MAC9_SINGLE_EOL_FF_AS_LS,
    MAC9_SINGLE_EOL_FF_AS_PS,
    MAC9_SINGLE_EOL_FF_TOSTRING

} from './mac9.js';

import {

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

} from './mac.js';

import {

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

} from './unix.js';

import {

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

} from './win.js';

import {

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

} from './ebcdic.js';

import {
    MISC_MIXED_EOLS,
    MISC_MIXED_EOLS_NORMALIZED,
    MISC_MIXED_EOLS_AS_LS,
    MISC_MIXED_EOLS_AS_PS,
    MISC_MIXED_EOLS_TOSTRING
} from './misc.js';


// Empty string
const ES: Case = {
    name       : 'EMPTY_STRING',
    original   : EMPTY_STRING,
    normalized : EMPTY_STRING_NORMALIZED,
    asLS       : EMPTY_STRING_AS_LS,
    asPS       : EMPTY_STRING_AS_PS,
    toString   : EMPTY_STRING_TOSTRING
};

// Unicode
const UNICODE: Case[] = [

    {
        name       : 'UNICODE_TYPICAL',
        original   : UNICODE_TYPICAL,
        normalized : UNICODE_TYPICAL_NORMALIZED,
        asLS       : UNICODE_TYPICAL_AS_LS,
        asPS       : UNICODE_TYPICAL_AS_PS,
        toString   : UNICODE_TYPICAL_TOSTRING
    },

    {
        name       : 'UNICODE_NOT_END_WITH_LSPS',
        original   : UNICODE_NOT_END_WITH_LSPS,
        normalized : UNICODE_NOT_END_WITH_LSPS_NORMALIZED,
        asLS       : UNICODE_NOT_END_WITH_LSPS_AS_LS,
        asPS       : UNICODE_NOT_END_WITH_LSPS_AS_PS,
        toString   : UNICODE_NOT_END_WITH_LSPS_TOSTRING
    },

    {
        name       : 'UNICODE_EMPTY_PARAGRAPH',
        original   : UNICODE_EMPTY_PARAGRAPH,
        normalized : UNICODE_EMPTY_PARAGRAPH_NORMALIZED,
        asLS       : UNICODE_EMPTY_PARAGRAPH_AS_LS,
        asPS       : UNICODE_EMPTY_PARAGRAPH_AS_PS,
        toString   : UNICODE_EMPTY_PARAGRAPH_TOSTRING
    },

    {
        name       : 'UNICODE_EMPTY_LINE',
        original   : UNICODE_EMPTY_LINE,
        normalized : UNICODE_EMPTY_LINE_NORMALIZED,
        asLS       : UNICODE_EMPTY_LINE_AS_LS,
        asPS       : UNICODE_EMPTY_LINE_AS_PS,
        toString   : UNICODE_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'UNICODE_EMPTY_PARAGRAPH_LINE',
        original   : UNICODE_EMPTY_PARAGRAPH_LINE,
        normalized : UNICODE_EMPTY_PARAGRAPH_LINE_NORMALIZED,
        asLS       : UNICODE_EMPTY_PARAGRAPH_LINE_AS_LS,
        asPS       : UNICODE_EMPTY_PARAGRAPH_LINE_AS_PS,
        toString   : UNICODE_EMPTY_PARAGRAPH_LINE_TOSTRING
    },

    {
        name       : 'UNICODE_SINGLE',
        original   : UNICODE_SINGLE,
        normalized : UNICODE_SINGLE_NORMALIZED,
        asLS       : UNICODE_SINGLE_AS_LS,
        asPS       : UNICODE_SINGLE_AS_PS,
        toString   : UNICODE_SINGLE_TOSTRING
    },

    {
        name       : 'UNICODE_SINGLE_LS',
        original   : UNICODE_SINGLE_LS,
        normalized : UNICODE_SINGLE_LS_NORMALIZED,
        asLS       : UNICODE_SINGLE_LS_AS_LS,
        asPS       : UNICODE_SINGLE_LS_AS_PS,
        toString   : UNICODE_SINGLE_LS_TOSTRING
    },

    {
        name       : 'UNICODE_SINGLE_PS',
        original   : UNICODE_SINGLE_PS,
        normalized : UNICODE_SINGLE_PS_NORMALIZED,
        asLS       : UNICODE_SINGLE_PS_AS_LS,
        asPS       : UNICODE_SINGLE_PS_AS_PS,
        toString   : UNICODE_SINGLE_PS_TOSTRING
    },

    {
        name       : 'UNICODE_SINGLE_LSPS',
        original   : UNICODE_SINGLE_LSPS,
        normalized : UNICODE_SINGLE_LSPS_NORMALIZED,
        asLS       : UNICODE_SINGLE_LSPS_AS_LS,
        asPS       : UNICODE_SINGLE_LSPS_AS_PS,
        toString   : UNICODE_SINGLE_LSPS_TOSTRING
    },

    {
        name       : 'UNICODE_MIXED',
        original   : UNICODE_MIXED,
        normalized : UNICODE_MIXED_NORMALIZED,
        asLS       : UNICODE_MIXED_AS_LS,
        asPS       : UNICODE_MIXED_AS_PS,
        toString   : UNICODE_MIXED_TOSTRING
    }

];

// Plain text
const PLAIN_TEXT: Case[] = [

    {
        name       : 'PT_TYPICAL',
        original   : PT_TYPICAL,
        normalized : PT_TYPICAL_NORMALIZED,
        asLS       : PT_TYPICAL_AS_LS,
        asPS       : PT_TYPICAL_AS_PS,
        toString   : PT_TYPICAL_TOSTRING
    },

    {
        name       : 'PT_NOT_END_WITH_CRLF',
        original   : PT_NOT_END_WITH_CRLF,
        normalized : PT_NOT_END_WITH_CRLF_NORMALIZED,
        asLS       : PT_NOT_END_WITH_CRLF_AS_LS,
        asPS       : PT_NOT_END_WITH_CRLF_AS_PS,
        toString   : PT_NOT_END_WITH_CRLF_TOSTRING
    },

    {
        name       : 'PT_EMPTY_LINE',
        original   : PT_EMPTY_LINE,
        normalized : PT_EMPTY_LINE_NORMALIZED,
        asLS       : PT_EMPTY_LINE_AS_LS,
        asPS       : PT_EMPTY_LINE_AS_PS,
        toString   : PT_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'PT_EMPTY_PAGE',
        original   : PT_EMPTY_PAGE,
        normalized : PT_EMPTY_PAGE_NORMALIZED,
        asLS       : PT_EMPTY_PAGE_AS_LS,
        asPS       : PT_EMPTY_PAGE_AS_PS,
        toString   : PT_EMPTY_PAGE_TOSTRING
    },

    {
        name       : 'PT_EMPTY_LINE_PAGE',
        original   : PT_EMPTY_LINE_PAGE,
        normalized : PT_EMPTY_LINE_PAGE_NORMALIZED,
        asLS       : PT_EMPTY_LINE_PAGE_AS_LS,
        asPS       : PT_EMPTY_LINE_PAGE_AS_PS,
        toString   : PT_EMPTY_LINE_PAGE_TOSTRING
    },

    {
        name       : 'PT_SINGLE',
        original   : PT_SINGLE,
        normalized : PT_SINGLE_NORMALIZED,
        asLS       : PT_SINGLE_AS_LS,
        asPS       : PT_SINGLE_AS_PS,
        toString   : PT_SINGLE_TOSTRING
    },

    {
        name       : 'PT_SINGLE_CRLF',
        original   : PT_SINGLE_CRLF,
        normalized : PT_SINGLE_CRLF_NORMALIZED,
        asLS       : PT_SINGLE_CRLF_AS_LS,
        asPS       : PT_SINGLE_CRLF_AS_PS,
        toString   : PT_SINGLE_CRLF_TOSTRING
    },

    {
        name       : 'PT_SINGLE_FF',
        original   : PT_SINGLE_FF,
        normalized : PT_SINGLE_FF_NORMALIZED,
        asLS       : PT_SINGLE_FF_AS_LS,
        asPS       : PT_SINGLE_FF_AS_PS,
        toString   : PT_SINGLE_FF_TOSTRING
    },

    {
        name       : 'PT_SINGLE_CRLF_FF',
        original   : PT_SINGLE_CRLF_FF,
        normalized : PT_SINGLE_CRLF_FF_NORMALIZED,
        asLS       : PT_SINGLE_CRLF_FF_AS_LS,
        asPS       : PT_SINGLE_CRLF_FF_AS_PS,
        toString   : PT_SINGLE_CRLF_FF_TOSTRING
    }

];

// Mac 9 & Earlier
const MAC9: Case[] = [

    {
        name       : 'MAC9_TYPICAL',
        original   : MAC9_TYPICAL,
        normalized : MAC9_TYPICAL_NORMALIZED,
        asLS       : MAC9_TYPICAL_AS_LS,
        asPS       : MAC9_TYPICAL_AS_PS,
        toString   : MAC9_TYPICAL_TOSTRING
    },

    {
        name       : 'MAC9_NOT_END_WITH_EOL',
        original   : MAC9_NOT_END_WITH_EOL,
        normalized : MAC9_NOT_END_WITH_EOL_NORMALIZED,
        asLS       : MAC9_NOT_END_WITH_EOL_AS_LS,
        asPS       : MAC9_NOT_END_WITH_EOL_AS_PS,
        toString   : MAC9_NOT_END_WITH_EOL_TOSTRING
    },

    {
        name       : 'MAC9_EMPTY_LINE',
        original   : MAC9_EMPTY_LINE,
        normalized : MAC9_EMPTY_LINE_NORMALIZED,
        asLS       : MAC9_EMPTY_LINE_AS_LS,
        asPS       : MAC9_EMPTY_LINE_AS_PS,
        toString   : MAC9_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'MAC9_EMPTY_PAGE',
        original   : MAC9_EMPTY_PAGE,
        normalized : MAC9_EMPTY_PAGE_NORMALIZED,
        asLS       : MAC9_EMPTY_PAGE_AS_LS,
        asPS       : MAC9_EMPTY_PAGE_AS_PS,
        toString   : MAC9_EMPTY_PAGE_TOSTRING
    },

    {
        name       : 'MAC9_EMPTY_LINE_PAGE',
        original   : MAC9_EMPTY_LINE_PAGE,
        normalized : MAC9_EMPTY_LINE_PAGE_NORMALIZED,
        asLS       : MAC9_EMPTY_LINE_PAGE_AS_LS,
        asPS       : MAC9_EMPTY_LINE_PAGE_AS_PS,
        toString   : MAC9_EMPTY_LINE_PAGE_TOSTRING
    },

    {
        name       : 'MAC9_SINGLE',
        original   : MAC9_SINGLE,
        normalized : MAC9_SINGLE_NORMALIZED,
        asLS       : MAC9_SINGLE_AS_LS,
        asPS       : MAC9_SINGLE_AS_PS,
        toString   : MAC9_SINGLE_TOSTRING
    },

    {
        name       : 'MAC9_SINGLE_EOL',
        original   : MAC9_SINGLE_EOL,
        normalized : MAC9_SINGLE_EOL_NORMALIZED,
        asLS       : MAC9_SINGLE_EOL_AS_LS,
        asPS       : MAC9_SINGLE_EOL_AS_PS,
        toString   : MAC9_SINGLE_EOL_TOSTRING
    },

    {
        name       : 'MAC9_SINGLE_FF',
        original   : MAC9_SINGLE_FF,
        normalized : MAC9_SINGLE_FF_NORMALIZED,
        asLS       : MAC9_SINGLE_FF_AS_LS,
        asPS       : MAC9_SINGLE_FF_AS_PS,
        toString   : MAC9_SINGLE_FF_TOSTRING
    },

    {
        name       : 'MAC9_SINGLE_EOL_FF',
        original   : MAC9_SINGLE_EOL_FF,
        normalized : MAC9_SINGLE_EOL_FF_NORMALIZED,
        asLS       : MAC9_SINGLE_EOL_FF_AS_LS,
        asPS       : MAC9_SINGLE_EOL_FF_AS_PS,
        toString   : MAC9_SINGLE_EOL_FF_TOSTRING
    }

];

// Mac
const MAC: Case[] = [

    {
        name       : 'MAC_TYPICAL',
        original   : MAC_TYPICAL,
        normalized : MAC_TYPICAL_NORMALIZED,
        asLS       : MAC_TYPICAL_AS_LS,
        asPS       : MAC_TYPICAL_AS_PS,
        toString   : MAC_TYPICAL_TOSTRING
    },

    {
        name       : 'MAC_NOT_END_WITH_EOL',
        original   : MAC_NOT_END_WITH_EOL,
        normalized : MAC_NOT_END_WITH_EOL_NORMALIZED,
        asLS       : MAC_NOT_END_WITH_EOL_AS_LS,
        asPS       : MAC_NOT_END_WITH_EOL_AS_PS,
        toString   : MAC_NOT_END_WITH_EOL_TOSTRING
    },

    {
        name       : 'MAC_EMPTY_LINE',
        original   : MAC_EMPTY_LINE,
        normalized : MAC_EMPTY_LINE_NORMALIZED,
        asLS       : MAC_EMPTY_LINE_AS_LS,
        asPS       : MAC_EMPTY_LINE_AS_PS,
        toString   : MAC_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'MAC_EMPTY_PAGE',
        original   : MAC_EMPTY_PAGE,
        normalized : MAC_EMPTY_PAGE_NORMALIZED,
        asLS       : MAC_EMPTY_PAGE_AS_LS,
        asPS       : MAC_EMPTY_PAGE_AS_PS,
        toString   : MAC_EMPTY_PAGE_TOSTRING
    },

    {
        name       : 'MAC_EMPTY_LINE_PAGE',
        original   : MAC_EMPTY_LINE_PAGE,
        normalized : MAC_EMPTY_LINE_PAGE_NORMALIZED,
        asLS       : MAC_EMPTY_LINE_PAGE_AS_LS,
        asPS       : MAC_EMPTY_LINE_PAGE_AS_PS,
        toString   : MAC_EMPTY_LINE_PAGE_TOSTRING
    },

    {
        name       : 'MAC_SINGLE',
        original   : MAC_SINGLE,
        normalized : MAC_SINGLE_NORMALIZED,
        asLS       : MAC_SINGLE_AS_LS,
        asPS       : MAC_SINGLE_AS_PS,
        toString   : MAC_SINGLE_TOSTRING
    },

    {
        name       : 'MAC_SINGLE_EOL',
        original   : MAC_SINGLE_EOL,
        normalized : MAC_SINGLE_EOL_NORMALIZED,
        asLS       : MAC_SINGLE_EOL_AS_LS,
        asPS       : MAC_SINGLE_EOL_AS_PS,
        toString   : MAC_SINGLE_EOL_TOSTRING
    },

    {
        name       : 'MAC_SINGLE_FF',
        original   : MAC_SINGLE_FF,
        normalized : MAC_SINGLE_FF_NORMALIZED,
        asLS       : MAC_SINGLE_FF_AS_LS,
        asPS       : MAC_SINGLE_FF_AS_PS,
        toString   : MAC_SINGLE_FF_TOSTRING
    },

    {
        name       : 'MAC_SINGLE_EOL_FF',
        original   : MAC_SINGLE_EOL_FF,
        normalized : MAC_SINGLE_EOL_FF_NORMALIZED,
        asLS       : MAC_SINGLE_EOL_FF_AS_LS,
        asPS       : MAC_SINGLE_EOL_FF_AS_PS,
        toString   : MAC_SINGLE_EOL_FF_TOSTRING
    }

];

// Unix
const UNIX: Case[] = [

    {
        name       : 'UNIX_TYPICAL',
        original   : UNIX_TYPICAL,
        normalized : UNIX_TYPICAL_NORMALIZED,
        asLS       : UNIX_TYPICAL_AS_LS,
        asPS       : UNIX_TYPICAL_AS_PS,
        toString   : UNIX_TYPICAL_TOSTRING
    },

    {
        name       : 'UNIX_NOT_END_WITH_EOL',
        original   : UNIX_NOT_END_WITH_EOL,
        normalized : UNIX_NOT_END_WITH_EOL_NORMALIZED,
        asLS       : UNIX_NOT_END_WITH_EOL_AS_LS,
        asPS       : UNIX_NOT_END_WITH_EOL_AS_PS,
        toString   : UNIX_NOT_END_WITH_EOL_TOSTRING
    },

    {
        name       : 'UNIX_EMPTY_LINE',
        original   : UNIX_EMPTY_LINE,
        normalized : UNIX_EMPTY_LINE_NORMALIZED,
        asLS       : UNIX_EMPTY_LINE_AS_LS,
        asPS       : UNIX_EMPTY_LINE_AS_PS,
        toString   : UNIX_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'UNIX_EMPTY_PAGE',
        original   : UNIX_EMPTY_PAGE,
        normalized : UNIX_EMPTY_PAGE_NORMALIZED,
        asLS       : UNIX_EMPTY_PAGE_AS_LS,
        asPS       : UNIX_EMPTY_PAGE_AS_PS,
        toString   : UNIX_EMPTY_PAGE_TOSTRING
    },

    {
        name       : 'UNIX_EMPTY_LINE_PAGE',
        original   : UNIX_EMPTY_LINE_PAGE,
        normalized : UNIX_EMPTY_LINE_PAGE_NORMALIZED,
        asLS       : UNIX_EMPTY_LINE_PAGE_AS_LS,
        asPS       : UNIX_EMPTY_LINE_PAGE_AS_PS,
        toString   : UNIX_EMPTY_LINE_PAGE_TOSTRING
    },

    {
        name       : 'UNIX_SINGLE',
        original   : UNIX_SINGLE,
        normalized : UNIX_SINGLE_NORMALIZED,
        asLS       : UNIX_SINGLE_AS_LS,
        asPS       : UNIX_SINGLE_AS_PS,
        toString   : UNIX_SINGLE_TOSTRING
    },

    {
        name       : 'UNIX_SINGLE_EOL',
        original   : UNIX_SINGLE_EOL,
        normalized : UNIX_SINGLE_EOL_NORMALIZED,
        asLS       : UNIX_SINGLE_EOL_AS_LS,
        asPS       : UNIX_SINGLE_EOL_AS_PS,
        toString   : UNIX_SINGLE_EOL_TOSTRING
    },

    {
        name       : 'UNIX_SINGLE_FF',
        original   : UNIX_SINGLE_FF,
        normalized : UNIX_SINGLE_FF_NORMALIZED,
        asLS       : UNIX_SINGLE_FF_AS_LS,
        asPS       : UNIX_SINGLE_FF_AS_PS,
        toString   : UNIX_SINGLE_FF_TOSTRING
    },

    {
        name       : 'UNIX_SINGLE_EOL_FF',
        original   : UNIX_SINGLE_EOL_FF,
        normalized : UNIX_SINGLE_EOL_FF_NORMALIZED,
        asLS       : UNIX_SINGLE_EOL_FF_AS_LS,
        asPS       : UNIX_SINGLE_EOL_FF_AS_PS,
        toString   : UNIX_SINGLE_EOL_FF_TOSTRING
    }

];

// Windows
const WIN: Case[] = [

    {
        name       : 'WIN_TYPICAL',
        original   : WIN_TYPICAL,
        normalized : WIN_TYPICAL_NORMALIZED,
        asLS       : WIN_TYPICAL_AS_LS,
        asPS       : WIN_TYPICAL_AS_PS,
        toString   : WIN_TYPICAL_TOSTRING
    },

    {
        name       : 'WIN_NOT_END_WITH_EOL',
        original   : WIN_NOT_END_WITH_EOL,
        normalized : WIN_NOT_END_WITH_EOL_NORMALIZED,
        asLS       : WIN_NOT_END_WITH_EOL_AS_LS,
        asPS       : WIN_NOT_END_WITH_EOL_AS_PS,
        toString   : WIN_NOT_END_WITH_EOL_TOSTRING
    },

    {
        name       : 'WIN_EMPTY_LINE',
        original   : WIN_EMPTY_LINE,
        normalized : WIN_EMPTY_LINE_NORMALIZED,
        asLS       : WIN_EMPTY_LINE_AS_LS,
        asPS       : WIN_EMPTY_LINE_AS_PS,
        toString   : WIN_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'WIN_EMPTY_PAGE',
        original   : WIN_EMPTY_PAGE,
        normalized : WIN_EMPTY_PAGE_NORMALIZED,
        asLS       : WIN_EMPTY_PAGE_AS_LS,
        asPS       : WIN_EMPTY_PAGE_AS_PS,
        toString   : WIN_EMPTY_PAGE_TOSTRING
    },

    {
        name       : 'WIN_EMPTY_LINE_PAGE',
        original   : WIN_EMPTY_LINE_PAGE,
        normalized : WIN_EMPTY_LINE_PAGE_NORMALIZED,
        asLS       : WIN_EMPTY_LINE_PAGE_AS_LS,
        asPS       : WIN_EMPTY_LINE_PAGE_AS_PS,
        toString   : WIN_EMPTY_LINE_PAGE_TOSTRING
    },

    {
        name       : 'WIN_SINGLE',
        original   : WIN_SINGLE,
        normalized : WIN_SINGLE_NORMALIZED,
        asLS       : WIN_SINGLE_AS_LS,
        asPS       : WIN_SINGLE_AS_PS,
        toString   : WIN_SINGLE_TOSTRING
    },

    {
        name       : 'WIN_SINGLE_EOL',
        original   : WIN_SINGLE_EOL,
        normalized : WIN_SINGLE_EOL_NORMALIZED,
        asLS       : WIN_SINGLE_EOL_AS_LS,
        asPS       : WIN_SINGLE_EOL_AS_PS,
        toString   : WIN_SINGLE_EOL_TOSTRING
    },

    {
        name       : 'WIN_SINGLE_FF',
        original   : WIN_SINGLE_FF,
        normalized : WIN_SINGLE_FF_NORMALIZED,
        asLS       : WIN_SINGLE_FF_AS_LS,
        asPS       : WIN_SINGLE_FF_AS_PS,
        toString   : WIN_SINGLE_FF_TOSTRING
    },

    {
        name       : 'WIN_SINGLE_EOL_FF',
        original   : WIN_SINGLE_EOL_FF,
        normalized : WIN_SINGLE_EOL_FF_NORMALIZED,
        asLS       : WIN_SINGLE_EOL_FF_AS_LS,
        asPS       : WIN_SINGLE_EOL_FF_AS_PS,
        toString   : WIN_SINGLE_EOL_FF_TOSTRING
    }

];

// EBCDIC
const EBCDIC: Case[] = [

    {
        name       : 'EBCDIC_TYPICAL',
        original   : EBCDIC_TYPICAL,
        normalized : EBCDIC_TYPICAL_NORMALIZED,
        asLS       : EBCDIC_TYPICAL_AS_LS,
        asPS       : EBCDIC_TYPICAL_AS_PS,
        toString   : EBCDIC_TYPICAL_TOSTRING
    },

    {
        name       : 'EBCDIC_NOT_END_WITH_EOL',
        original   : EBCDIC_NOT_END_WITH_EOL,
        normalized : EBCDIC_NOT_END_WITH_EOL_NORMALIZED,
        asLS       : EBCDIC_NOT_END_WITH_EOL_AS_LS,
        asPS       : EBCDIC_NOT_END_WITH_EOL_AS_PS,
        toString   : EBCDIC_NOT_END_WITH_EOL_TOSTRING
    },

    {
        name       : 'EBCDIC_EMPTY_LINE',
        original   : EBCDIC_EMPTY_LINE,
        normalized : EBCDIC_EMPTY_LINE_NORMALIZED,
        asLS       : EBCDIC_EMPTY_LINE_AS_LS,
        asPS       : EBCDIC_EMPTY_LINE_AS_PS,
        toString   : EBCDIC_EMPTY_LINE_TOSTRING
    },

    {
        name       : 'EBCDIC_EMPTY_PAGE',
        original   : EBCDIC_EMPTY_PAGE,
        normalized : EBCDIC_EMPTY_PAGE_NORMALIZED,
        asLS       : EBCDIC_EMPTY_PAGE_AS_LS,
        asPS       : EBCDIC_EMPTY_PAGE_AS_PS,
        toString   : EBCDIC_EMPTY_PAGE_TOSTRING
    },

    {
        name       : 'EBCDIC_EMPTY_LINE_PAGE',
        original   : EBCDIC_EMPTY_LINE_PAGE,
        normalized : EBCDIC_EMPTY_LINE_PAGE_NORMALIZED,
        asLS       : EBCDIC_EMPTY_LINE_PAGE_AS_LS,
        asPS       : EBCDIC_EMPTY_LINE_PAGE_AS_PS,
        toString   : EBCDIC_EMPTY_LINE_PAGE_TOSTRING
    },

    {
        name       : 'EBCDIC_SINGLE',
        original   : EBCDIC_SINGLE,
        normalized : EBCDIC_SINGLE_NORMALIZED,
        asLS       : EBCDIC_SINGLE_AS_LS,
        asPS       : EBCDIC_SINGLE_AS_PS,
        toString   : EBCDIC_SINGLE_TOSTRING
    },

    {
        name       : 'EBCDIC_SINGLE_EOL',
        original   : EBCDIC_SINGLE_EOL,
        normalized : EBCDIC_SINGLE_EOL_NORMALIZED,
        asLS       : EBCDIC_SINGLE_EOL_AS_LS,
        asPS       : EBCDIC_SINGLE_EOL_AS_PS,
        toString   : EBCDIC_SINGLE_EOL_TOSTRING
    },

    {
        name       : 'EBCDIC_SINGLE_FF',
        original   : EBCDIC_SINGLE_FF,
        normalized : EBCDIC_SINGLE_FF_NORMALIZED,
        asLS       : EBCDIC_SINGLE_FF_AS_LS,
        asPS       : EBCDIC_SINGLE_FF_AS_PS,
        toString   : EBCDIC_SINGLE_FF_TOSTRING
    },

    {
        name       : 'EBCDIC_SINGLE_EOL_FF',
        original   : EBCDIC_SINGLE_EOL_FF,
        normalized : EBCDIC_SINGLE_EOL_FF_NORMALIZED,
        asLS       : EBCDIC_SINGLE_EOL_FF_AS_LS,
        asPS       : EBCDIC_SINGLE_EOL_FF_AS_PS,
        toString   : EBCDIC_SINGLE_EOL_FF_TOSTRING
    }

];

// Misc.
const MISC: Case[] = [

    {
        name       : 'MISC_MIXED_EOLS',
        original   : MISC_MIXED_EOLS,
        normalized : MISC_MIXED_EOLS_NORMALIZED,
        asLS       : MISC_MIXED_EOLS_AS_LS,
        asPS       : MISC_MIXED_EOLS_AS_PS,
        toString   : MISC_MIXED_EOLS_TOSTRING
    }

];

// All
const ALL: Case[] = [
    ES,
    ...UNICODE,
    ...PLAIN_TEXT,
    ...MAC9,
    ...MAC,
    ...UNIX,
    ...WIN,
    ...EBCDIC,
    ...MISC
];

export {
    ES,
    UNICODE,
    PLAIN_TEXT,
    MAC9,
    MAC,
    UNIX,
    WIN,
    EBCDIC,
    MISC,

    ALL
};

export type { Case };
