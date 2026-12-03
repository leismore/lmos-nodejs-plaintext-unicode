/**
 * Test Unicode cases.
 */

import { test_UNICODE_TYPICAL } from './test_UNICODE_TYPICAL.js';
import { test_UNICODE_NOT_END_WITH_LSPS } from './test_UNICODE_NOT_END_WITH_LSPS.js';
import { test_UNICODE_EMPTY_PARAGRAPH } from './test_UNICODE_EMPTY_PARAGRAPH.js';


function test_unicode() {

    test_UNICODE_TYPICAL();
    test_UNICODE_NOT_END_WITH_LSPS();
    test_UNICODE_EMPTY_PARAGRAPH();
}

export { test_unicode };
