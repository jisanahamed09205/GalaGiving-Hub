// Demo backend in localStorage. Not real security: use a server or Firebase in production.
import {createContext,use,useEffect,useState} from 'react'
const Ctx=createContext()
export const useStore=()=>use(Ctx)
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function useSaved(k,d){const [v,set]=useState(()=>read(k,d));useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{/* storage blocked */}},[k,v]);return [v,set]}
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('')
export function Store({children}){
  const [users,setUsers]=useSaved('gg-users',[]),[email,setEmail]=useSaved('gg-session',null),[orders,setOrders]=useSaved('gg-orders',[])
  const [theme,setTheme]=useSaved('gg-theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')
  useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
  const user=users.find(u=>u.email===email)
  async function register(name,mail,pass){
    mail=mail.toLowerCase()
    if(users.some(u=>u.email===mail))throw Error('That email already has an account. Log in instead.')
    const salt=crypto.randomUUID()
    setUsers([...users,{name,email:mail,salt,pass:await hash(salt+pass)}]);setEmail(mail)
  }
  async function login(mail,pass){
    const u=users.find(u=>u.email===mail.toLowerCase())
    if(!u||u.pass!==await hash(u.salt+pass))throw Error('Email or password is incorrect.')
    setEmail(u.email)
  }
  const order=o=>setOrders(all=>[...all,{...o,id:crypto.randomUUID(),email}])
  return <Ctx value={{user,register,login,logout:()=>setEmail(null),orders,order,theme,toggle:()=>setTheme(theme==='dark'?'light':'dark')}}>{children}</Ctx>
}
