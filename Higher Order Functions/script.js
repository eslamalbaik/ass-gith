function doubleValues(arr) {
  var newArr = [];
  for (var i = 0; i < arr.length; i++) {
    newArr.push(arr[i] * 2);
  }
  return newArr;
}

function onlyEvenValues(arr) {
  var newArr = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      newArr.push(arr[i]);
    }
  }
  return newArr;
}

function showFirstAndLast(arr) {
  var newArr = [];
  for (var i = 0; i < arr.length; i++) {
    var str = arr[i];
    if (str.length >= 1) {
      newArr.push(str[0] + str[str.length - 1]);
    }
  }
  return newArr;
}

function addKeyAndValue(arr, key, value) {
  for (var i = 0; i < arr.length; i++) {
    arr[i][key] = value;
  }
  return arr;
}

function vowelCount(str) {
  var vowels = "aeiou";
  var result = {};
  var lower = str.toLowerCase();
  for (var i = 0; i < lower.length; i++) {
    var char = lower[i];
    if (vowels.indexOf(char) !== -1) {
      if (result[char] === undefined) {
        result[char] = 1;
      } else {
        result[char]++;
      }
    }
  }
  return result;
}

function doubleValuesWithMap(arr) {
  return arr.map(function (val) {
    return val * 2;
  });
}

function valTimesIndex(arr) {
  return arr.map(function (val, i) {
    return val * i;
  });
}

function extractKey(arr, key) {
  return arr.map(function (obj) {
    return obj[key];
  });
}

module.exports = {
  doubleValues,
  onlyEvenValues,
  showFirstAndLast,
  addKeyAndValue,
  vowelCount,
  doubleValuesWithMap,
  valTimesIndex,
  extractKey
};
