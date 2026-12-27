export const SITE='https://www.taxiserviceinvaishali.in' // change to your domain
export const B={name:'Cityline Taxi Services',email:'citylinetaxi82@gmail.com',phone:'083689 30727',tel:'tel:+918368930727',
address:'VVIP Homes, C 501, Gaur City 2 Rd, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009'}
export const wa=(t='Hello Cityline, I want to book a cab.')=>`https://wa.me/918368930727?text=${encodeURIComponent(t)}`
// Fill in real fares (numbers, in ₹). null shows "Ask on WhatsApp".
export const fleet=[
{name:'Swift Dzire / Hyundai Aura',seats:'4',bags:'2 large bags',km:null,h8:null,h12:null},
{name:'Maruti Suzuki Ertiga',seats:'6–7',bags:'2–3 bags (fewer with all seats used)',km:null,h8:null,h12:null},
{name:'Toyota Innova Crysta',seats:'7',bags:'3–4 bags (fewer with all seats used)',km:null,h8:null,h12:null},
{name:'Tempo Traveller',seats:'12–17',bags:'Group luggage; confirm when booking',km:null,h8:null,h12:null}]
export const driverAllowance=null
export const reviews=['Punctual driver, clean car, smooth ride, affordable price, highly recommended.','My family was very happy and enjoyed the journey a lot.','I am used the taxi very good service.']
export const faqs=[
['How do I book?','Send your pickup, drop, date, time and cab type on WhatsApp. We confirm the fare and car in the chat.'],
['Are you open at night?','Yes, we take bookings 24x7.'],
['Are toll and parking included?','Toll, parking and state taxes are usually extra. Confirm the full fare before booking.'],
['One-way or round trip?','Both are available for outstation travel.'],
['Can I get an invoice?','Email citylinetaxi82@gmail.com for corporate billing.']]
const p=(path,nav,h1,title,desc,sections,group)=>({path,nav,h1,title:title+' | Cityline Taxi',desc,sections,group})
export const pages=[
p('/','Home','Taxi from Gaur City, any hour of the day','Taxi Service in Gaur City 2','24x7 AC cabs from Gaur City 2 for airport, local and outstation trips. Rated 5.0 on Google. Book on WhatsApp.',[
['Why choose Cityline','Clean AC cars, local drivers who know Gaur City’s gates and roads, punctual pickups and a fare agreed before you travel.']]),
p('/about','About Us','A local cab service from Gaur City 2','About Us','Meet Cityline Taxi Services: punctual, clean AC cabs with verified local drivers across Delhi NCR.',[
['Our story','Cityline is based at VVIP Homes, Gaur City 2. We serve neighbours heading to the office, the airport, the hospital or a family trip.'],
['What we commit to','Arriving on time, clean air-conditioned cars and verified local drivers.'],
['Where we serve','Greater Noida West, Ghaziabad and Delhi NCR, with outstation trips across North India.']]),
p('/fleet','Our Fleet','Choose a car for your group','Cab Fleet: Sedan, Ertiga, Innova, Traveller','Sedan, Ertiga, Innova Crysta and Tempo Traveller cabs with AC in Gaur City.',[
['Which car?','Pick a sedan for up to four people, an Ertiga or Crysta for families, and a Tempo Traveller for larger groups.']]),
p('/services','Services','Cab services','Cab Services','Airport, local, outstation, corporate and wedding cabs from Gaur City with clear pricing.',[
['Clear pricing','Ask for the fare, what it includes and extra charges before you confirm.']]),
p('/tariff-and-faqs','Tariff & FAQs','Tariff and common questions','Taxi Tariff and FAQs','Local 8hr/80km and 12hr/120km packages, outstation per-km rates, driver allowance and booking FAQs.',[
['What can add to your fare','Driver allowance, toll, parking, state tax, night charges and extra hours or km. We confirm these on WhatsApp.']]),
p('/contact','Contact Us','Book or ask us anything','Contact and Booking','WhatsApp or call 083689 30727, or email citylinetaxi82@gmail.com. Open 24x7.',[]),
p('/airport-taxi','Airport Taxi','Airport taxi to IGI and Hindon','Gaur City to Delhi Airport Taxi','24/7 pickups and drops for IGI Airport T1, T2, T3 and Hindon Airport from Gaur City and Ghaziabad.',[
['IGI and Hindon transfers','We drive to IGI Terminals 1, 2 and 3 and to Hindon Airport. Check your terminal on your ticket and share your flight number.'],
['When to leave','Allow extra time for peak-hour traffic. For IGI, plan around 1.5 to 2 hours of road travel.']],'s'),
p('/local-taxi','Local Cab Rental','Hire a cab by the hour','Local Cab Rental in Gaur City','8hr/80km and 12hr/120km cab packages for shopping, hospital visits, office and NCR sightseeing.',[
['One car for several stops','Use it for shopping, hospital visits, office commutes or a day of Delhi NCR sightseeing. The driver waits between stops.']],'s'),
p('/outstation-taxi','Outstation Taxi','Intercity cabs across North India','Outstation Taxi from Ghaziabad','One-way and round-trip outstation cabs from Gaur City and Ghaziabad across North India.',[
['One-way','For moving between cities without a return. Ask for the all-in one-way fare.'],['Round trip','The same car stays with you. Billing is usually per km, with a daily minimum and driver allowance.']],'s'),
p('/corporate-wedding-cabs','Corporate & Wedding','Cabs for offices and weddings','Corporate and Wedding Car Rental','Monthly corporate cabs with email invoicing and wedding guest transport in Delhi NCR.',[
['Monthly corporate cabs','Tell us shifts, routes and headcount. Invoices go by email from citylinetaxi82@gmail.com.'],['Wedding guests','Sedans, SUVs and Tempo Travellers for station, airport, hotel and venue runs. Share your event schedule early.']],'s'),
p('/taxi-in-gaur-city','Gaur City 1 & 2','Taxi in Gaur City 1 and 2','Taxi Service in Gaur City 1 & 2','Cab pickup at VVIP Homes, Gaur City 1 and 2 and nearby societies, 24x7.',[
['Pickup at your gate','We are at VVIP Homes and cover Gaur City 1, Gaur City 2 and nearby societies. Send your tower and gate number to avoid confusion.']]),
p('/taxi-in-greater-noida-west','Greater Noida West','Taxi in Greater Noida West','Taxi in Noida Extension','Cabs in Noida Extension, Techzone 4 and Pari Chowk for office, airport and outstation trips.',[
['Areas covered','Noida Extension, Techzone 4 and Pari Chowk. Book office drops, airport runs or an hourly car.']]),
p('/taxi-in-ghaziabad','Ghaziabad','Taxi in Ghaziabad','Taxi Service in Ghaziabad','Cabs in Vijay Nagar, Crossing Republik, Indirapuram, Vaishali and Vasundhara.',[
['Areas covered','Vijay Nagar, Crossing Republik, Indirapuram, Vaishali and Vasundhara, for local, airport and intercity travel.']]),
p('/agra-mathura-taxi','Agra & Mathura','Same-day cab to Mathura and Agra','Gaur City to Agra Mathura Cab','Same-day Yamuna Expressway cab from Gaur City and Ghaziabad to Mathura, Vrindavan and Agra.',[
['Distance and time','Agra is roughly 200–230 km each way, about 3.5–4.5 hours. Mathura is roughly 150–170 km, about 3 hours. Traffic and pickup point change this.'],
['A day plan','Leave early, take the Yamuna Expressway, and choose your stops. The Taj Mahal is closed on Fridays.']],'r'),
p('/haridwar-rishikesh-taxi','Haridwar & Rishikesh','Cab to Haridwar and Rishikesh','Gaur City to Haridwar Rishikesh Cab','Family and weekend pilgrimage cabs from Ghaziabad to Haridwar and Rishikesh.',[
['Distance and time','Haridwar is roughly 200 km, about 4–5 hours; Rishikesh is about 25 km further. Festival weekends take longer.'],['Trip options','Same-day darshan, or a two-day trip with Ganga Aarti and an overnight stay. Hotel costs are separate.']],'r'),
p('/hill-station-taxi','Hill Stations','Cabs to Shimla, Manali and Nainital','Shimla Manali Nainital Taxi','Multi-day hill station cab packages from Gaur City with experienced hill drivers.',[
['Nainital','Roughly 300 km, 7–8 hours. Plan 2–3 days.'],['Shimla','Roughly 370 km, 8–9 hours. Plan 3–4 days.'],['Manali','Roughly 560 km, 13–15 hours. Plan 5–6 days.'],['Hill driving','Ask for an experienced hill driver. Weather and road closures can change timings.']],'r')]
