import {Link} from 'react-router-dom'
import {B,wa,pages} from '../data'
export default function Footer(){return <footer className="bg-navy text-slate-200 pt-10 pb-28 md:pb-10"><div className="wrap grid gap-8 md:grid-cols-3">
<div><h2>{B.name}</h2><p>{B.address}</p><p className="mt-3"><a href={B.tel}>{B.phone}</a><br/><a href={wa()}>WhatsApp +91 83689 30727</a><br/><a href={'mailto:'+B.email}>{B.email}</a></p></div>
<ul className="md:col-span-2 columns-2">{pages.map(x=><li key={x.path} className="py-1"><Link to={x.path}>{x.nav}</Link></li>)}</ul></div></footer>}
