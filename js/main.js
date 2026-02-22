function addField() {
    const container = document.getElementById("marks-container");
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "Enter Course Mark (0-100)";
    input.min = "0";
    input.max = "100";
    container.appendChild(input);
}

function calculateGPA() {
    const inputs = document.querySelectorAll("#marks-container input");
    let totalPoints = 0;
    let count = 0;

    document.getElementById("error").innerHTML = "";
    document.getElementById("output").innerHTML = "";

    inputs.forEach(input => {
        const mark = parseFloat(input.value);
        if (!isNaN(mark)) {
            totalPoints += convertToGPA(mark);
            count++;
        }
    });

    if (count < 3) {
        document.getElementById("error").innerHTML =
            "Please enter at least 3 course marks.";
        return;
    }

    const gpa = (totalPoints / count).toFixed(2);
    const classification = getClassification(gpa);

    document.getElementById("output").innerHTML =
        "GPA: " + gpa + "<br>Classification: " + classification;
}

function convertToGPA(mark) {
    if (mark >= 80) return 4.0;
    if (mark >= 70) return 3.7;
    if (mark >= 60) return 3.0;
    if (mark >= 50) return 2.0;
    if (mark >= 40) return 1.0;
    return 0.0;
}

function getClassification(gpa) {
    if (gpa >= 3.7) return "First Class";
    if (gpa >= 3.0) return "Second Upper Class";
    if (gpa >= 2.0) return "Second Lower Class";
    if (gpa >= 1.0) return "Pass";
    return "Fail";
}