export interface Alert {
    id: string;
    type: string;
    description: string;
    reportedAt: string;
    citizenDni: string;

    status: 'PENDING' | 'IN_PROGRESS' | 'CLOSED';

    coordinates: {
        lat: number;
        lon: number;
    };
}