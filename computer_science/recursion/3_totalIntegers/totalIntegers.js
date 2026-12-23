const totalIntegers = function (para) {
  if (Number.isInteger(para)) {
    return 1;
  } else if (typeof para !== 'string' && Object.values(para).length !== 0) {
    let count = 0;
    const convertedToArray = Object.values(para);
    for (const element of convertedToArray) {
      count += totalIntegers(element);
    }
    return count;
  } else {
    return 0;
  }
};

// //convert arr to an array using Object.values() so that even plain objects work
// const convertedToArray = Object.values(arr);
// //for every item in the array
// for (const item of convertedToArray) {
//   //check if the current item is a nested array
//   if (Array.isArray(item)) {
//     //if yes, call the function recursively on the nested array
//     return totalIntegers(item);
//   } else if (Number.isInteger(item)) {
//     //otherwise if the current item is an integer, return 1, because it's an integer instance, and call the function recursively on
//     return 1 + totalIntegers(convertedToArray.slice(1));
//   } else {
//     return 0 + totalIntegers(convertedToArray.slice(1));
//   }
// }
// return 0;

//currently fails the 5th test
//it counts the first integer but misses the second one
//I'm guessing it's because I'm recursively calling the function on convertedToArray on lines 12 and 14

// Do not edit below this line
module.exports = totalIntegers;
