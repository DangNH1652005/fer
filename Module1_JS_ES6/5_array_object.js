const prices = [10, 5, 20, 35];
const list = [1, "Macbook Pro", 1500.5, true];

prices[1] = 15;
prices.push(100);
console.log(prices);

list.map((value, index) => {
  console.log(`${index}: ${value}`)
});

const newPrices = prices?.map(item => {
  if (item % 2 === 0) {
    return item;
  }
});

const arrEven = prices?.map(item => {
  if (item % 2 === 0) {
    return item;
  }
});

console.log(arrEven);


// 4. duyet cac phan tu va loc theo 1 dieu kien thoa man
const filterPrices = prices?.filter(item => item % 2 === 0);
console.log(filterPrices);

// object
const student = {
  name: "Harry Potter",
  address: "England",
  gender: true,
  course: [
    {
      course_name: "Linux with nixos",
      rate: 9.4
    },
    {
      course_name: "backend with Gin",
      rate: 5.4
    }
  ]
};

student.age = 10;
console.log(student);

const student_detail = {
  ...student,
  role: ["admin", "student"]
};

console.log(student_detail);

// ===========================================
const employees = [
  {
    id: 1,
    name: "Jame",
    gender: true,
    dependents: [
      {
        id: 1,
        name: "Macro"
      },
      {
        id: 2,
        name: "Minco",
      }
    ]
  },
  {
    id: 2,
    name: "Shin",
    gender: false,
    dependents: [
      {
        id: 1,
        name: "Jane"
      }
    ]
  }
];

let gender_ = "";

console.log("id name gender dependents");
employees.forEach((employer) => {
  const dependentss = employer.dependents.map(item => { return item.name });
  if (employer.gender === true) {
    gender_ = "Male";
  } else {
    gender_ = "Female";
  }
  console.log(`${employer.id} ${employer.name} ${gender_} ${dependentss}`);
})

const formattedEmployees = employees?.map(emp => (
  {
    id: emp.id,
    name: emp.name,
    gender: emp.gender === true ? "Male" : "Female",
    dependents: emp.dependents.map(d => d.name).join("; "),
  }
))

console.log(formattedEmployees);


