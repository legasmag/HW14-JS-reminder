function findMax(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0)
        return null;
    let max = numbers[0];
    if (!isFiniteNumber(max))
        return null;
    for (let i = 1; i < numbers.length; i++) {
        if (!isFiniteNumber(numbers[i]))
            return null;
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

function findMinPositiveIndex(numbers) {
    if (numbers.length === 0)
        return -1;
    let minPositiveIndex = -1;
    let minPositiveValue = Infinity;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > 0 && numbers[i] < minPositiveValue) {
            minPositiveValue = numbers[i];
            minPositiveIndex = i;
        }
    }
    return minPositiveIndex;
}

let arr = [4, 3, 2];
console.log(findMax(arr)); // 4
console.log(findMinPositiveIndex(arr)); // 2
console.log('====================');
arr = [5, 2, 2, 8];
console.log(findMax(arr)); // 8
console.log(findMinPositiveIndex(arr)); // 1
console.log('====================');
arr = [-5, 0, 8, 3, 1];
console.log(findMax(arr)); // 8
console.log(findMinPositiveIndex(arr)); // 4
console.log('====================');
arr = [-2, 0, -4];
console.log(findMax(arr)); // 0
console.log(findMinPositiveIndex(arr)); // -1
console.log('====================');
arr = [];
console.log(findMax(arr)); // null
console.log(findMinPositiveIndex(arr)); // -1
console.log('====================');

