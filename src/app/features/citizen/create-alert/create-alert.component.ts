import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../../../core/infrastructure/alert.service';
import { MaterialModules } from '../../../shared/material';
import * as L from 'leaflet';

@Component({
  selector: 'app-create-alert',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ...MaterialModules
  ],
  templateUrl: './create-alert.component.html',
  styleUrl: './create-alert.component.scss',
})
export class CreateAlertComponent implements AfterViewInit {

  type = 'ROBO';
  description = '';
  lat: number | null = null;
  lon: number | null = null;

  loading = false;
  message: string | null = null;
  error: string | null = null;

  private mapInitialized = false;

  constructor(private alertService: AlertService) { }

  ngOnInit(): void {
    navigator.geolocation.getCurrentPosition(pos => {
      this.lat = pos.coords.latitude;
      this.lon = pos.coords.longitude;

      // Si el mapa ya está montado, refrescarlo
      if (this.mapInitialized) {
        this.loadMap();
      }
    });
  }

  // 🔥 Aquí se implementa el mapa de Leaflet correctamente
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.loadMap();
      this.mapInitialized = true;
    }, 300);
  }

  private loadMap(): void {
    if (this.lat == null || this.lon == null) return;

    const map = L.map('map').setView([this.lat, this.lon], 16);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    L.marker([this.lat, this.lon]).addTo(map)
      .bindPopup('Tu ubicación actual')
      .openPopup();
  }

  submit(): void {
    this.error = null;
    this.message = null;

    if (this.lat === null || this.lon === null) {
      this.error = 'No se pudo obtener tu ubicación.';
      return;
    }

    this.loading = true;

    this.alertService.createAlert({
      type: this.type,
      description: this.description,
      lat: this.lat,
      lon: this.lon
    }).subscribe({
      next: () => {
        this.message = 'Alerta registrada correctamente.';
        this.loading = false;
        this.description = '';
      },
      error: () => {
        this.error = 'Error al registrar la alerta.';
        this.loading = false;
      }
    });
  }
}