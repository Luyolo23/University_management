import React from 'react'
import { useState } from 'react';
import type{Student} from '../types/Student'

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
        newErrors.email = 'Invalid email address';
      }

      if (!formData.age || Number(formData.age) <= 0){
        newErrors.age = "Age must be greater than 0";
      }

      setErrors(newErrors);

      return Object.values(newErrors).every(
        (error) => error === "");
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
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
      <div>
        <input
        name='name'
        type="text"
        placeholder='Name'
        value={formData.name}
        onChange={handleChange}
        />
        {errors.name && <p>{errors.name}</p>}
      </div>

      <div>
        <input 
        name='age'
        type="number"
        placeholder='Age'
        value={formData.age}
        onChange={handleChange}
        />
        {errors.age && <p>{errors.age}</p>}
      </div>
      <div>
        <input
        name='email'
        type="text"
        placeholder='Email'
        value={formData.email}
        onChange={handleChange}
        />
        {errors.email && <p>{errors.email}</p>}
      </div>
        {/* <pre>
        {JSON.stringify(formData, null, 2)}
      </pre> */}
      <button type="submit">Add Student</button>
  </form>
  );
}

export default StudentForm