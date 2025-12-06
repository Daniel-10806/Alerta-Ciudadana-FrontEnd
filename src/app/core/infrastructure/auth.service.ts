import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

    private api = 'http://localhost:8080/auth';

    constructor(private http: HttpClient) { }

    login(dni: string, password: string): Observable<any> {
        return this.http.post(`${this.api}/login`, { dni, password });
    }

    register(data: {
        dni: string;
        fullName: string;
        password: string;
        role: string;
    }) {
        return this.http.post(`${this.api}/register`, data);
    }
}