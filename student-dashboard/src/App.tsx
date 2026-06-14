import React from 'react'
import type { Student } from './types/Student';
import StudentCard from './components/StudentCard';
import {useState} from 'react';
import StudentForm from './components/StudentForm';
import {Container, Grid, Paper, Typography} from '@mui/material';

const App = () => {

  const [students, setStudents] = useState<Student[]>([]);

const addStudent = (student: Student) => {
  setStudents([...students, student]);
}

  console.log(students)
  return (
    <Container maxWidth="lg">
      <Typography variant='h3' component="h1" gutterBottom>
        Student Dashboard</Typography>

      <Grid container spacing={3}>
      <Grid size={{xs: 12, md: 4}}>
        <Paper sx={{p: 2}}>
          <StudentForm onAddStudent={addStudent}/>
        </Paper>
      </Grid>
      
      <Grid size={{xs: 12, md: 8}}>
        <Grid container spacing={2}>
      {students.map((student) => (
        <Grid key={student.id} size={{xs: 12}}>
        <StudentCard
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