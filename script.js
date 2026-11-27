
let students = [];

// Load student details from MySQL database
async function loadStudents() {
    try {
        const response = await fetch("api.php");

        if (!response.ok) {
            throw new Error("Server Error");
        }

        students = await response.json();

        const dropdown = document.getElementById("student");

        dropdown.innerHTML =
            '<option value="">Select Student</option>';

        students.forEach((student, index) => {
            const option = document.createElement("option");
            option.value = index;
            option.textContent = student.name;
            dropdown.appendChild(option);
        });

    } catch (error) {
        alert("Database connection failed!");
        console.error(error);
    }
}

// Display selected student details
function fillDetails() {
    const index = document.getElementById("student").value;

    if (index === "") return;

    const student = students[index];

    document.getElementById("studentName").value = student.name;
    document.getElementById("regNo").value = student.regNo;

    document.getElementById("tamil").value = student.marks[0];
    document.getElementById("english").value = student.marks[1];
    document.getElementById("computer").value = student.marks[2];
    document.getElementById("maths").value = student.marks[3];
    document.getElementById("networks").value = student.marks[4];
}

// Calculate total, percentage, result and rank
function calculateMarks() {
    const index = document.getElementById("student").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    const student = students[index];

    const marks = [
        Number(document.getElementById("tamil").value),
        Number(document.getElementById("english").value),
        Number(document.getElementById("computer").value),
        Number(document.getElementById("maths").value),
        Number(document.getElementById("networks").value)
    ];

    if (marks.some(mark => !Number.isInteger(mark) || mark < 0 || mark > 100)) {
        alert("Enter valid marks between 0 and 100");
        return;
    }

    const total = marks.reduce((a, b) => a + b, 0);
    const percentage = total / 5;
    const result = marks.some(mark => mark < 35) ? "FAIL" : "PASS";

    const ranking = students.map(s => ({
        name: s.name,
        regNo: s.regNo,
        total: s.marks.reduce((a, b) => a + Number(b), 0)
    })).sort((a, b) => b.total - a.total);

    const rank = ranking.findIndex(s => s.regNo === student.regNo) + 1;

    window.currentResult = {
        name: student.name,
        regNo: student.regNo,
        total: total,
        percentage: percentage.toFixed(2),
        result: result,
        rank: rank
    };

    document.getElementById("result").innerHTML = `
        <h3>Student Result</h3>
        <p>Student Name: ${student.name}</p>
        <p>Register Number: ${student.regNo}</p>
        <p>Total Marks: ${total} / 500</p>
        <p>Percentage: ${percentage.toFixed(2)}%</p>
        <p>Result: ${result}</p>
        <p>Rank: ${rank}</p>
    `;
}

// Prepare result message
function getResultMessage() {
    if (!window.currentResult) {
        alert("Please calculate result first!");
        return "";
    }

    const r = window.currentResult;

    return `Student Mark & Rank Entry System

Student Name: ${r.name}
Register Number: ${r.regNo}
Total Marks: ${r.total}/500
Percentage: ${r.percentage}%
Result: ${r.result}
Rank: ${r.rank}`;
}

// Share through Email
function shareByEmail() {
    const message = getResultMessage();
    if (!message) return;

    const email = document.getElementById("shareEmailId").value.trim();

    if (!email || !email.includes("@")) {
        alert("Enter valid Email ID");
        return;
    }

    window.location.href =
        "mailto:" + email +
        "?subject=Student Result&body=" +
        encodeURIComponent(message);
}

// Share through WhatsApp
function shareByWhatsApp() {
    const message = getResultMessage();
    if (!message) return;

    const phone = document.getElementById("sharePhone").value.trim();

    if (!/^\d{10,15}$/.test(phone)) {
        alert("Enter valid number with country code");
        return;
    }

    window.open(
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message),
        "_blank"
    );
}

// Download result as PDF using Print
function downloadResultPDF() {
    if (!window.currentResult) {
        alert("Please calculate result first!");
        return;
    }

    window.print();
}

// Load data when page opens
document.addEventListener("DOMContentLoaded", loadStudents);
