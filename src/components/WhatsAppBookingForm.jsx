import {useState} from 'react'
import {wa,fleet} from '../data'
export default function WhatsAppBookingForm(){
const [f,set]=useState({type:'One-Way',pickup:'',drop:'',when:'',cab:fleet[0].name})
const on=k=>e=>set({...f,[k]:e.target.value})
const send=e=>{e.preventDefault();location.href=wa(`Booking request\nTrip: ${f.type}\nPickup: ${f.pickup}\nDrop: ${f.drop||'To be decided'}\nDate & time: ${f.when.replace('T',' ')}\nCab: ${f.cab}`)}
const L=(t,el)=><label className="block text-sm font-semibold">{t}{el}</label>
return <form onSubmit={send} className="bg-white text-navy rounded-lg border-t-8 border-amber p-5 grid gap-3 sm:grid-cols-2">
{L('Trip type',<select className="field" value={f.type} onChange={on('type')}>{['One-Way','Round-Trip','Local','Airport'].map(x=><option key={x}>{x}</option>)}</select>)}
{L('Cab type',<select className="field" value={f.cab} onChange={on('cab')}>{fleet.map(x=><option key={x.name}>{x.name}</option>)}</select>)}
{L('Pickup location',<input required className="field" value={f.pickup} onChange={on('pickup')}/>)}
{L('Drop location',<input required={f.type!=='Local'} className="field" value={f.drop} onChange={on('drop')}/>)}
{L('Date and time',<input required type="datetime-local" className="field" value={f.when} onChange={on('when')}/>)}
<button className="btn-wa self-end">Book on WhatsApp</button></form>}
