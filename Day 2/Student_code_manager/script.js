let student = [];

let nameInput = document.getElementById('name');
let marksInput = document.getElementById('marks');
let addBtn = document.getElementById('addBtn');
let showAllBtn = document.getElementById('showAll');
let showPassesBtn = document.getElementById('showPasses');
let totalMarksBtn = document.getElementById('totalMarks');
let studentTable = document.getElementById('tableBody'); 
let result = document.getElementById('result');

// Add students
addBtn.addEventListener('click', () => {

    let name = nameInput.value;
    let marks = Number(marksInput.value); 

    if (name === "" || marks === "") {
        alert("Please enter both name and marks");
        return;
    }

    student.push({ name, marks });

    nameInput.value = "";
    marksInput.value = "";
});
// Function to display students in table
function displayStudents(list) {

    studentTable.innerHTML = "";

    list.forEach((student) => {

        let row = document.createElement('tr');

        let nameCell = document.createElement('td');
        let marksCell = document.createElement('td');

        nameCell.textContent = student.name;
        marksCell.textContent = student.marks;

        row.appendChild(nameCell);
        row.appendChild(marksCell);

        studentTable.appendChild(row);
    });
}

// Show all students
showAllBtn.addEventListener('click', () => {
    document.querySelector("table").style.display = "table";  
    displayStudents(student);
});


// Show passed students
showPassesBtn.addEventListener('click', () => {
    document.querySelector("table").style.display = "table";
    let passed = student.filter((s) => s.marks >= 40);
    displayStudents(passed);
});

/*/ Show all students
showAllBtn.addEventListener('click', () => {

    studentList.innerHTML = "";

    student.forEach((student) => {
        let li = document.createElement('li');
        li.textContent = `${student.name} - ${student.marks}`;
        studentList.appendChild(li);
    });

});


// Show passed students
showPassesBtn.addEventListener('click', () => {

    studentList.innerHTML = "";

    student.forEach((student) => {

        if (student.marks >= 40) {
            let li = document.createElement('li');
            li.textContent = `${student.name} - ${student.marks}`;
            studentList.appendChild(li);
        }

    });

});/*/


// Total marks
totalMarksBtn.addEventListener('click', () => {

    let total = 0;

    student.forEach((student) => {
        total += student.marks;
    });

    result.textContent = "Total Marks: " + total;
});


