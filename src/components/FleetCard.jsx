import Actions from './WhatsAppButton'
export const rs=(v,u='')=>v==null?'Ask on WhatsApp':`₹${v}${u}`
export default function FleetCard({car}){return <article className="border-b-4 border-navy bg-slate-50 p-5"><h3 className="text-xl">{car.name}</h3><p>{car.seats} seats, AC<br/>{car.bags}<br/>Per km: {rs(car.km)}</p><div className="mt-4"><Actions msg={`I want to book a ${car.name}.`}/></div></article>}
