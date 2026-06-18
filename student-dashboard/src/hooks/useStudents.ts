import { useEffect, useState } from "react";
import type{ Student } from "../types/Student";

export function useStudents(){
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
        const storedStudents = localStorage.getItem("students");

        if(storedStudents){
            setStudents(JSON.parse(storedStudents));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

    function addStudent(student: Student){
        setStudents((currentStudents) => [
            ...currentStudents, student,
        ]);
    }

    function deleteStudent(id: number){
        setStudents((currentStudents) => 
            currentStudents.filter(
                (student) => student.id !== id
            )
        );
    }

    return {
        students, 
        addStudent, 
        deleteStudent,
    };
}