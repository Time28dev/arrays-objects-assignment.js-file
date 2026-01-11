
// QUESTION 1: Create Student Objects
const students = [
  { id: 1, 
    name: "Alice Johnson", 
    age: 20, 
    grades: [85, 92, 78] },
  { id: 2, 
    name: "Brian Smith", 
    age: 22, 
    grades: [60, 65, 70] },
  { id: 3, 
    name: "Cynthia Adams", 
    age: 19, 
    grades: [45, 55, 50] },
  { id: 4, 
    name: "Daniel Okoye", 
    age: 21, 
    grades: [88, 90, 94] },
  { id: 5,
     name: "Esther Bello", 
     age: 23, 
     grades: [72, 68, 75] }
];

// QUESTION 2: Calculate Averages
function calculateAverage(grades) {
  const sum = grades.reduce((total, grade) => total + grade, 0);
  return Number((sum / grades.length).toFixed(2));
}

const studentsWithAverage = students.map(student => ({
  ...student,
  average: calculateAverage(student.grades)
}));

console.log("Students with Average:", studentsWithAverage);

// QUESTION 3: Filter Passing Students
function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passingStudents = getPassingStudents(studentsWithAverage);
console.log("Passing Students:", passingStudents);

// QUESTION 4: Calculate Class Average
function calculateClassAverage(students) {
  const totalAverage = students.reduce((sum, student) => sum + student.average, 0);
  return Number((totalAverage / students.length).toFixed(2));
}

const classAverage = calculateClassAverage(studentsWithAverage);
console.log("Class Average:", classAverage);

// QUESTION 5: Find Student by ID
function findStudentById(students, id) {
  return students.find(student => student.id === id) || null;
}

const foundStudent = findStudentById(studentsWithAverage, 3);
console.log("Student with ID 3:", foundStudent);



