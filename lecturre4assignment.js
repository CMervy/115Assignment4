const prompt = require('prompt-sync')();

//1
function odds(arr){
    return arr.filter(num => Number.isInteger(num) && num % 2 !== 0);
}
console.log(odds([1,2,4,5,10,6,3]))
//2

function duplicates(arr){
    return Array.from(new Set(arr));
}
console.log(duplicates([1,2,2,3,3,4,5,5]))

// 3
function findNumber(arr, number){
   return arr.includes(number)
}
console.log(findNumber([1,2,3],4))
console.log(findNumber([1,2,3,4],4))

//4
function assignObj(arr) {
  return arr.map(num => {
    return { [num.toString()]: String.fromCharCode(num) };
  });
}
console.log(assignObj([1,2,4,6]))