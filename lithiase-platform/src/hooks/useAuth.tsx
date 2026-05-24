import { useEffect, useState } from 'react';
import { supabase, getCurrentUser, getUserRole } from '../lib/supabase';
import { useAuthStore } from '../lib/store/authStore';
import type { User, Patient } from '../types';

export function useAuth() {
  const [isInitializing, setIsInitializing] = useState(true);
  const { user, setUser, setPatient, setRole, setLoading, logout, isAuthenticated } = useAuthStore();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const currentUser = await getCurrentUser();
        
        if (currentUser) {
          const role = await getUserRole();
          
          // Fetch patient data if role is PATIENT
          let patientData: Patient | null = null;
          if (role === 'PATIENT') {
            const { data } = await supabase
              .from('patients')
              .select('*')
              .eq('user_id', currentUser.id)
              .single();
            patientData = data || null;
          }
          
          setUser({
            id: currentUser.id,
            email: currentUser.email || '',
            role: role as any || 'PATIENT',
            is_active: true,
            is_email_verified: currentUser.email_confirmed_at !== null,
            created_at: currentUser.created_at,
            updated_at: currentUser.updated_at || ''
          });
          
          setPatient(patientData);
          setRole(role as any);
        } else {
          logout();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        logout();
      } finally {
        setIsInitializing(false);
        setLoading(false);
      }
    };

    initializeAuth();

    // Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT') {
          logout();
        } else if (event === 'SIGNED_IN' && session?.user) {
          const role = await getUserRole();
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            role: role as any || 'PATIENT',
            is_active: true,
            is_email_verified: session.user.email_confirmed_at !== null,
            created_at: session.user.created_at,
            updated_at: session.user.updated_at || ''
          });
          setRole(role as any);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return {
    user,
    patient: useAuthStore.getState().patient,
    role: useAuthStore.getState().role,
    isLoading: isInitializing,
    isAuthenticated: !!user,
  };
}

export function useRequireAuth(allowedRoles?: string[]) {
  const { user, role, isLoading, isAuthenticated } = useAuth();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      if (!allowedRoles || (role && allowedRoles.includes(role))) {
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
      }
    }
  }, [isLoading, isAuthenticated, role, allowedRoles]);

  return { user, role, isLoading, isAuthorized, isAuthenticated };
}
