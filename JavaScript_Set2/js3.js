
const students = [
    { name: "Sherin", marks: 52 },
    { name: "Sharon", marks: 98 },
    { name: "Jeffry", marks: 67 }
];

function question3() {
    const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);

    console.log("Students sorted by marks:", sortedStudents);
}

module.exports = question3;
