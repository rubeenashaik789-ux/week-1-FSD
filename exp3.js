"use strict";
//  Type Annotations
let studentname = "Rubeena";
let rollNo = 101;
let marks = 85;
let passed = true;
function displayStudent(name, roll, marksObtained, result) {
    console.log("----- Student Details -----");
    console.log("Name:", name);
    console.log("Roll Number:", roll);
    console.log("Marks:", marksObtained);
    console.log("Passed:", result);
}
displayStudent(studentname, rollNo, marks, passed);
// Function with a return type
function calculatePercentage(marks, total) {
    return (marks / total) * 100;
}
let percentage = calculatePercentage(85, 100);
console.log("Percentage:", percentage + "%");
