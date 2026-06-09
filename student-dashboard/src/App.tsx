import React from 'react'
import type { Student } from './types/Student';

const App = () => {

  const students: Student[] =[

    {
      id: 1,
      name: "John Doe",
      age: 27,
      email: "john.doe@gmail.com"
    },
    {
      id: 2,
      name: "Jane Doe",
      age: 29,
      email: "janedoe@gmail.com"
    },
    {
      id: 3,
      name: "Peter Parker",
      age: 32,
      email: "pparker@webster.com"
    }
  ];

  console.log(students)
  return (
    <div>
      <h1>Student Dashboard</h1>
      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>{student.age}</p>
          <p>{student.email}</p>
        </div>
      ))

      }
    </div>
  )
}

export default App