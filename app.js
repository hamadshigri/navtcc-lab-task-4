// 1. Count how many users are enrolled in each course using only for loops.2. Display each course with the number of students enrolled.3. Print the most popular course with the highest number of students.

const users = [
  { name: "Alice", courses: ["Math", "Science", "English"] },
  { name: "Bob", courses: ["Math", "Art"] },
  { name: "Charlie", courses: ["Science", "Math", "History"] },
  { name: "David", courses: ["Math", "English"] },
  { name: "Eve", courses: ["Art", "Science"] }
];

let courseCount = {};

for (let i = 0; i < users.length; i++) {
  for (let j = 0; j < users[i].courses.length; j++) {
    let course = users[i].courses[j];
    if (courseCount[course]) {
      courseCount[course]++;
    } else {
      courseCount[course] = 1;
    }
  }
}

for (let course in courseCount) {
  console.log(course, ":", courseCount[course], "students");
}

let maxCourse = "";
let maxStudents = 0;

for (let course in courseCount) {
  if (courseCount[course] > maxStudents) {
    maxStudents = courseCount[course];
    maxCourse = course;
  }
}

console.log("Most popular course:", maxCourse, "with", maxStudents, "students");

