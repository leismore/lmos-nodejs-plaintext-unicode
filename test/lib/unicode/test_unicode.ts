/**
 * Test Unicode cases.
 */

import { test_UNICODE_TYPICAL              } from './test_UNICODE_TYPICAL.js';
import { test_UNICODE_NOT_END_WITH_LSPS    } from './test_UNICODE_NOT_END_WITH_LSPS.js';
import { test_UNICODE_EMPTY_PARAGRAPH      } from './test_UNICODE_EMPTY_PARAGRAPH.js';
import { test_UNICODE_EMPTY_LINE           } from './test_UNICODE_EMPTY_LINE.js';
import { test_UNICODE_EMPTY_PARAGRAPH_LINE } from './test_UNICODE_EMPTY_PARAGRAPH_LINE.js';
import { test_UNICODE_SINGLE               } from './test_UNICODE_SINGLE.js';
import { test_UNICODE_SINGLE_LS            } from './test_UNICODE_SINGLE_LS.js';
import { test_UNICODE_SINGLE_PS            } from './test_UNICODE_SINGLE_PS.js';
import { test_UNICODE_SINGLE_LSPS          } from './test_UNICODE_SINGLE_LSPS.js';
import { test_UNICODE_MIXED                } from './test_UNICODE_MIXED.js';


function test_unicode() {

    test_UNICODE_TYPICAL();
    test_UNICODE_NOT_END_WITH_LSPS();

    test_UNICODE_EMPTY_PARAGRAPH();
    test_UNICODE_EMPTY_LINE();
    test_UNICODE_EMPTY_PARAGRAPH_LINE();

    test_UNICODE_SINGLE();
    test_UNICODE_SINGLE_LS();
    test_UNICODE_SINGLE_PS();
    test_UNICODE_SINGLE_LSPS();

    test_UNICODE_MIXED();
}

export { test_unicode };
