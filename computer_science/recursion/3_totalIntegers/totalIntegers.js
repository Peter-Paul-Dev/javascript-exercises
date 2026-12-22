const totalIntegers = function (arr) {
  //use Object.values(arr) to turn the parameter, which may be a plain object, to an array of its values
  //then use .filter() in combination with Number.isInteger() to return all elements that are integers
  const filteredArray = Object.values(arr).filter((elem) =>
    Number.isInteger(elem),
  );

  //if the filteredArray has no integers, return 0
  if (filteredArray.length == 0) {
    return 0;
  } else {
    //otherwise, return a recursive call
    return 1 + totalIntegers(filteredArray.slice(1));
  }
};

// Do not edit below this line
module.exports = totalIntegers;
