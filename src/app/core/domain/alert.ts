export interface Coordinates {
    lat: number;
    lon: number;
}

export type AlertStatus = 'PENDING' | 'IN_PROGRESS' | 'CLOSED';

export type AlertType = 'ROBO' | 'EXTORSION' | 'MARCA' | 'ASALTO' | 'TENTATIVA';

export interface Alert {
    id: string;
    type: AlertType;
    description: string;
    coordinates: Coordinates;
    reportedAt: string;
    status: AlertStatus;
    citizenDni: string;
}