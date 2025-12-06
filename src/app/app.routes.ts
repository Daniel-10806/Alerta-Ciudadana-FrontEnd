import { Routes } from '@angular/router';

export const routes: Routes = [
    // LOGIN
    {
        path: 'auth',
        loadComponent: () =>
            import('./features/auth/login/login.component').then(m => m.LoginComponent)
    },

    // REGISTER
    {
        path: 'register',
        loadComponent: () =>
            import('./features/auth/register/register.component').then(m => m.RegisterComponent)
    },

    // CITIZEN ROUTES
    {
        path: 'citizen/dashboard',
        loadComponent: () =>
            import('./features/citizen/dashboard/citizen-dashboard.component').then(m => m.CitizenDashboardComponent)
    },
    {
        path: 'citizen/create',
        loadComponent: () =>
            import('./features/citizen/create-alert/create-alert.component').then(m => m.CreateAlertComponent)
    },
    {
        path: 'citizen/history',
        loadComponent: () =>
            import('./features/citizen/alert-history/alert-history.component').then(m => m.AlertHistoryComponent)
    },

    // OFFICER ROUTES
    {
        path: 'officer/dashboard',
        loadComponent: () =>
            import('./features/officer/dashboard/officer-dashboard.component').then(m => m.OfficerDashboardComponent)
    },
    {
        path: 'officer/pending',
        loadComponent: () =>
            import('./features/officer/pending-alerts/pending-alerts.component').then(m => m.PendingAlertsComponent)
    },
    {
        path: 'officer/alert/:id',
        loadComponent: () =>
            import('./features/officer/alert-details/alert-details.component').then(m => m.AlertDetailsComponent)
    },

    // DEFAULT → LOGIN
    { path: '', redirectTo: 'auth', pathMatch: 'full' },

    // CATCH-ALL → LOGIN
    { path: '**', redirectTo: 'auth' }
];