function findFirstEven(arr) {
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var item = arr_1[_i];
        if (typeof item === "number" && item % 2 === 0) {
            return item;
        }
    }
    return undefined;
}
console.log(findFirstEven([1, 3, 4, 7, 8]));
console.log(findFirstEven(['a', 'b', 'c']));
console.log(findFirstEven([11, 15, 19]));
