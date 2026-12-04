/**
 * Test plain-text cases.
 */

import { test_PT_TYPICAL           } from './test_PT_TYPICAL.js';
import { test_PT_NOT_END_WITH_CRLF } from './test_PT_NOT_END_WITH_CRLF.js';
import { test_PT_EMPTY_LINE        } from './test_PT_EMPTY_LINE.js';
import { test_PT_EMPTY_PAGE        } from './test_PT_EMPTY_PAGE.js';
import { test_PT_EMPTY_LINE_PAGE   } from './test_PT_EMPTY_LINE_PAGE.js';
import { test_PT_SINGLE            } from './test_PT_SINGLE.js';
import { test_PT_SINGLE_CRLF       } from './test_PT_SINGLE_CRLF.js';
import { test_PT_SINGLE_FF         } from './test_PT_SINGLE_FF.js';
import { test_PT_SINGLE_CRLF_FF    } from './test_PT_SINGLE_CRLF_FF.js';


function test_plaintext() {

    test_PT_TYPICAL();
    test_PT_NOT_END_WITH_CRLF();

    test_PT_EMPTY_LINE();
    test_PT_EMPTY_PAGE();
    test_PT_EMPTY_LINE_PAGE();
    
    test_PT_SINGLE();
    test_PT_SINGLE_CRLF();
    test_PT_SINGLE_FF();
    test_PT_SINGLE_CRLF_FF();

}

export { test_plaintext };
