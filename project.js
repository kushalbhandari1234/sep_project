function calculateResult() {

    let name = document.getElementById("studentName").value;

    let maths = Number(document.getElementById("maths").value);
    let physics = Number(document.getElementById("physics").value);
    let chemistry = Number(document.getElementById("chemistry").value);
    let computer = Number(document.getElementById("computer").value);
    let english = Number(document.getElementById("english").value);

    if (name === "") {
        alert("Please enter the student's name.");
        return;
    }

    if (
        maths < 0 || maths > 100 ||
        physics < 0 || physics > 100 ||
        chemistry < 0 || chemistry > 100 ||
        computer < 0 || computer > 100 ||
        english < 0 || english > 100
    ) {
        alert("Marks must be between 0 and 100.");
        return;
    }

    let total = maths + physics + chemistry + computer + english;

    let percentage = (total / 500) * 100;

    let grade;

    if (percentage >= 80) {
        grade = "A+";
    }
    else if (percentage >= 70) {
        grade = "A";
    }
    else if (percentage >= 60) {
        grade = "B+";
    }
    else if (percentage >= 50) {
        grade = "B";
    }
    else if (percentage >= 40) {
        grade = "C";
    }
    else {
        grade = "F";
    }

    let result;

    if (percentage >= 40) {
        result = "PASS";
    }
    else {
        result = "FAIL";
    }

    document.getElementById("resultName").textContent = name;
    document.getElementById("total").textContent = total;
    document.getElementById("percentage").textContent = percentage.toFixed(2);
    document.getElementById("grade").textContent = grade;
    document.getElementById("passFail").textContent = result;
}


function resetCalculator() {

    document.getElementById("studentName").value = "";
    document.getElementById("maths").value = "";
    document.getElementById("physics").value = "";
    document.getElementById("chemistry").value = "";
    document.getElementById("computer").value = "";
    document.getElementById("english").value = "";

    document.getElementById("resultName").textContent = "-";
    document.getElementById("total").textContent = "-";
    document.getElementById("percentage").textContent = "-";
    document.getElementById("grade").textContent = "-";
    document.getElementById("passFail").textContent = "-";
}