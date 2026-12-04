/**
 * Test plain-text cases.
 */

import { test_PT_TYPICAL } from './test_PT_TYPICAL.js';
import { test_PT_NOT_END_WITH_CRLF } from './test_PT_NOT_END_WITH_CRLF.js';
import { test_PT_EMPTY_LINE } from './test_PT_EMPTY_LINE.js';

function test_plaintext() {

    test_PT_TYPICAL();
    test_PT_NOT_END_WITH_CRLF();
    test_PT_EMPTY_LINE();

}

export { test_plaintext };
