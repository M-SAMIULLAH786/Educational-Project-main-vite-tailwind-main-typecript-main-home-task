import { axiosClient } from '@/api/axiosClient';
import { isValidGmail } from '@/utils/validators';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role?: string;
    createdAt?: string;
}

export interface LoginApiResponse {
    success: boolean;
    message: string;
    data: {
        user: AuthUser;
        token: string;
    };
}

class AuthService {
    async login(payload: LoginRequest): Promise<{ user: AuthUser; token: string; message: string }> {
        // Gmail validation BEFORE hitting API
        if (!isValidGmail(payload.email)) {
            throw new Error('Please enter a valid Gmail address (example@gmail.com)');
        }
        if (!payload.password.trim()) {
            throw new Error('Password is required');
        }

        try {
            const response = await axiosClient.post<LoginApiResponse>('/auth/login', {
                email: payload.email.toLowerCase().trim(),
                password: payload.password
            });

            if (!response.data.success) {
                throw new Error(response.data.message || 'Login failed');
            }

            const { user, token } = response.data.data;

            // Persist
            localStorage.setItem('auth_token', token);
            localStorage.setItem('auth_user', JSON.stringify(user));

            return { user, token, message: response.data.message || 'Login successful' };
        } catch (err: any) {
            const apiMsg =
                err?.response?.data?.message ||
                err?.message ||
                'Unable to login. Please try again.';
            throw new Error(apiMsg);
        }
    }

    logout() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
    }

    getStoredUser(): AuthUser | null {
        const raw = localStorage.getItem('auth_user');
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch {
            return null;
        }
    }

    getToken(): string | null {
        return localStorage.getItem('auth_token');
    }

    isAuthenticated(): boolean {
        return !!(this.getToken() && this.getStoredUser());
    }
}

export const authService = new AuthService();