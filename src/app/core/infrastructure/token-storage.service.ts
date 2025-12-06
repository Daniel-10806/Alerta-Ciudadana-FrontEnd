import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {

    private key = 'session';

    saveSession(session: any) {
        localStorage.setItem(this.key, JSON.stringify(session));
    }

    getSession() {
        const raw = localStorage.getItem(this.key);
        return raw ? JSON.parse(raw) : null;
    }

    getToken(): string | null {
        return this.getSession()?.token || null;
    }

    getDni(): string | null {
        return this.getSession()?.dni || null;
    }

    clear() {
        localStorage.removeItem(this.key);
    }
}