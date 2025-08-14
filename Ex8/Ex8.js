function partialUpdate(obj, updates) {
    var result = {};
    for (var key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result[key] = obj[key];
        }
    }
    for (var key in updates) {
        if (Object.prototype.hasOwnProperty.call(updates, key)) {
            result[key] = updates[key];
        }
    }
    return result;
}
var person = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person, { age: 31 }));
console.log(partialUpdate(person, { name: 'Bob', job: 'Designer' }));
