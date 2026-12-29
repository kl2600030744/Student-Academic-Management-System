
import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import { students } from "./data/students";
import "./App.css";

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDetails = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const closeDetails = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <>
      <Header
        title="Student Academic Management System"
        total={students.length}
      />

      <main>
        <StudentList
          students={students}
          onView={openDetails}
        />
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={closeDetails}
        title="Student Details"
      >
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>
    </>
  );
}
