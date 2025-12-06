import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TokenStorageService } from '../../core/infrastructure/token-storage.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {

    fullName = '';
    role: 'CITIZEN' | 'OFFICER' | '' = '';

    constructor(
        private tokenStorage: TokenStorageService,
        private router: Router
    ) {
        const session = this.tokenStorage.getSession();

        this.fullName = session?.fullName || '';
        this.role = session?.role || '';
    }

    goDashboard() {
        if (this.role === 'CITIZEN')
            this.router.navigate(['/citizen/dashboard']);
        else
            this.router.navigate(['/officer/dashboard']);
    }

    logout() {
        this.tokenStorage.clear();
        this.router.navigate(['/auth']);
    }
}