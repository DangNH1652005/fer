const sumNumbers = (...numbers) => numbers.reduce((total, item) => total + item, 0);
console.log(sumNumbers(1, 2, 3, 4));

// toan tu spread
const arr_1 = [1, 2, 3, 4];
const arr_2 = [5, 6, 7, 8];
const arr = [...arr_2, ...arr_1];
console.log(arr);

const studentInfo = {
  id: 1,
  name: "David",
  age: 20
};

const studentScores = {
  golang: 9.5,
  gin: 10
}

const studentEvaluation = { ...studentInfo, ...studentScores };
const newStudentInfo = { ...studentInfo, age: 20 }; // update 
