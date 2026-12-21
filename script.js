
let students = [
    {id: 1, name: "Asha", subject: "CS", mark: 92},
    {id: 2, name: "Ravi", subject: "Maths", mark: 84}
];

// Grade
function getGrade(mark) {
    if (mark >= 90) return "A";
    if (mark >= 80) return "B";
    if (mark >= 70) return "C";
    return "D";
}

// Add Student
function addStudent() {
    let name = document.getElementById("name").value;
    let subject = document.getElementById("subject").value;
    let mark = Number(document.getElementById("mark").value);

    if (name === "" || subject === "") {
        alert("Enter details");
        return;
    }

    students.push({id: Date.now(), name, subject, mark});
    displayStudents();
}

// Display and Search
function displayStudents() {
    let search = document.getElementById("search").value.toLowerCase();
    let records = document.getElementById("records");
    records.innerHTML = "";

    students.forEach(s => {
        if (s.name.toLowerCase().includes(search) ||
            s.subject.toLowerCase().includes(search)) {
            records.innerHTML += `
                <p>${s.name} - ${s.subject} - ${s.mark}
                - ${getGrade(s.mark)}
                <button onclick="deleteStudent(${s.id})">Delete</button></p>`;
        }
    });

    calculateSummary();
}

// Delete
function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    displayStudents();
}

// Summary
function calculateSummary() {
    let total = 0, highest = 0;

    students.forEach(s => {
        total += s.mark;
        if (s.mark > highest) highest = s.mark;
    });

    document.getElementById("summary").innerHTML =
        "Total: " + students.length +
        "<br>Average: " + (students.length ? total / students.length : 0) +
        "<br>Highest: " + highest;
}

// Export JSON
function exportJSON() {
    let blob = new Blob([JSON.stringify(students)]);
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.json";
    link.click();
}

// Import JSON
function importJSON(event) {
    let file = event.target.files[0];
    let reader = new FileReader();

    reader.onload = function() {
        students = JSON.parse(reader.result);
        displayStudents();
    };

    if (file) reader.readAsText(file);
}

// Reset
function resetData() {
    students = [
        {id: 1, name: "Asha", subject: "CS", mark: 92},
        {id: 2, name: "Ravi", subject: "Maths", mark: 84}
    ];
    displayStudents();
}

displayStudents();
