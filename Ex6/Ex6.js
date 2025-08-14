function findElement(arr, value) {
    return arr.find(function (item) { return item === value; });
}
var numbers = [1, 2, 3, 4, 5];
console.log(findElement(numbers, 3));
console.log(findElement(numbers, 6));
var strings = ["apple", "banana", "orange"];
console.log(findElement(strings, "banana"));
console.log(findElement(strings, "grape"));
