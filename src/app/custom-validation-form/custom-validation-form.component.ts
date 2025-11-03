import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    form,
    Field,
    required,
    minLength,
    validate,
    customError
} from '@angular/forms/signals';

// Step 1: Define form data type
type UserFormData = {
    password: string;
    confirmPassword: string;
};

@Component({
    selector: 'app-custom-validation-form',
    standalone: true,
    imports: [CommonModule, Field],
    templateUrl: './custom-validation-form.component.html',
    styleUrl: './custom-validation-form.component.css'
})
export class CustomValidationFormComponent {
    // Step 2: Create signal with initial data
    userData = signal<UserFormData>({
        password: '',
        confirmPassword: ''
    });

    // Step 3: Create form with custom validation
    userForm = form(this.userData, (path) => {
        // Basic password validation
        required(path.password, { message: 'Password is required' });
        minLength(path.password, 8, { message: 'Password must be at least 8 characters' });

        // CUSTOM VALIDATOR: Check password strength
        validate(path.password, (ctx) => {
            const value = ctx.value();

            // Check if password has uppercase letter
            const hasUpper = /[A-Z]/.test(value);
            // Check if password has lowercase letter  
            const hasLower = /[a-z]/.test(value);
            // Check if password has number
            const hasNumber = /[0-9]/.test(value);

            if (value && (!hasUpper || !hasLower || !hasNumber)) {
                return customError({
                    kind: 'weak_password',
                    message: 'Password must contain uppercase, lowercase, and number'
                });
            }
            return null;
        });

        // Basic confirm password validation
        required(path.confirmPassword, { message: 'Please confirm your password' });

        // CUSTOM VALIDATOR: Check if passwords match
        validate(path.confirmPassword, (ctx) => {
            // Get the password value
            const password = ctx.fieldOf(path.password)().value();
            // Get the confirm password value
            const confirmPassword = ctx.value();

            // Check if they match
            if (confirmPassword && password !== confirmPassword) {
                return customError({
                    kind: 'password_mismatch',
                    message: 'Passwords do not match'
                });
            }
            return null;
        });
    });

    showErrors(fieldErrors: any[], fieldTouched: boolean): boolean {
        return fieldErrors.length > 0 && fieldTouched;
    }

    onSubmit(): void {
        if (!this.userForm().valid()) {
            this.userForm.password().markAsTouched();
            this.userForm.confirmPassword().markAsTouched();
            return;
        }

        alert('Form submitted successfully!');
    }
}
