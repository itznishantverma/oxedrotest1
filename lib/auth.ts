import { createClientSupabase } from './supabase'
import type { UserRole } from '@/types/database'

export interface SignInResult {
  success: boolean
  error?: string
  user?: any
  profile?: any
}

export const signIn = async (email: string, password: string): Promise<SignInResult> => {
  try {
    const supabase = createClientSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (error) {
      return { success: false, error: error.message }
    }
    
    if (data.user) {
      // Get user profile
      const { data: profile, error: profileError } = await getUserProfile(data.user.id)
      
      if (profileError || !profile) {
        return { success: false, error: 'Profile not found. Contact your administrator.' }
      }
      
      return { 
        success: true, 
        user: data.user, 
        profile 
      }
    }
    
    return { success: false, error: 'Authentication failed' }
  } catch (err) {
    console.error('SignIn error:', err)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

export const signInWithInstitute = async (
  email: string, 
  password: string, 
  instituteId: string,
  expectedRole?: UserRole
): Promise<SignInResult> => {
  try {
    const supabase = createClientSupabase()
    
    console.log('Attempting signin for institute:', instituteId)
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (error) {
      console.error('Auth error:', error)
      return { success: false, error: error.message }
    }
    
    if (data.user) {
      console.log('User authenticated, checking profile...')
      
      // Get user profile and verify institute
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*, institutes(name, subdomain)')
        .eq('id', data.user.id)
        .eq('institute_id', instituteId)
        .single()
      
      console.log('Profile query result:', { profile, profileError })
      
      if (profileError || !profile) {
        await supabase.auth.signOut()
        return { 
          success: false, 
          error: 'You are not authorized to access this institute. Contact your administrator.' 
        }
      }
      
      // Verify role if specified
      if (expectedRole) {
        const studentRoles = ['student']
        const facultyRoles = ['teacher', 'admin', 'staff', 'accountant', 'parent']
        
        if (expectedRole === 'student' && !studentRoles.includes(profile.role)) {
          await supabase.auth.signOut()
          return { 
            success: false, 
            error: 'Please use Faculty/Staff login for your account type.' 
          }
        }
        
        if (expectedRole !== 'student' && studentRoles.includes(profile.role)) {
          await supabase.auth.signOut()
          return { 
            success: false, 
            error: 'Please use Student login for your account type.' 
          }
        }
      }
      
      return { 
        success: true, 
        user: data.user, 
        profile 
      }
    }
    
    return { success: false, error: 'Authentication failed' }
  } catch (err) {
    console.error('SignIn error:', err)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

export const getInstituteBySubdomain = async (subdomain: string) => {
  try {
    const supabase = createClientSupabase()
    console.log('Looking for institute with subdomain:', subdomain)
    
    const { data, error } = await supabase
      .from('institutes')
      .select('*')
      .eq('subdomain', subdomain)
      .single()
    
    console.log('Institute query result:', { data, error })
    return { data, error }
  } catch (err) {
    console.error('Error in getInstituteBySubdomain:', err)
    return { data: null, error: err }
  }
}

export const getUserProfile = async (userId: string) => {
  try {
    const supabase = createClientSupabase()
    const { data, error } = await supabase
      .from('profiles')
      .select('*, institutes(name, subdomain)')
      .eq('id', userId)
      .single()
    
    return { data, error }
  } catch (err) {
    console.error('Error getting user profile:', err)
    return { data: null, error: err }
  }
}

export const getCurrentUser = async () => {
  try {
    const supabase = createClientSupabase()
    const { data: { user } } = await supabase.auth.getUser()
    return user
  } catch (err) {
    console.error('Error getting current user:', err)
    return null
  }
}

export const signOut = async () => {
  try {
    const supabase = createClientSupabase()
    return await supabase.auth.signOut()
  } catch (err) {
    console.error('Error signing out:', err)
    return { error: err }
  }
}

export const hasRole = (userRole: UserRole, allowedRoles: UserRole[]) => {
  return allowedRoles.includes(userRole)
}

// Debug function to check database connection
export const testDatabaseConnection = async () => {
  try {
    const supabase = createClientSupabase()
    const { data, error } = await supabase
      .from('institutes')
      .select('count(*)')
      .single()
  
    console.log('Database connection test:', { data, error })
    return { data, error }
  } catch (err) {
    console.error('Database connection error:', err)
    return { data: null, error: err }
  }
}