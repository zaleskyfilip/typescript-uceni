export {};

const EXIT_FAILURE = 1;
const MSG_UNDEFINED_INPUT = 'Input for tested number is mandatory.';
const MSG_INVALID_INPUT = 'Input for tested number must be a valid positive whole number greater than 1.';

const testedNumberInput = process.argv[2];

if (testedNumberInput === undefined) {
    console.error(MSG_UNDEFINED_INPUT);
    process.exit(EXIT_FAILURE);
}

if (testedNumberInput.trim() === '') {
    console.error(MSG_INVALID_INPUT);
    process.exit(EXIT_FAILURE);
}

const testedNumber = Number(testedNumberInput);

if (!Number.isInteger(testedNumber) || testedNumber <= 1) {
    console.error(MSG_INVALID_INPUT);
    process.exit(EXIT_FAILURE);
}

let isPrimeNumb = true;
for (let i = 2; i * i <= testedNumber; i++) {
    if (testedNumber % i === 0) {
        isPrimeNumb = false;
        break;
    }
}

if (isPrimeNumb === true) {
    console.log(`Number ${testedNumber} is indeed a prime number.`);
} else {
    console.log(`Number ${testedNumber} is not a prime number.`);
}