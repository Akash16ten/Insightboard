function StudentCard({ student }) {
  return (
    <div className="student-card">

      <h3>{student.name}</h3>
      <p>Department: {student.dept}</p>
      <p>Marks: {student.marks}</p>
      <p>Attendance: {student.attendance}%</p>
    </div>
  );
}

export default StudentCard;
