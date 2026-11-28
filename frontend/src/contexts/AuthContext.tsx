import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth'
import { firebaseAuth, googleProvider } from '../services/firebase'

export type AuthMode='demo'|'firebase'
type AuthState={mode:AuthMode;user:User|null;loading:boolean;signInWithGoogle():Promise<void>;logout():Promise<void>}
const AuthContext=createContext<AuthState|null>(null)

export function AuthProvider({children}:{children:ReactNode}){
  const mode=(import.meta.env.VITE_AUTH_MODE as AuthMode|undefined)||'demo'
  const [user,setUser]=useState<User|null>(null)
  const [loading,setLoading]=useState(mode==='firebase')

  useEffect(()=>{
    if(mode==='demo'){setLoading(false);return}
    return onAuthStateChanged(firebaseAuth,(next)=>{setUser(next);setLoading(false)})
  },[mode])

  const signInWithGoogle=async()=>{
    try{await signInWithPopup(firebaseAuth,googleProvider)}catch(error:any){
      if(error?.code==='auth/popup-blocked')throw new Error('Allow popups and try Google sign-in again.')
      if(error?.code==='auth/unauthorized-domain')throw new Error('This hostname is not authorized in Firebase Authentication. Add 127.0.0.1 or localhost in Firebase Console.')
      throw error
    }
  }
  const logout=async()=>{if(mode==='firebase')await signOut(firebaseAuth)}
  return <AuthContext.Provider value={{mode,user,loading,signInWithGoogle,logout}}>{children}</AuthContext.Provider>
}

export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error('useAuth must be used inside AuthProvider');return value}
