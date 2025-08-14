function partialUpdate<T extends object, U extends Partial<T>>(obj: T, updates: U): T {
    const result: any = {};
    
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result[key] = obj[key];
        }
    }
    
    for (const key in updates) {
        if (Object.prototype.hasOwnProperty.call(updates, key)) {
            result[key] = updates[key];
        }
    }
    
    return result as T;
}

const person = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person, { age: 31 }));
console.log(partialUpdate(person, { name: 'Bob', job: 'Designer' }));