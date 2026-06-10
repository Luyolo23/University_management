import React from 'react'
import { useState } from 'react';

interface StudentFormData{
    name: string;
    age: string;
    email: string;
}

const StudentForm = ({onAddStudent}) => {
    const [formData, setFormData] = useState<StudentFormData>({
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


  return (
    <div>
        <input
        name='name'
        type="text"
        placeholder='Name'
        value={formData.name}
        onChange={handleChange}
        />
        <br />

        <input 
        name='age'
        type="number"
        placeholder='Age'
        value={formData.age}
        onChange={handleChange}
        />

        <br />

        <input
        name='email'
        type="text"
        placeholder='Email'
        value={formData.email}
        onChange={handleChange} 
        />

        <pre>
        {JSON.stringify(formData, null, 2)}
      </pre>
    </div>
  )
}

export default StudentForm