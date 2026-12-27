import {useState} from 'react'
import {Link,Navigate,useNavigate} from 'react-router'
import {Bar,BarChart,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts'
import {QRCodeSVG} from 'qrcode.react'
import {Download} from 'lucide-react'
import {toast} from 'react-toastify'
import {galas} from './data/galas'
import {day,money,reminders} from './lib'
import {useStore} from './store'
import {List} from './site'
import {ask} from './ui'

async function receipt(o,g,who){
  try{const {jsPDF}=await import('jspdf'),pdf=new jsPDF()
    pdf.setFontSize(22);pdf.text('GalaGiving demo receipt',20,25);pdf.setFontSize(12)
    ;[`Supporter: ${who}`,`Gala: ${g.title}`,o.seats?`Seats: ${o.seats}`:'Type: donation',`Amount: ${money(o.amount)}`,`Reference: ${o.id}`,'No payment was taken. Not a tax receipt.'].forEach((t,i)=>pdf.text(t,20,42+i*9))
    pdf.save(`galagiving-${o.id.slice(0,8)}.pdf`)}catch{toast.error('Could not create the PDF.')}
}
export default function Dashboard(){
  const {user,orders,saved,logout}=useStore(),go=useNavigate(),[tab,setTab]=useState('Overview')
  if(!user)return <Navigate to="/login" state="/profile" replace/>
  const mine=orders.filter(o=>o.uid===user.uid),liked=galas.filter(g=>saved.includes(g.id)),notes=reminders(galas,mine,saved)
  const chart=galas.map(g=>({cause:g.cause,amount:mine.filter(o=>o.galaId===g.id).reduce((s,o)=>s+o.amount,0)})).filter(x=>x.amount)
  const who=/^[\x20-\x7E]+$/.test(user.name)?user.name:user.email
  const out=async()=>{if(await ask('Log out?','Log out')){go('/');await logout()}}
  return <><h1>Hello, {user.name}</h1>
    <div className="stats">{[[money(mine.reduce((s,o)=>s+o.amount,0)),'given (demo)'],[mine.reduce((s,o)=>s+o.seats,0),'seats'],[chart.length,'causes supported'],[liked.length,'saved galas']].map(([v,l])=><p key={l}><b>{v}</b>{l}</p>)}</div>
    <div className="chips">{['Overview','Tickets','Saved','Notifications'].map(t=><button key={t} aria-pressed={t===tab} onClick={()=>setTab(t)}>{t}</button>)}<button onClick={out}>Log out</button></div>
    {tab==='Overview'&&(chart.length?<><h2>Your giving by cause</h2><ResponsiveContainer height={260}><BarChart data={chart}><XAxis dataKey="cause" tick={{fill:'var(--ink)'}}/><YAxis tick={{fill:'var(--ink)'}}/><Tooltip contentStyle={{background:'var(--card)'}} formatter={money}/><Bar dataKey="amount" fill="#ff7557" radius={8}/></BarChart></ResponsiveContainer></>:<p>Nothing yet. <Link to="/galas">Find a gala</Link> to start.</p>)}
    {tab==='Tickets'&&(mine.length?<div className="grid">{mine.map(o=>{const g=galas.find(x=>x.id===o.galaId);return g&&<article className="story" key={o.id}><h3>{g.title}</h3><p>{day(g.date)}. {o.seats?`${o.seats} seat(s)`:'Donation'}, {money(o.amount)}</p>
      {o.seats>0&&<p className="qr"><QRCodeSVG value={`GalaGiving demo ticket ${o.id}`} marginSize={2} title="Demo ticket code"/></p>}
      <button className="ghost" onClick={()=>receipt(o,g,who)}><Download size={16}/> PDF receipt</button></article>})}</div>:<p>No tickets or donations yet.</p>)}
    {tab==='Saved'&&(liked.length?<List items={liked}/>:<p>Tap the heart on a gala to save it.</p>)}
    {tab==='Notifications'&&(notes.length?notes.map(n=><p className="story" key={n.id}><Link to={`/galas/${n.id}`}>{n.text}</Link></p>):<p>Save or book a gala to get reminders.</p>)}</>
}
