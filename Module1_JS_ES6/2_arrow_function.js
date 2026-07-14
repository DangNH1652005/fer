const sum = (a, b) => a + b;
console.log(`Sum two average: ${sum(3, 6)}`);

// cal number avarage of 2 number.
const avgNumber = (a, b) => {
  a += 10;
  b += 10;
  return ((a + b) / 2).toFixed(2);
};
console.log(`Average two number: ${avgNumber(3, 10)}`);

// display name product
const displayNamePro = namePro => console.log(`Product name is ${namePro}`);
displayNamePro("Iphone 18 Pro");

const displayMessage = () => console.log(`Hello world`);
displayMessage();
