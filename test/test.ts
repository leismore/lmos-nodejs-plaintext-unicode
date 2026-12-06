import { PTUTester } from './lib/PTUTester.js';
import { ALL       } from './lib/cases/index.js';

PTUTester.testAll_InvalidInputs();

for (const testCase of ALL) {
    const tester = new PTUTester(testCase);
    tester.testAll();
}
