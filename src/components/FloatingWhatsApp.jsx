import {B,wa} from '../data'
export default function FloatingWhatsApp(){return <>
<a href={wa()} className="btn-wa hidden md:block fixed bottom-6 right-6 z-40 rounded-full shadow-xl">Book on WhatsApp</a>
<div className="md:hidden fixed bottom-0 inset-x-0 z-40 flex bg-white border-t pb-[env(safe-area-inset-bottom)]"><a href={wa()} className="w-[65%] bg-wa text-navy text-center font-semibold py-4">Book on WhatsApp</a><a href={B.tel} className="w-[35%] text-navy text-center font-semibold py-4">Call</a></div></>}
