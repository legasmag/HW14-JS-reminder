function isFiniteNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
}

function findNumberIndex(values, target) {
    if (!Array.isArray(values) || !isFiniteNumber(target))
        return -1;

    for (let i = 0; i < values.length; i++) {
        const item = values[i];
        let number;

        if (typeof item === 'number') {
            number = item;
        } else if (typeof item === 'string' && item.trim() !== '') {
            number = Number(item);
        } else
            continue;

        if (Number.isFinite(number) && number === target)
            return i;
    }
    return -1
}



let res = findNumberIndex(["12", "5", "abc", 12, "7.5"], 12); // 0
console.log(res);
res = findNumberIndex(["12", "5", "abc", 12, "7.5"], 7.5); // 4
console.log(res);
res = findNumberIndex(["12", "5", "abc", 12, "7.5"], 100); // -1
console.log(res);
res = findNumberIndex([], 5); // -1
console.log(res);
