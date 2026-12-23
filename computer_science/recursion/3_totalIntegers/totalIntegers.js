const totalIntegers = function (arr) {
  const convertedToArray = Object.values(arr);
  for (const item of convertedToArray) {
    if (Array.isArray(item)) {
      totalIntegers(item);
    } else {
      return 1 + totalIntegers(convertedToArray.slice(1));
    }
  }
  return 0;
};

// Do not edit below this line
module.exports = totalIntegers;
