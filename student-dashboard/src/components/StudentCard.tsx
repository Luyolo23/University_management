import type {Student} from '../types/Student';
import {Card, Button, CardContent, Typography} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

interface StudentCardProps {
    student: Student;
    onDelete: (id: number) => void;
}

function StudentCard({student, onDelete}: StudentCardProps) {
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
            <Button variant='outlined' color='error' startIcon={<DeleteIcon/>} onClick={()=> onDelete(student.id)}>Delete</Button>

        </Card>
    );
}

export default StudentCard;