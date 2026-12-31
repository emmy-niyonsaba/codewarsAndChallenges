function expressionMatter(a, b, c) {
  const way1 = a * (b + c);
  const way2 = a * b * c;
  const way3 = a + b * c;
  const way4 = (a + b) * c;
  const combArray = [way1, way2, way3, way4].sort((a, b) => a - b);
  return combArray[combArray.length - 1];
}
console.log(expressionMatter(1, 1, 1));
