import type {Student} from '../types/Student';
import {Card, CardContent, Typography} from "@mui/material";

interface StudentCardProps {
    student: Student;
}

function StudentCard({student}: StudentCardProps) {
    return(
        <Card>
            <CardContent>
                <Typography variant='h6'>
                {student.name}
                </Typography>
                <Typography variant='body1'>
                Age: {student.age}
                </Typography>
                <Typography variant='body2'>
                {student.email}
                </Typography>
            </CardContent>
        </Card>
    );
}

export default StudentCard;