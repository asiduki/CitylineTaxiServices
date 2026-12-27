import {useState} from 'react'
import {B,wa} from '../data'
import Actions from './WhatsAppButton'
export default function ContactBlock(){
const [n,setN]=useState(''),[m,setM]=useState('')
const text=`Name: ${n}\n${m}`
return <div className="grid gap-8 md:grid-cols-2"><div><h2>Book on WhatsApp</h2><Actions/><p className="my-4">{B.phone}<br/><a className="underline" href={'mailto:'+B.email}>{B.email}</a><br/>{B.address}</p>
<iframe title="Map to Cityline Taxi" loading="lazy" className="w-full h-72" src={'https://maps.google.com/maps?output=embed&q='+encodeURIComponent(B.address)}/></div>
<form onSubmit={e=>{e.preventDefault();location.href=e.nativeEvent.submitter.value==='email'?`mailto:${B.email}?subject=Cab enquiry&body=${encodeURIComponent(text)}`:wa(text)}} className="grid gap-3 content-start"><h2>Send an enquiry</h2>
<input required aria-label="Your name" placeholder="Your name" className="field" value={n} onChange={e=>setN(e.target.value)}/>
<textarea required aria-label="Message" placeholder="Trip details" rows="5" className="field" value={m} onChange={e=>setM(e.target.value)}/>
<button value="wa" className="btn-wa">Send on WhatsApp</button><button value="email" className="btn-call">Send by email</button></form></div>}
