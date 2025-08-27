import { authService } from '@/services/authService';

export function isAuthenticated(): boolean {
  return authService.isAuthenticated();
}

export function getAuthUser() {
  return authService.getStoredUser();
}