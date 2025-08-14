function findFirstEven<T>(arr: T[]): T | undefined {
    for (const item of arr) {
        if (typeof item === "number" && item % 2 === 0) {
            return item;
        }
    }
    return undefined;
}

console.log(findFirstEven([1, 3, 4, 7, 8])); 
console.log(findFirstEven(['a', 'b', 'c'])); 
console.log(findFirstEven([11, 15, 19]));   
