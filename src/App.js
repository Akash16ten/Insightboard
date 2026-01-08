import { useState } from "react";
import StudentCard from "./components/StudentCard";
import studentsData from "./data/students";
import "./App.css";

function App() {
  const [students, setStudents] = useState(studentsData);

  const averageMarks =
  Math.round(
    students.reduce((sum, s) => sum + s.marks, 0) / students.length
  );

const topper = students.reduce((top, s) =>
  s.marks > top.marks ? s : top
);


  return (
      <div className="app">
      <h1>InsightBoard</h1>
      <p>Interactive Student Analytics Dashboard</p>

<div className="dashboard">
  <h3>📊 Dashboard</h3>
  <p>Average Marks: {averageMarks}</p>
  <p>Topper: {topper.name} ({topper.marks})</p>
</div>

      <div className="student-list">
  {students.map((student) => (
    <StudentCard key={student.id} student={student} />
  ))}
</div>

    </div>
  );
}

export default App;
