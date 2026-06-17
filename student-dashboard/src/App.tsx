import React from 'react'
import type { Student } from './types/Student';
import StudentCard from './components/StudentCard';
import {useState, useEffect} from 'react';
import StudentForm from './components/StudentForm';
import {Container, Grid, Paper, Typography, TextField} from '@mui/material';

const App = () => {

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

const addStudent = (student: Student) => {
  setStudents([...students, student]);
}

const filteredStudents = students.filter((student) => student.name
  .toLowerCase()
  .includes(searchTerm.toLowerCase()));

useEffect(() => {
  const storedStudents = localStorage.getItem("students");

  if (storedStudents){
    setStudents(JSON.parse(storedStudents));
  }
}, []);

useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);

function deleteStudent(id: number){
  setStudents(
    students.filter(student => student.id !== id)
  );
}

  useEffect(() => {
  setTimeout(() => {
    setStudents([
      {
        id: 1,
        name: "John Doe",
        email: "john@gmail.com",
        age: 22,
      },
      {
        id: 2,
        name: "Sarah Smith",
        email: "sarah@gmail.com",
        age: 24,
      },
    ]);

    setLoading(false);
  }, 2000);
}, []);

  console.log(students)
  return (
    <Container maxWidth="lg">
      <Typography variant='h3' component="h1" gutterBottom>Student Dashboard</Typography>

      <Grid container spacing={3}>
      <Grid size={{xs: 12, md: 4}}>
        <Paper sx={{p: 2}}>
          <StudentForm onAddStudent={addStudent}/>
        </Paper>
      </Grid>
      
      <Grid size={{xs: 12, md: 8}}>
        <TextField
          label="Search Students"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          fullWidth
        />

        <Grid container spacing={2}>
      {filteredStudents.map((student) => (
        <Grid key={student.id} size={{xs: 12}}>
        <StudentCard 
        onDelete={deleteStudent}
          student={student}/>
          </Grid>
      ))}
      </Grid>
      </Grid>
      </Grid>
    </Container>
  )
}

export default App;