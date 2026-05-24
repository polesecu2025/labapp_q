import { create } from 'zustand';
import type { User, Patient, RoleUtilisateur } from '../../types';

interface AuthState {
  user: User | null;
  patient: Patient | null;
  role: RoleUtilisateur | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  setUser: (user: User | null) => void;
  setPatient: (patient: Patient | null) => void;
  setRole: (role: RoleUtilisateur | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  patient: null,
  role: null,
  isLoading: true,
  isAuthenticated: false,
  
  setUser: (user) => set({ user }),
  setPatient: (patient) => set({ patient }),
  setRole: (role) => set({ role }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => set({ 
    user: null, 
    patient: null, 
    role: null, 
    isAuthenticated: false 
  }),
}));

export const selectCurrentUser = (state: AuthState) => state.user;
export const selectCurrentPatient = (state: AuthState) => state.patient;
export const selectUserRole = (state: AuthState) => state.role;
export const selectIsLoading = (state: AuthState) => state.isLoading;
export const selectIsAuthenticated = (state: AuthState) => state.isAuthenticated;
