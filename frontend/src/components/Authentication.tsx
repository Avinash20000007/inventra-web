import { useEffect, useRef, useState } from 'react'
import { LogOut, User as UserIcon, ChevronDown } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function LoginPage(){
 const {signInWithGoogle}=useAuth();const [error,setError]=useState('');const [loading,setLoading]=useState(false)
 const submit=async()=>{setLoading(true);setError('');try{await signInWithGoogle()}catch(e:any){setError(e.message||'Google sign-in failed')}finally{setLoading(false)}}
 return <div className="login-screen"><div className="login-card"><div className="login-brand"><svg viewBox="0 0 44 44" aria-label="INVENTRA"><path d="M5 31V13l17-8 17 8v18l-17 8z"/><path d="M22 5v34M5 13l17 8 17-8M22 21v18"/><circle cx="22" cy="21" r="4"/></svg><strong>INVENTRA</strong><span>INTELLIGENCE IN EVERY STOCK</span></div><h1>Sign in to INVENTRA</h1><p>Use the Google account authorized for this workspace.</p>{error&&<div className="form-error">{error}</div>}<button className="google-signin" onClick={submit} disabled={loading}><span className="google-g">G</span>{loading?'Signing in...':'Continue with Google'}</button><small>Firebase Authentication · Local sessions remain on this device</small></div></div>
}

export function AccountMenu(){
 const {mode,user,logout}=useAuth();const [open,setOpen]=useState(false);const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{const close=(e:MouseEvent)=>{if(ref.current&&!ref.current.contains(e.target as Node))setOpen(false)};document.addEventListener('mousedown',close);return()=>document.removeEventListener('mousedown',close)},[])
 const displayName=user?.displayName||'INVENTRA Staff';const email=user?.email||'Local demo account';const photo=user?.photoURL
 return <div className="account-menu" ref={ref}><button className="account-trigger" onClick={()=>setOpen(v=>!v)} aria-expanded={open}>{photo?<img src={photo} alt=""/>:<span className="avatar">{displayName[0]?.toUpperCase()||'U'}</span>}<span className="account-name"><strong>{displayName}</strong><small>{mode==='demo'?'LOCAL DEMO':email}</small></span><ChevronDown size={14}/></button>{open&&<div className="account-dropdown"><div className="account-details">{photo?<img src={photo} alt=""/>:<UserIcon size={24}/>}<div><strong>{displayName}</strong><span>{email}</span></div></div><button onClick={async()=>{await logout();setOpen(false)}}><LogOut size={15}/>{mode==='demo'?'Exit demo':'Sign out'}</button></div>}</div>
}
