function findNumberIndex(values, target) {
    let tmp = 0;
    for (let i = 0; i < values.length; i++) {
        if (typeof values[i] === 'number' && Number.isFinite(values[i])) {
            if (target === values[i]) {
                return i;
            }
        }
        else {
            if (typeof +values[i] === 'number' && Number.isFinite(+values[i])) {
                tmp = +values[i];
                if (target === tmp) {
                    return i;
                }
            }
        }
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
