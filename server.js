
const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const app = express();
const PORT = 3000;

// JSON storage file
const dataFile = path.join(__dirname, "students.json");

// Middleware
app.use(express.json());
// Serve frontend files from the root
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "script.js"));
});

// Function to read students
async function getStudents() {
    const data = await fs.readFile(dataFile, "utf8");
    return JSON.parse(data);
}

// GET: Retrieve all students
app.get("/api/students", async (req, res) => {
    try {
        const students = await getStudents();

        res.status(200).json(students);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve students"
        });
    }
});

// POST: Add a new student
app.post("/api/students", async (req, res) => {
    try {
        const name = req.body.name?.trim();

        // Validate student name
        if (!name) {
            return res.status(400).json({
                message: "Student name is required"
            });
        }

        // Read existing students
        const students = await getStudents();

        // Create new student
        const newStudent = {
            id: Date.now(),
            name: name
        };

        // Add student to array
        students.push(newStudent);

        // Save updated records
        await fs.writeFile(
            dataFile,
            JSON.stringify(students, null, 4)
        );

        res.status(201).json({
            message: "Student added successfully!",
            student: newStudent
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to add student"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
