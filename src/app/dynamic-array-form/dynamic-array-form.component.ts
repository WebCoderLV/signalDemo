import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { applyEach, Field, form, minLength, required } from '@angular/forms/signals';

// Step 1: Define a location type
type Location = {
    city: string;
    country: string;
};

@Component({
    selector: 'app-dynamic-array-form',
    standalone: true,
    imports: [CommonModule, Field],
    templateUrl: './dynamic-array-form.component.html',
    styleUrl: './dynamic-array-form.component.css'
})
export class DynamicArrayFormComponent {
    // Step 2: Create signal with array of locations
    locations = signal<Location[]>([
        { city: '', country: '' }  // Start with one empty location
    ]);

    // Step 3: Create form with array validation using applyEach
    locationForm = form(this.locations, (path) => {
        // applyEach validates EACH item in the array
        applyEach(path, (location) => {
            required(location.city, { message: 'City is required' });
            minLength(location.city, 2, { message: 'At least 2 characters' });

            required(location.country, { message: 'Country is required' });
            minLength(location.country, 2, { message: 'At least 2 characters' });
        });
    });

    // Step 4: Add a new location to the array
    addLocation(): void {
        this.locations.update(currentLocations => [
            ...currentLocations,
            { city: '', country: '' }
        ]);
    }

    // Step 5: Remove a location by index
    removeLocation(index: number): void {
        this.locations.update(currentLocations =>
            currentLocations.filter((_, i) => i !== index)
        );
    }

    // Helper: Show errors only if field is touched
    showErrors(fieldErrors: any[], fieldTouched: boolean): boolean {
        return fieldErrors.length > 0 && fieldTouched;
    }

    // Step 6: Handle form submission
    onSubmit(): void {
        if (!this.locationForm().valid()) {
            // Mark all fields as touched to show errors
            for (const location of this.locationForm) {
                location.city().markAsTouched();
                location.country().markAsTouched();
            }
            return;
        }

        const data = this.locations();
        alert(`Form submitted with ${data.length} location(s)!`);
    }
}
