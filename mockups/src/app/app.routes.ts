import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'onboarding',
    title: 'Onboarding mockups',
    loadComponent: () =>
      import('./galleries/onboarding/onboarding').then((m) => m.OnboardingGallery),
  },
  {
    path: 'application',
    title: 'Application mockups',
    loadComponent: () =>
      import('./galleries/application/application').then((m) => m.ApplicationGallery),
  },
  { path: '**', redirectTo: 'onboarding' },
];
