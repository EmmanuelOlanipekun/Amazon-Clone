import {formatCurrency} from '../../scripts/utils/money.js';

//test case
console.log('test suite: formatCurrency');

// basic test cases
console.log('Converts cents into dollars');

if (formatCurrency(2095) === '20.95') {
    console.log('Passed')
} else {
    console.log('Failed')
}

//edge test cases
console.log('Works with 0');

if (formatCurrency(0) === '0.00') {
    console.log('Passed');
} else {
    console.log('Failed');
}

console.log('Rounds up to nearest cent');
if (formatCurrency(2000.5) === '20.01') {
    console.log('passed');
} else {
    console.log('failed');
}

console.log('Rounds down to nearest cent')

if (formatCurrency(2000.4) === '20.00') {
    console.log('passed');
} else {
    console.log('failed');
}