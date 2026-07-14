const data = {
  students: [
    { id: 1, name: 'Duc', dob: '2003/11/20', course: 1, class: 1 },
    { id: 2, name: 'Hong', dob: '2004/10/25', course: 1, class: 2 },
    { id: 3, name: 'Lan', dob: '2002/01/10', course: 1, class: 3 },
    { id: 4, name: 'Hue', dob: '2005/06/22', course: 2, class: 1 },
  ],
  courses: [
    { id: 1, title: 'FER202', credit: 3 },
    { id: 2, title: 'SDN302', credit: 3 },
    { id: 3, title: 'DBI2-2', credit: 2 },
  ],
  classes: [
    { id: 1, name: 'SE2014' },
    { id: 2, name: 'SE2015' },
    { id: 3, name: 'SE2005' },
    { id: 4, name: 'SE2010' },
  ]
}

const { students, courses, classes } = data;

const getTitleById = (id) => {
  const resultTitle = courses.find(c => c.id === id)
  return resultTitle.title;
}
console.log(getTitleById(1));

const getClassNameById = (id) => {
  const resultClass = classes.find(c => c.id === id);
  return resultClass.name;
};
console.log(getClassNameById(1));

function showStudentList(studentData) {
  studentData?.map(({ id, name, course, class: class_id }) => {
    console.log(`${id}\t${name}\t${getTitleById(course)}\t${getClassNameById(class_id)}`)
  })
}

showStudentList(students);


