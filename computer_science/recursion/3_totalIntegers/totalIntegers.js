const totalIntegers = function (arr) {
  const convertedToArray = Object.values(arr);
  for (const item of convertedToArray) {
    if (Array.isArray(item)) {
      totalIntegers(item);
    } else if (Number.isInteger(item)) {
      return 1 + totalIntegers(convertedToArray.slice(1));
    } else {
      return 0 + totalIntegers(convertedToArray.slice(1));
    }
  }
  return 0;
};

// Do not edit below this line
module.exports = totalIntegers;
