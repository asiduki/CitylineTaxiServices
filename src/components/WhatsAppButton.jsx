import {B,wa} from '../data'
export default function Actions({msg}){return <div className="flex flex-wrap gap-3"><a className="btn-wa" href={wa(msg)} target="_blank" rel="noreferrer">Book on WhatsApp</a><a className="btn-call" href={B.tel}>Call Now</a></div>}
