import type {Student} from '../types/Student';

interface StudentCardProps {
    student: Student;
}

function StudentCard({student}: StudentCardProps) {
    return(
        <div>
            <h3>{student.name}</h3>
            <p>Age: {student.age}</p>
            <p>{student.email}</p>
        </div>
    );
}

export default StudentCard;