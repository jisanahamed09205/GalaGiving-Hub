import {useEffect,useState} from 'react'
import {Link,NavLink,Outlet,useLocation,useNavigate} from 'react-router'
import {motion,MotionConfig} from 'motion/react'
import {Bell,Heart,Moon,Sun} from 'lucide-react'
import {Swiper,SwiperSlide} from 'swiper/react'
import {A11y,Pagination} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import {galas,photos} from './data/galas'
import {faqs,help,spend,steps,stories,tiers,voices} from './data/content'
import {day,filterGalas,money,reminders} from './lib'
import {useStore} from './store'
import {toast} from 'react-toastify'
import {ask} from './ui'

const total=k=>galas.reduce((s,g)=>s+g[k],0)
export function Layout(){
  const {user,theme,toggle,orders,saved}=useStore(),{pathname}=useLocation()
  const count=user?reminders(galas,orders.filter(o=>o.uid===user.uid),saved).length:0
  return <><header><Link to="/" className="logo">Gala<b>Giving</b></Link><nav>
    {[['galas','Galas'],['causes','Causes'],['impact','Impact'],['get-involved','Get involved'],['about','About'],[user?'profile':'login',user?'Dashboard':'Log in']].map(([p,t])=><NavLink key={p} to={'/'+p}>{t}</NavLink>)}
    {user&&<Link to="/profile" aria-label={`${count} reminders`}><Bell size={20}/>{count>0&&<span className="tag">{count}</span>}</Link>}
    <button className="ghost" onClick={toggle} aria-label="Switch light or dark mode">{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button></nav></header>
    <MotionConfig reducedMotion="user"><motion.main key={pathname} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}><Outlet/></motion.main></MotionConfig>
    <footer><div><h3>GalaGiving</h3><p>One place for charity galas, giving and volunteering.</p></div><div><Link to="/galas">Find a gala</Link><Link to="/causes">Causes</Link><Link to="/get-involved">Volunteer or sponsor</Link></div><p>Portfolio demo. All events and figures are sample data. No payment is taken.</p></footer></>
}
function Save({id}){
  const {user,saved,toggleSave}=useStore(),go=useNavigate(),on=saved.includes(id)
  return <button className="save" aria-label="Save gala" aria-pressed={on} onClick={()=>user?toggleSave(id):go('/login')}><Heart size={20} fill={on?'currentColor':'none'}/></button>
}
export const List=({items})=><div className="grid">{items.map(g=><motion.div className="wrap" key={g.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><Save id={g.id}/><Link to={`/galas/${g.id}`} className="card">
  <img src={g.image} alt="" loading="lazy"/><div><span className="tag">{g.cause}</span><h3>{g.title}</h3><p>{g.city}, {day(g.date)}</p>
  <progress value={g.raised} max={g.goal} aria-label="Funds raised"/><small>Sample: {money(g.raised)} of {money(g.goal)}</small><p><strong>{money(g.price)}</strong> per seat</p></div></Link></motion.div>)}</div>

function Give(){
  const {user,order}=useStore(),go=useNavigate(),[id,setId]=useState(1),[amount,setAmount]=useState(50)
  const g=galas.find(x=>x.id===id)
  const submit=async e=>{e.preventDefault();if(!user)return go('/login',{state:'/'});if(await ask(`Donate ${money(amount)} to ${g.cause}? This is a demo.`,'Donate')){order({galaId:id,seats:0,amount});toast.success('Demo donation recorded.')}}
  return <form className="give" onSubmit={submit}><h2>Give now</h2>
    <label>Cause<select value={id} onChange={e=>setId(+e.target.value)}>{galas.map(x=><option key={x.id} value={x.id}>{x.cause}</option>)}</select></label>
    <div className="chips">{[25,50,100,250].map(n=><button type="button" key={n} aria-pressed={n===amount} onClick={()=>setAmount(n)}>{money(n)}</button>)}</div>
    <p>Sample: {money(amount)} could provide {Math.floor(amount/help[g.cause][0])} {help[g.cause][1]}.</p>
    <button className="btn">{user?`Donate ${money(amount)}`:'Log in to donate'}</button></form>
}
function Countdown({date}){
  const [now,setNow]=useState(Date.now)
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
  const s=Math.max(0,(new Date(date+'T19:00')-now)/1000)
  return <div className="count" role="timer">{[['days',s/86400],['hours',s/3600%24],['minutes',s/60%60],['seconds',s%60]].map(([l,v])=><p key={l}><b>{Math.floor(v)}</b>{l}</p>)}</div>
}
const Spend=()=><><h2>Where each dollar goes</h2><p>Sample allocation.</p>{spend.map(([l,v])=><div className="row" key={l}><span>{l}</span><i style={{width:v+'%'}}/><b>{v}%</b></div>)}</>
export const Causes=()=><><h1>Causes we support</h1><div className="grid">{galas.map(g=><Link className="cause" key={g.id} to={`/galas?cause=${encodeURIComponent(g.cause)}`}><h3>{g.cause}</h3><p>{g.about}</p></Link>)}</div></>
export function Home(){
  const next=filterGalas(galas,{})[0]
  return <><section className="hero"><div><h1>An evening out that changes someone’s year.</h1><p>Find a charity gala, give to a cause, or lend your time.</p><Link className="btn" to="/galas">Browse galas</Link> <Link className="ghost" to="/get-involved">Volunteer</Link></div><Give/></section>
    <div className="stats">{[[money(total('raised')),'raised'],[galas.length,'galas'],[total('seats'),'seats'],[new Set(galas.map(g=>g.city)).size,'cities']].map(([v,l])=><p key={l}><b>{v}</b>Sample {l}</p>)}</div>
    <Causes/>
    <section className="spot"><img src={next.image} alt=""/><div><h2>Next: {next.title}</h2><p>{next.city}, {day(next.date)}</p><Countdown date={next.date}/><Link className="btn" to={`/galas/${next.id}`}>Reserve a seat</Link></div></section>
    <h2>Upcoming galas</h2><List items={filterGalas(galas,{}).slice(1,4)}/>
    <h2>How it works</h2><ol className="steps">{steps.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    <Spend/>
    <h2>Stories from the field</h2><div className="grid">{stories.map(([t,d])=><article className="story" key={t}><span className="tag">Sample story</span><h3>{t}</h3><p>{d}</p></article>)}</div>
    <h2>From past evenings</h2><div className="photos">{photos.map((p,i)=><img key={p} src={p} alt={`Gala photo ${i+1}`} loading="lazy"/>)}</div>
    <h2>What supporters say</h2><Swiper modules={[Pagination,A11y]} pagination={{clickable:true}} spaceBetween={20} breakpoints={{700:{slidesPerView:2}}}>{voices.map(([n,q])=><SwiperSlide key={n}><blockquote>{q}<footer>{n}, Sample review</footer></blockquote></SwiperSlide>)}</Swiper>
    <h2>Questions</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    <Join title="Get gala news" button="Subscribe" store="gg-news"/></>
}
function Join({title,button,store,roles}){
  const [ok,setOk]=useState(false)
  const submit=e=>{e.preventDefault();try{const old=JSON.parse(localStorage.getItem(store))??[];localStorage.setItem(store,JSON.stringify([...old,Object.fromEntries(new FormData(e.target))]));setOk(true);e.target.reset()}catch{setOk(false)}}
  return <form className="join" onSubmit={submit}><h2>{title}</h2><label>Email<input name="email" type="email" required/></label>
    {roles&&<label>I want to<select name="role">{roles.map(r=><option key={r}>{r}</option>)}</select></label>}
    <button className="btn">{button}</button><p role="status">{ok?'Saved in this browser (demo, nothing is sent).':''}</p></form>
}
export const Involve=()=><><h1>Get involved</h1><h2>Sponsor a gala</h2><div className="grid">{tiers.map(([n,p,d])=><article className="story" key={n}><h3>{n}</h3><p><strong>{money(p)}</strong></p><p>{d}</p></article>)}</div>
  <Join title="Join us" button="Send interest" store="gg-volunteers" roles={['Volunteer at an event','Sponsor a gala','Fundraise for a cause']}/></>
export const Impact=()=><><h1>Our impact</h1><h2>Progress by cause</h2><p>Sample figures.</p>{galas.map(g=>{const v=Math.round(g.raised/g.goal*100);return <div className="row" key={g.id}><span>{g.cause}</span><i style={{width:v+'%'}}/><b>{v}%</b></div>})}<Spend/></>
