// ===========================
// Student Management System
// ===========================

// Global Variables
let schoolName = "ABC Public School";
let students = ["Ali", "Ahmed", "Sara", "Ayesha", "Usman"];

// Function
function studentSystem() {

    // Local Variables
    let studentName = prompt("Enter Student Name:");
    let marks = Number(prompt("Enter Marks (0-100):"));
    let attendance = Number(prompt("Enter Attendance Percentage:"));

    let found = false;

    // Loop
    for (let i = 0; i < students.length; i++) {

        if (students[i].toLowerCase() === studentName.toLowerCase()) {

            found = true;

            let rollNumber = 1001 + i;

            let grade = "";

            // Comparison Operators
            if (marks >= 90) {
                grade = "A+";
            } else if (marks >= 80) {
                grade = "A";
            } else if (marks >= 70) {
                grade = "B";
            } else if (marks >= 60) {
                grade = "C";
            } else if (marks >= 50) {
                grade = "D";
            } else {
                grade = "Fail";
            }

            // Logical Operators
            let status = "";

            if (marks >= 50 && attendance >= 75) {
                status = "Pass & Eligible for Exam";
            } else if (marks < 50 || attendance < 75) {
                status = "Not Eligible";
            }

            console.log("School:", schoolName);
            console.log("Student:", students[i]);
            console.log("Roll Number:", rollNumber);
            console.log("Marks:", marks);
            console.log("Attendance:", attendance + "%");
            console.log("Grade:", grade);
            console.log("Status:", status);

            alert(
                "School: " + schoolName +
                "\nStudent: " + students[i] +
                "\nRoll No: " + rollNumber +
                "\nMarks: " + marks +
                "\nAttendance: " + attendance + "%" +
                "\nGrade: " + grade +
                "\nStatus: " + status
            );

            break;
        }
    }

    if (!found) {
        alert("Student Not Found!");
    }
}

// Function Call
studentSystem();