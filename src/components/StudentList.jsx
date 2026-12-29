
import StudentCard from "./StudentCard";

export default function StudentList({ students, onView }) {
  return (
    <ul className="student-list" aria-label="Student records">
      {students.map((student) => (
        <li key={student.registerNumber}>
          <StudentCard
            student={student}
            onView={onView}
          />
        </li>
      ))}
    </ul>
  );
}
