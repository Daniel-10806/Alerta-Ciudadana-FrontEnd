import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../../core/infrastructure/token-storage.service';
import { MaterialModules } from '../../../shared/material';

@Component({
    selector: 'app-citizen-dashboard',
    standalone: true,
    imports: [CommonModule, MaterialModules],
    templateUrl: './citizen-dashboard.component.html',
    styleUrl: './citizen-dashboard.component.scss',

})
export class CitizenDashboardComponent {

    fullName = '';
    dni = '';

    constructor(
        private tokenStorage: TokenStorageService,
        private router: Router
    ) {
        const session = this.tokenStorage.getSession();
        this.fullName = session?.fullName || 'Ciudadano';
        this.dni = session?.dni || '';
    }

    goToCreate() {
        this.router.navigate(['/citizen/create']);
    }

    goToHistory() {
        this.router.navigate(['/citizen/history']);
    }
}