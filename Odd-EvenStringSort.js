function sortMyString(S) {
  let even = [];
  let odd = [];

  S.split("").forEach((char, index) => {
    if (index % 2 === 0) {
      even.push(char);
    } else {
      odd.push(char);
    }
  });

  return `${even.join("")} ${odd.join("")}`;
}
console.log(sortMyString("codewars"));
