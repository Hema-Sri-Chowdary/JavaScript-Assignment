
const students = [
    { name: "Sherin", marks: 52 },
    { name: "Sharon", marks: 98 },
    { name: "Jeffry", marks: 67 }
];

function question2() {
    const total = students.reduce((sum, student) => {
        return sum + student.marks;
    }, 0);

    const average = total / students.length;

    console.log("Class Average:", average.toFixed(2));
}

module.exports = question2;
