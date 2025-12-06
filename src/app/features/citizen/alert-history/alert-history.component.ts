import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Alert } from '../../../core/domain/alert.model';
import { AlertService } from '../../../core/infrastructure/alert.service';
import { MaterialModules } from '../../../shared/material';
import { TokenStorageService } from '../../../core/infrastructure/token-storage.service';

@Component({
  selector: 'app-alert-history',
  standalone: true,
  imports: [CommonModule, MaterialModules],
  templateUrl: './alert-history.component.html',
  styleUrl: './alert-history.component.scss',
})
export class AlertHistoryComponent implements OnInit {

  alerts: Alert[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private alertService: AlertService,
    private tokenStorage: TokenStorageService
  ) { }

  ngOnInit(): void {
    const dni = this.tokenStorage.getDni();
    if (!dni) {
      this.error = 'No se encontró la información del usuario.';
      return;
    }

    this.loading = true;

    this.alertService.getCitizenHistory(dni).subscribe({
      next: data => {
        this.alerts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al obtener el historial.';
        this.loading = false;
      }
    });
  }

  label(status: string): string {
    return {
      PENDING: 'Pendiente',
      IN_PROGRESS: 'En atención',
      CLOSED: 'Cerrada'
    }[status] || status;
  }
}