export interface User {
    dni: string;
    fullName: string;
    role: 'CITIZEN' | 'OFFICER';
}