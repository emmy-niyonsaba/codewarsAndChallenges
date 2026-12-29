const nestArr = [
  [2, "fhsh", 4, 5, [7, 9, "gekk", 10], [11, 55, "this key word ", 66, 88, 87]],
];

const sumNestArr = (arr) => {
  const singleArray = arr.flat(Infinity);
  const numberArr = singleArray.filter((e) => typeof e == "number");

  return numberArr.reduce((a, b) => a + b);
};

console.log(sumNestArr(nestArr));
