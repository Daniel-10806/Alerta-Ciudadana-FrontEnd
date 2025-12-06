import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Alert } from '../../../core/domain/alert.model';
import { MaterialModules } from '../../../shared/material';
import { AlertService } from '../../../core/infrastructure/alert.service';

@Component({
  selector: 'app-alert-details',
  standalone: true,
  imports: [CommonModule, FormsModule, MaterialModules],
  templateUrl: './alert-details.component.html',
  styleUrl: './alert-details.component.scss',
})
export class AlertDetailsComponent implements OnInit {

  alert: Alert | null = null;
  error: string | null = null;
  loading = false;

  newStatus: 'PENDING' | 'IN_PROGRESS' | 'CLOSED' = 'IN_PROGRESS';

  constructor(
    private route: ActivatedRoute,
    private alertService: AlertService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.error = 'ID de alerta inválido';
      return;
    }

    this.loading = true;

    this.alertService.getById(id).subscribe({
      next: data => {
        this.alert = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar la alerta.';
        this.loading = false;
      }
    });
  }

  updateStatus() {
    if (!this.alert) return;

    this.alertService.updateStatus(this.alert.id, this.newStatus).subscribe({
      next: () => {
        this.alert!.status = this.newStatus;
      },
      error: () => {
        this.error = 'No se pudo actualizar el estado.';
      }
    });
  }

  statusLabel(s: string) {
    return {
      PENDING: 'Pendiente',
      IN_PROGRESS: 'En atención',
      CLOSED: 'Cerrada'
    }[s] || s;
  }
}