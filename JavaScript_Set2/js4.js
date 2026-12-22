
const students = [
    { name: "Sherin", marks: 52 },
    { name: "Sharon", marks: 98 },
    { name: "Jeffry", marks: 67 }
];

function question4() {
    const studentsWithGrades = students.map(student => {
        let grade;

        if (student.marks >= 90) {
            grade = "A";
        } else if (student.marks >= 60) {
            grade = "B";
        } else {
            grade = "C";
        }

        return { ...student, grade };
    });

    console.log("Students with grades:", studentsWithGrades);
    console.log("Original student list:", students);
}

module.exports = question4;
