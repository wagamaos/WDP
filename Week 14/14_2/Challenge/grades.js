const fs = require('fs');
const path = require('path');

const studentsPath = path.join(__dirname, 'students.json');

function readStudents() {
  let contents;

  try {
    contents = fs.readFileSync(studentsPath, 'utf8');
  } catch (error) {
    throw new Error(`Could not read students.json: ${error.message}`);
  }

  let students;
  try {
    students = JSON.parse(contents);
  } catch (error) {
    throw new Error(`students.json is not valid JSON: ${error.message}`);
  }

  if (!Array.isArray(students) || students.length === 0) {
    throw new Error('students.json must contain a non-empty array of students.');
  }

  students.forEach((student, index) => {
    if (!student || typeof student.name !== 'string' || !student.name.trim()) {
      throw new Error(`Student ${index + 1} must have a non-empty name.`);
    }

    if (
      !Array.isArray(student.scores) ||
      student.scores.length !== 3 ||
      student.scores.some((score) => !Number.isFinite(score) || score < 0 || score > 100)
    ) {
      throw new Error(`Student ${index + 1} must have exactly three scores from 0 to 100.`);
    }
  });

  return students;
}

function calculateAverage(scores) {
  return scores.reduce((total, score) => total + score, 0) / scores.length;
}

try {
  const students = readStudents();

  console.log('Student Grade Calculator');
  console.log('------------------------');
  students.forEach((student) => {
    console.log(`${student.name.trim()}: ${calculateAverage(student.scores).toFixed(2)}%`);
  });
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
