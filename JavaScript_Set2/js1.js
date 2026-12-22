
const students = [
    { name: "Sherin", marks: 52 },
    { name: "Sharon", marks: 98 },
    { name: "Jeffry", marks: 67 }
];

function question1() {
    const passedStudents = students.filter(student => student.marks >= 40);

    console.log("Students who passed:", passedStudents.map(student => student.name));
}

module.exports = question1;
