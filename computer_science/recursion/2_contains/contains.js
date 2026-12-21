const contains = function (para, value) {
  if (Object.is(para, value)) {
    return true;
  } else if (typeof para == 'object' && para !== null && para !== undefined) {
    for (const element of Object.values(para)) {
      if (contains(element, value)) {
        return true;
      }
    }
  }

  return false;
};

// Do not edit below this line
module.exports = contains;
