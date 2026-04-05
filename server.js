const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory "database"
let students = [];

// Simulate async DB operation
const simulateDBOperation = (delay = 1000) => {
  return new Promise((resolve) => {
    setTimeout(resolve, delay);
  });
};

// GET /students - Retrieve all students
app.get('/students', async (req, res) => {
  try {
    console.log('Fetching students from DB...');
    await simulateDBOperation();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// POST /students - Add a new student
app.post('/students', async (req, res) => {
  try {
    const { name, age, grade } = req.body;
    
    if (!name || !age || !grade) {
      return res.status(400).json({ error: 'Name, age, and grade are required' });
    }

    console.log('Adding student to DB...');
    await simulateDBOperation(1500);

    const newStudent = {
      id: students.length + 1,
      name,
      age: parseInt(age),
      grade
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add student' });
  }
});

app.listen(port, () => {
  console.log(`Student records app listening at http://localhost:${port}`);
  console.log(`Test routes:`);
  console.log(`GET  http://localhost:${port}/students`);
  console.log(`POST http://localhost:${port}/students (body: {"name":"John","age":20,"grade":"A"})`);
});
