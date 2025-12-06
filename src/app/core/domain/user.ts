export type Role = 'CITIZEN' | 'OFFICER';

export interface User {
    dni: string;
    fullName: string;
    role: Role;
    token?: string;
}