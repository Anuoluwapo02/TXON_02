
const studentList = document.getElementById("studentList");
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentCount = document.getElementById("studentCount");
const message = document.getElementById("message");
const addButton = document.getElementById("addButton");

// GET: Load all students
async function loadStudents() {

    try {

        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        const students = await response.json();

        // Clear existing list
        studentList.innerHTML = "";

        // Update student count
        studentCount.textContent =
            `${students.length} Students`;

        // Check if list is empty
        if (students.length === 0) {

            studentList.textContent =
                "No students registered yet.";

            return;
        }

        // Display students
        students.forEach(student => {

            const card = document.createElement("div");
            card.className = "student-card";

            const avatar = document.createElement("div");
            avatar.className = "student-avatar";

            avatar.textContent =
                student.name.charAt(0).toUpperCase();

            const name = document.createElement("span");
            name.className = "student-name";

            name.textContent = student.name;

            card.appendChild(avatar);
            card.appendChild(name);

            studentList.appendChild(card);

        });

    } catch (error) {

        studentList.textContent =
            "Unable to load students. Please try again.";

        console.error(error);
    }
}

// POST: Add a new student
studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = studentName.value.trim();

    if (!name) {

        message.textContent =
            "Please enter a student name.";

        message.className = "error";

        return;
    }

    try {

        addButton.disabled = true;
        addButton.textContent = "Adding...";

        const response = await fetch("/api/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name
            })

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        message.textContent = result.message;
        message.className = "success";

        // Clear input
        studentForm.reset();

        // Refresh list automatically
        await loadStudents();

    } catch (error) {

        message.textContent = error.message;
        message.className = "error";

    } finally {

        addButton.disabled = false;
        addButton.textContent = "Add Student";

    }

});

// Load students when page opens
loadStudents();
