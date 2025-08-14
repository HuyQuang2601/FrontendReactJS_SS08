const getTuple = <T, U>(a: T, b: U): [T, U] => {
    return [a, b];
}

console.log(getTuple(1, 'a'));
console.log(getTuple(true, 42));