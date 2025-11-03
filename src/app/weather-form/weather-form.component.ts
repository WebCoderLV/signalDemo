import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { form, Field, required, minLength } from '@angular/forms/signals';

// Step 1: Define the shape of our form data
type WeatherFormData = {
    city: string;
    country: string;
};

@Component({
    selector: 'app-weather-form',
    standalone: true,
    imports: [CommonModule, Field],
    templateUrl: './weather-form.component.html',
    styleUrl: './weather-form.component.css'
})
export class WeatherFormComponent {
    // Step 2: Create a signal with initial empty data
    weatherData = signal<WeatherFormData>({
        city: '',
        country: ''
    });

    // Step 3: Create a form from the signal and add validation rules
    weatherForm = form(this.weatherData, (path) => {
        // Validate city field
        required(path.city, { message: 'City is required' });
        minLength(path.city, 2, { message: 'Must be at least 2 characters' });

        // Validate country field
        required(path.country, { message: 'Country is required' });
        minLength(path.country, 2, { message: 'Must be at least 2 characters' });
    });

    // Step 4: Track form submission
    isSubmitting = signal(false);

    // Helper function to check if we should show errors
    showErrors(fieldErrors: any[], fieldTouched: boolean): boolean {
        return fieldErrors.length > 0 && fieldTouched;
    }

    // Step 5: Handle form submission
    onSubmit(): void {
        // Check if form is valid
        if (!this.weatherForm().valid()) {
            // Mark all fields as touched to show errors
            this.weatherForm.city().markAsTouched();
            this.weatherForm.country().markAsTouched();
            return;
        }

        // Set submitting state
        this.isSubmitting.set(true);

        // Get the form data
        const data = this.weatherData();

        // Simulate saving (in real app, this would be an API call)
        setTimeout(() => {
            alert(`Weather query submitted for ${data.city}, ${data.country}!`);
            this.isSubmitting.set(false);

            // Reset form
            this.weatherData.set({ city: '', country: '' });
        }, 1000);
    }
}
