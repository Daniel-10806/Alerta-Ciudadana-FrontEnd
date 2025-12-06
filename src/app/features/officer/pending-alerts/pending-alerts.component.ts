import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Alert } from '../../../core/domain/alert.model';
import { AlertService } from '../../../core/infrastructure/alert.service';
import { MaterialModules } from '../../../shared/material';

@Component({
  selector: 'app-pending-alerts',
  standalone: true,
  imports: [CommonModule, MaterialModules],
  templateUrl: './pending-alerts.component.html',
  styleUrl: './pending-alerts.component.scss',
})
export class PendingAlertsComponent implements OnInit {

  alerts: Alert[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private alertService: AlertService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;

    this.alertService.getPending().subscribe({
      next: data => {
        this.alerts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar alertas pendientes.';
        this.loading = false;
      }
    });
  }

  openDetails(id: string) {
    this.router.navigate(['/officer/alert', id]);
  }
}