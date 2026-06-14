import type{StudentFormData} from '../types/StudentFormData';
import type { StudentFormErrors } from '../types/StudentFormErrors';

export function validateStudent(formData: StudentFormData): StudentFormErrors{
    const errors: StudentFormErrors = {
        name: "",
        age: "",
        email: ""
    };

    if (!formData.name.trim()) {
    errors.name = "Name is required";
  }

  if (!formData.email.includes("@")) {
    errors.email = "Invalid email";
  }

  if (!formData.age || Number(formData.age) <= 0) {
    errors.age = "Age must be greater than 0";
  }

  return errors;
}