export const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
export const day=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})
export function filterGalas(list,{q='',cause='',sort='date'}){
  const t=q.trim().toLowerCase()
  return list.filter(g=>(!cause||g.cause===cause)&&`${g.title} ${g.city} ${g.cause}`.toLowerCase().includes(t))
    .sort((a,b)=>sort==='price'?a.price-b.price:sort==='raised'?b.raised/b.goal-a.raised/a.goal:a.date.localeCompare(b.date))
}
export const seatsLeft=(gala,orders)=>gala.seats-orders.filter(o=>o.galaId===gala.id).reduce((s,o)=>s+o.seats,0)
export const reminders=(list,mine,saved,now=new Date())=>list.filter(g=>saved.includes(g.id)||mine.some(o=>o.galaId===g.id&&o.seats))
  .map(g=>({id:g.id,days:Math.ceil((new Date(g.date+'T19:00')-now)/864e5)})).filter(n=>n.days>0).sort((a,b)=>a.days-b.days)
  .map(n=>({...n,text:`${list.find(g=>g.id===n.id).title} is in ${n.days} day(s)`}))
