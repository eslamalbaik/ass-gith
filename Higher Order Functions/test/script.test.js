var assert = require("assert");
var hof = require("../script.js");

describe("doubleValues", function () {
  it("returns array with each value doubled", function () {
    assert.deepStrictEqual(hof.doubleValues([1, 2, 3]), [2, 4, 6]);
    assert.deepStrictEqual(hof.doubleValues([5, 10]), [10, 20]);
  });
});

describe("onlyEvenValues", function () {
  it("returns only even values", function () {
    assert.deepStrictEqual(hof.onlyEvenValues([1, 2, 3, 4]), [2, 4]);
    assert.deepStrictEqual(hof.onlyEvenValues([1, 3, 5]), []);
  });
});

describe("showFirstAndLast", function () {
  it("returns first and last letter of each string", function () {
    assert.deepStrictEqual(hof.showFirstAndLast(["hello", "world"]), ["ho", "wd"]);
    assert.deepStrictEqual(hof.showFirstAndLast(["a"]), ["aa"]);
  });
});

describe("addKeyAndValue", function () {
  it("adds key and value to each object", function () {
    var arr = [{ name: "a" }, { name: "b" }];
    var result = hof.addKeyAndValue(arr, "x", 1);
    assert.deepStrictEqual(result, [{ name: "a", x: 1 }, { name: "b", x: 1 }]);
  });
});

describe("vowelCount", function () {
  it("returns object with vowel counts", function () {
    assert.deepStrictEqual(hof.vowelCount("hello"), { e: 1, o: 1 });
    assert.deepStrictEqual(hof.vowelCount("aeiou"), { a: 1, e: 1, i: 1, o: 1, u: 1 });
  });
});

describe("doubleValuesWithMap", function () {
  it("doubles values using map", function () {
    assert.deepStrictEqual(hof.doubleValuesWithMap([1, 2, 3]), [2, 4, 6]);
  });
});

describe("valTimesIndex", function () {
  it("returns array with value times index", function () {
    assert.deepStrictEqual(hof.valTimesIndex([1, 2, 3]), [0, 2, 6]);
  });
});

describe("extractKey (bonus)", function () {
  it("extracts key from each object", function () {
    var arr = [{ a: 1 }, { a: 2 }, { a: 3 }];
    assert.deepStrictEqual(hof.extractKey(arr, "a"), [1, 2, 3]);
  });
});
