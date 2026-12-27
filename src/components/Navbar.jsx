import {useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {B,wa,pages} from '../data'
export default function Navbar(){
const [open,setOpen]=useState(null),{pathname}=useLocation()
const [at,setAt]=useState(pathname); if(at!==pathname){setAt(pathname);setOpen(null)}
const link=x=><Link key={x.path} to={x.path} className="block px-3 py-2 hover:text-amber">{x.nav}</Link>
const drop=(label,g)=><div className="relative"><button className="px-3 py-2" aria-expanded={open===g} onClick={()=>setOpen(open===g?null:g)}>{label} ▾</button>{open===g&&<div className="lg:absolute bg-navy min-w-52 shadow-lg">{pages.filter(x=>x.group===g).map(link)}</div>}</div>
return <header className="sticky top-0 z-30 bg-navy text-white">
<a href={'mailto:'+B.email} className="block text-center text-sm py-1 bg-amber text-navy">24x7 service · {B.email}</a>
<div className="wrap flex items-center justify-between py-3"><Link to="/" className="font-head text-2xl font-bold">Cityline Taxi</Link>
<button className="lg:hidden border rounded px-3 py-1" onClick={()=>setOpen(open==='menu'?null:'menu')}>Menu</button>
<a className="btn-wa hidden lg:block lg:order-last py-2" href={wa()}>WhatsApp Us</a>
<nav className="hidden lg:flex items-center">{pages.slice(0,3).map(link)}{drop('Services','s')}{drop('Routes','r')}{pages.slice(4,6).map(link)}</nav></div>
{open&&<nav className="lg:hidden wrap pb-4 max-h-[65vh] overflow-auto">{pages.filter(x=>x.path!=='/').map(link)}</nav>}
</header>}
