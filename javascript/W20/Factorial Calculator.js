const num = 5;
function factorialCalculator(number) {
    let result = 1;
    let n = 0;
    while (n < number) {
        n++;
        result = result * n;
    }
    return result;
}

const factorial = factorialCalculator(num);
const resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg);