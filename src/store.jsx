// Login uses Firebase. Bookings and demo donations are still saved in this browser.
import {createContext,use,useEffect,useState} from 'react'
import {GoogleAuthProvider,createUserWithEmailAndPassword,onAuthStateChanged,sendPasswordResetEmail,signInWithEmailAndPassword,signInWithPopup,signOut,updateProfile} from 'firebase/auth'
import {ClipLoader} from 'react-spinners'
import confetti from 'canvas-confetti'
import {auth} from './firebase'
const Ctx=createContext()
export const useStore=()=>use(Ctx)
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function useSaved(k,d){const [v,set]=useState(()=>read(k,d));useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{/* storage blocked */}},[k,v]);return [v,set]}
const toUser=u=>u&&{uid:u.uid,name:u.displayName||u.email,email:u.email}
export function Store({children}){
  const [orders,setOrders]=useSaved('gg-orders',[]),[user,setUser]=useState(),[likes,setLikes]=useSaved('gg-saved',{})
  useEffect(()=>onAuthStateChanged(auth,u=>setUser(toUser(u))),[])
  const [theme,setTheme]=useSaved('gg-theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')
  useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
  async function register(name,email,pass){
    const {user:u}=await createUserWithEmailAndPassword(auth,email,pass)
    await updateProfile(u,{displayName:name});setUser(toUser(u))
  }
  const login=(email,pass)=>signInWithEmailAndPassword(auth,email,pass)
  const google=()=>signInWithPopup(auth,new GoogleAuthProvider())
  const reset=email=>sendPasswordResetEmail(auth,email)
  const saved=likes[user?.uid]??[]
  const toggleSave=id=>setLikes({...likes,[user.uid]:saved.includes(id)?saved.filter(x=>x!==id):[...saved,id]})
  const order=o=>(confetti({disableForReducedMotion:true}),setOrders(all=>[...all,{...o,id:crypto.randomUUID(),uid:user.uid}]))
  if(user===undefined)return <div className="center"><ClipLoader color="#ff7557" aria-label="Loading"/></div>
  return <Ctx value={{user,register,login,google,reset,logout:()=>signOut(auth),orders,order,saved,toggleSave,theme,toggle:()=>setTheme(theme==='dark'?'light':'dark')}}>{children}</Ctx>
}
