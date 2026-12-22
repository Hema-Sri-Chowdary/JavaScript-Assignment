
function checkEvenOdd(num) {

    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

function question1() {
    console.log("10 is", checkEvenOdd(10));
    console.log("7 is", checkEvenOdd(7));
}

module.exports = question1;
