import React from 'react'
import type { Student } from './types/Student';
import StudentCard from './components/StudentCard';
import {useState} from 'react';
import StudentForm from './components/StudentForm';

const App = () => {

  const [students, setStudents] = useState<Student[]>([]);

const addStudent = (student: Student) => {
  setStudents([...students, student]);
}

  console.log(students)
  return (
    <div>
      <h1>Student Dashboard</h1>

      <button onClick={() => setStudents([...students, 
        {
          id: 4,
          name: "New student",
          age: 20,
          email: "new@gmail.com",
        },
      ])}>
        Add Student
      </button>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          />
      ))

      }
      <StudentForm onAddStudent={addStudent}/>
    </div>
  )
}

export default App