export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    type: string;
    id: number;
    email: string;
    fullName: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    fullName: string;
}
