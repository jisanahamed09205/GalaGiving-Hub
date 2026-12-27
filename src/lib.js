export const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
export const day=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})
export function filterGalas(list,{q='',cause='',sort='date'}){
  const t=q.trim().toLowerCase()
  return list.filter(g=>(!cause||g.cause===cause)&&`${g.title} ${g.city} ${g.cause}`.toLowerCase().includes(t))
    .sort((a,b)=>sort==='price'?a.price-b.price:sort==='raised'?b.raised/b.goal-a.raised/a.goal:a.date.localeCompare(b.date))
}
export const seatsLeft=(gala,orders)=>gala.seats-orders.filter(o=>o.galaId===gala.id).reduce((s,o)=>s+o.seats,0)
