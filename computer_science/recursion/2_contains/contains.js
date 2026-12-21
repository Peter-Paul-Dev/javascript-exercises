const contains = function (para, value) {
  if (para == value) {
    return true;
  } else if (typeof para == 'object') {
    for (const element of Object.values(para)) {
      if (contains(element, value)) {
        return true;
      }
    }
  }
};

// Do not edit below this line
module.exports = contains;
