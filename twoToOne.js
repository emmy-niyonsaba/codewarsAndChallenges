function longest(s1, s2) {
  const s1Arr = s1.split("");
  const s2Arr = s2.split("");
  const arr = [...s1Arr, ...s2Arr];
  return [...new Set(arr)].join("").sort((a, b) => a - b);
}
console.log(longest("arethys", ""));
