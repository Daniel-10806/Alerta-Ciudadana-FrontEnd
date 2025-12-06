import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Alert } from '../domain/alert.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AlertService {

    private api = 'http://localhost:8080/api/alerts';

    constructor(private http: HttpClient) { }

    createAlert(data: {
        type: string;
        description: string;
        lat: number;
        lon: number;
    }): Observable<any> {
        return this.http.post(`${this.api}`, data);
    }

    getCitizenHistory(dni: string): Observable<Alert[]> {
        return this.http.get<Alert[]>(`${this.api}/citizen/${dni}`);
    }

    getPending(): Observable<Alert[]> {
        return this.http.get<Alert[]>(`${this.api}/pending`);
    }

    getById(id: string): Observable<Alert> {
        return this.http.get<Alert>(`${this.api}/${id}`);
    }

    updateStatus(id: string, status: string): Observable<any> {
        return this.http.put(`${this.api}/${id}/status`, { status });
    }
}