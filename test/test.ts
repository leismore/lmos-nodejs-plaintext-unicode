import { test_invalid_inputs } from './lib/test_invalid_inputs.js';
import { test_empty_string   } from './lib/test_empty_string.js';
import { test_unicode } from './lib/unicode/test_unicode.js';
import { test_plaintext } from './lib/plaintext/test_plaintext.js';

test_invalid_inputs();
test_empty_string();
test_unicode();
test_plaintext();
