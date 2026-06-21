import React from 'react'
import { useState } from 'react';
import type{Student} from '../types/Student'
import { Button, TextField, Stack } from '@mui/material';



interface StudentFormProps {
  onAddStudent: (student : Student) => void;
  
}

interface StudentFormData{
    name: string;
    age: string;
    email: string;
}

interface StudentFormErrors{
  name: string;
  age: string;
  email: string;
}

const StudentForm = ({onAddStudent}: StudentFormProps) => {
    const [formData, setFormData] = useState<StudentFormData>({
        name: "",
        age: "",
        email: ""
    });

    const [errors, setErrors] = useState<StudentFormErrors>({
      name: "",
      age: "",
      email: ""
    });

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) =>{
        const {name, value} = event.target;

        setFormData(
            {...formData,
            [name]: value
            }
        );
    }

    function validate(): boolean{
      const newErrors: StudentFormErrors = {
        name: "",
        age: "",
        email: ""
      };

      if(!formData.name.trim()){
        newErrors.name = 'Name is required!';
      }

      if(!formData.email.includes('@')){
        newErrors.email = 'Invalid email address!';
      }

      if (!formData.age || Number(formData.age) <= 0){
        newErrors.age = "Age must be greater than 0";
      }

      setErrors(newErrors);

      return Object.values(newErrors).every(
        (error) => error === "");
    }

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
      event.preventDefault();

      if (!validate()) return;

      const newStudent: Student = {
        id: Date.now(),
        name: formData.name.trim(),
        age: Number(formData.age),
        email: formData.email.trim()
      };

      onAddStudent(newStudent);

      setFormData({
        name: "",
        age: "",
        email: ""
      });

      setErrors({
        name: "",
        age: "",
        email: ""
      });
    }



  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
        label="Name"
        name='name'
        value={formData.name}
        onChange={handleChange}
        error={!!errors.name}
        helperText={errors.name}
        fullWidth
        />

      <TextField
        label="Age"
        name='age'
        type="number"
        value={formData.age}
        onChange={handleChange}
        error={!!errors.age}
        helperText={errors.age}
        fullWidth
        />
      <TextField
        label="Email"
        name='email'
        type="text"
        error={!!errors.email}
        value={formData.email}
        onChange={handleChange}
        helperText={errors.email}
        fullWidth
        />
        {/* <pre>
        {JSON.stringify(formData, null, 2)}
      </pre> */}
      <Button variant='contained' type="submit">Add Student</Button>
      </Stack>
  </form>
  );
}

export default StudentForm