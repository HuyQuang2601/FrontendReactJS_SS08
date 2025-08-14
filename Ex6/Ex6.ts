function findElement<T>(arr: T[], value: T): T | undefined {
    return arr.find(item => item === value);
}

const numbers = [1, 2, 3, 4, 5];
console.log(findElement(numbers, 3)); 
console.log(findElement(numbers, 6)); 

const strings = ["apple", "banana", "orange"];
console.log(findElement(strings, "banana"));
console.log(findElement(strings, "grape"));