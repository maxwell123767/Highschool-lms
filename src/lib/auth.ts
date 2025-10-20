import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

export type UserRole = 'admin' | 'teacher' | 'student';
export type UserStatus = 'pending' | 'approved' | 'rejected';
export type ClassLevel = 'form_1' | 'form_2' | 'form_3' | 'form_4';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  class_level: ClassLevel | null;
  created_at: string;
  updated_at: string;
}

export const signUp = async (
  email: string,
  password: string,
  fullName: string,
  role: UserRole,
  classLevel?: ClassLevel
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role,
        class_level: classLevel || null,
      },
      emailRedirectTo: `${window.location.origin}/`,
    },
  });

  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async (): Promise<{ user: User | null; session: Session | null }> => {
  const { data: { session } } = await supabase.auth.getSession();
  return { user: session?.user ?? null, session };
};

export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data;
};
