import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type PasswordAuth={authenticated:boolean;loading:boolean;login(password:string):Promise<void>;logout():Promise<void>}
const PasswordAuthContext=createContext<PasswordAuth|null>(null)

export function PasswordAuthProvider({children}:{children:ReactNode}){
 const [authenticated,setAuthenticated]=useState(false)
 const [loading,setLoading]=useState(true)
 const login=async(password:string)=>{const response=await fetch(`${import.meta.env.VITE_API_BASE_URL||'http://127.0.0.1:8787'}/api/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({password})});const payload=await response.json().catch(()=>null);if(!response.ok||payload?.success===false)throw new Error(payload?.error?.message||'Invalid password');setAuthenticated(true)}
 const logout=async()=>{await fetch(`${import.meta.env.VITE_API_BASE_URL||'http://127.0.0.1:8787'}/api/auth/logout`,{method:'POST',credentials:'include'}).catch(()=>{});setAuthenticated(false)}
 useEffect(()=>{fetch(`${import.meta.env.VITE_API_BASE_URL||'http://127.0.0.1:8787'}/api/auth/session`,{credentials:'include'}).then(r=>r.json()).then(p=>setAuthenticated(p?.data?.authenticated===true)).catch(()=>setAuthenticated(false)).finally(()=>setLoading(false))},[])
 return <PasswordAuthContext.Provider value={{authenticated,loading,login,logout}}>{children}</PasswordAuthContext.Provider>
}
export function usePasswordAuth(){const value=useContext(PasswordAuthContext);if(!value)throw new Error('usePasswordAuth must be used inside PasswordAuthProvider');return value}
