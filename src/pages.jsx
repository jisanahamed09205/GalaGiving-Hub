import {useState} from 'react'
import {Link,Navigate,useLocation,useNavigate,useParams,useSearchParams} from 'react-router'
import {galas} from './data/galas'
import {day,filterGalas,money,seatsLeft} from './lib'
import {useStore} from './store'
import {List} from './site'
import {toast} from 'react-toastify'
import {BeatLoader} from 'react-spinners'
import {ask} from './ui'

export function Galas(){
  const [params,setParams]=useSearchParams(),f=Object.fromEntries(params),list=filterGalas(galas,f)
  const set=(k,v)=>setParams(p=>{v?p.set(k,v):p.delete(k);return p},{replace:true})
  return <><h1>Galas</h1><div className="filters">
    <input type="search" aria-label="Search" placeholder="Search title, city or cause" value={f.q??''} onChange={e=>set('q',e.target.value)}/>
    <select aria-label="Cause" value={f.cause??''} onChange={e=>set('cause',e.target.value)}><option value="">All causes</option>{galas.map(g=><option key={g.id}>{g.cause}</option>)}</select>
    <select aria-label="Sort" value={f.sort??'date'} onChange={e=>set('sort',e.target.value)}><option value="date">Soonest first</option><option value="price">Lowest price</option><option value="raised">Closest to goal</option></select></div>
    {list.length?<List items={list}/>:<p>No galas match. Try another word or choose all causes.</p>}</>
}
export function Gala(){
  const g=galas.find(x=>String(x.id)===useParams().id),{user,orders,order}=useStore()
  if(!g)return <NotFound/>
  const left=seatsLeft(g,orders)
  const buy=async e=>{e.preventDefault();const seats=Number(new FormData(e.target).get('seats'));if(!await ask(`Reserve ${seats} seat(s) for ${money(seats*g.price)}?`,'Reserve'))return;order({galaId:g.id,seats,amount:seats*g.price});toast.success('Seats reserved. See My account.')}
  const give=async e=>{e.preventDefault();const form=e.target;const amount=Number(new FormData(e.target).get('amount'));if(!await ask(`Donate ${money(amount)}? This is a demo.`,'Donate'))return;order({galaId:g.id,seats:0,amount});toast.success('Demo donation recorded.');form.reset()}
  return <article><img className="cover" src={g.image} alt=""/><h1>{g.title}</h1><p>{g.cause} in {g.city}, {day(g.date)}</p><p>{g.about}</p>
    {user?<div className="actions"><form onSubmit={buy}><label>Seats ({left} left)<input name="seats" type="number" min="1" max={Math.min(10,left)} defaultValue="1" required/></label><button className="btn" disabled={!left}>Reserve seats</button></form>
      <form onSubmit={give}><label>Donation (USD)<input name="amount" type="number" min="5" max="100000" defaultValue="50" required/></label><button className="btn">Donate</button></form></div>
    :<p><Link className="btn" to="/login" state={`/galas/${g.id}`}>Log in to reserve or donate</Link></p>}</article>
}
export function Auth(){
  const {register,login,google,reset,user}=useStore(),[isNew,setNew]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false),to=useLocation().state||'/profile',go=useNavigate()
  if(user)return <Navigate to={to} replace/>
  const say=x=>setError(({'auth/email-already-in-use':'That email already has an account. Log in instead.','auth/invalid-credential':'Email or password is incorrect.','auth/popup-closed-by-user':'Google sign-in was closed.','auth/weak-password':'Choose a longer password.'})[x.code]??'Something went wrong. Please try again.')
  const withGoogle=()=>google().catch(say)
  async function forgot(e){const email=e.target.form.email;if(!email.reportValidity()||!email.value)return toast.info('Type your email first.');try{await reset(email.value);toast.success('If that account exists, a reset email is on its way.')}catch(x){say(x)}}
  async function submit(e){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));setBusy(true);setError('')
    try{await(isNew?register(d.name.trim(),d.email,d.password):login(d.email,d.password));toast.success('You are signed in.');go(to,{replace:true})}catch(x){say(x);setBusy(false)}}
  return <form className="auth" onSubmit={submit}><h1>{isNew?'Create account':'Log in'}</h1>
    {isNew&&<label>Name<input name="name" required pattern=".*\S.*"/></label>}
    <label>Email<input name="email" type="email" required/></label>
    <label>Password<input name="password" type="password" required minLength={isNew?8:undefined}/></label>
    <p role="alert">{error}</p><button className="btn" disabled={busy}>{busy?<BeatLoader size={8}/>:isNew?'Create account':'Log in'}</button>
    <button type="button" className="ghost" onClick={withGoogle}>Continue with Google</button>
    {!isNew&&<button type="button" className="ghost" onClick={forgot}>Forgot password?</button>}
    <button type="button" className="ghost" onClick={()=>{setNew(!isNew);setError('')}}>{isNew?'I have an account':'I need an account'}</button></form>
}
export const About=()=><><h1>About GalaGiving</h1><p>GalaGiving brings charity galas into one place, so supporters can compare causes, reserve seats and give. This is a demonstration project.</p></>
export const NotFound=()=><><h1>Page not found</h1><p>Check the address, or <Link to="/galas">browse the galas</Link>.</p></>
export const Crash=()=><main><h1>This page could not load</h1><p><a href="/">Reload from the home page</a></p></main>
