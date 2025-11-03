import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'basic',
        loadComponent: () => import('./weather-form/weather-form.component').then(m => m.WeatherFormComponent)
    },
    {
        path: 'dynamic-arrays',
        loadComponent: () => import('./dynamic-array-form/dynamic-array-form.component').then(m => m.DynamicArrayFormComponent)
    },
    {
        path: 'custom-validation',
        loadComponent: () => import('./custom-validation-form/custom-validation-form.component').then(m => m.CustomValidationFormComponent)
    }
];
