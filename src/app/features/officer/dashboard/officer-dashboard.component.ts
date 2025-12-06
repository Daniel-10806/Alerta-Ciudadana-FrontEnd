import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MaterialModules } from '../../../shared/material';

@Component({
    selector: 'app-officer-dashboard',
    standalone: true,
    imports: [CommonModule, MaterialModules],
    templateUrl: './officer-dashboard.component.html',
    styleUrl: './officer-dashboard.component.scss',
})
export class OfficerDashboardComponent {

    constructor(private router: Router) { }

    goToPending() {
        this.router.navigate(['/officer/pending']);
    }
}