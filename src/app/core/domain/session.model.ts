export interface Session {
    token: string;
    dni: string;
    fullName: string;
    role: 'CITIZEN' | 'OFFICER';
}