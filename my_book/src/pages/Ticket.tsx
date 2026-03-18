import React, { useState } from "react"
import "../styles/ticket.css"

function Ticket(){

const [date,setDate] = useState(16)
const [selectedTime,setSelectedTime] = useState("")

const [selectedSeats,setSelectedSeats] = useState<string[]>([])
const [message,setMessage] = useState("")

const seatPrice = 150

const seats = ["A1","A2","A3","B1","B2","B3" ,"C1","C2","C3" ,"D1","D2","D3"]

const theatres = [
{
name:"VVM Cinemas 3D 2K AC Dts, Ponneri: Chennai",
shows:["11:15 AM","02:15 PM","06:15 PM","09:15 PM"]
},
{
name:"Shree Radha Movie Park 4K Dolby Atmos: Redhills",
shows:["11:30 AM","03:00 PM","06:30 PM","10:00 PM"]
},
{
name:"Rohini Silver Screens: Koyambedu",
shows:["01:10 PM","09:10 PM","11:30 PM"]
}
]

const toggleSeat = (seat: string)=>{

if(selectedSeats.includes(seat)){
setSelectedSeats(selectedSeats.filter(s=>s!==seat))
}else{
setSelectedSeats([...selectedSeats,seat])
}

}

const bookTicket = ()=>{
setMessage("✅ Ticket Booked Successfully!")
setSelectedSeats([])
}

return(

<div className="ticket-page">

{/* Date selector */}

<div className="date-bar">

<div
className={date===14 ? "date active":"date"}
onClick={()=>setDate(14)}
>
SAT
<h3>14</h3>
MAR
</div>

<div
className={date===15 ? "date active":"date"}
onClick={()=>setDate(15)}
>
SUN
<h3>15</h3>
MAR
</div>

<div
className={date===16 ? "date active":"date"}
onClick={()=>setDate(16)}
>
MON
<h3>16</h3>
MAR
</div>

<div
className={date===17 ? "date active":"date"}
onClick={()=>setDate(17)}
>
TUE
<h3>17</h3>
MAR
</div>

</div>

<p className="lang">Tamil • 2D</p>

{/* Theatre list */}

{theatres.map((t,i)=>(

<div key={i} className="theatre-card">

<h3>{t.name}</h3>

<p className="cancel">Non-cancellable</p>

<div className="show-times">

{t.shows.map((time,index)=>(

<button 
key={index}
onClick={()=>setSelectedTime(time)}
className={selectedTime === time ? "time-btn active-time" : "time-btn"}
>
{time}
</button>

))}

</div>

</div>

))}

{/* Seat Selection */}

{selectedTime && (

<div className="seat-section">

<h2>Select Seats (Time: {selectedTime})</h2>

<div className="seat-grid">

{seats.map((seat)=>(

<button
key={seat}
onClick={()=>toggleSeat(seat)}
className={selectedSeats.includes(seat) ? "seat selected":"seat"}
>

{seat}

</button>

))}

</div>

<h3>Total Amount: ₹{selectedSeats.length * seatPrice}</h3>

<button className="book-btn" onClick={bookTicket}>
Book Ticket
</button>

{message && <h2 className="success">{message}</h2>}

</div>

)}

</div>

)

}

export default Ticket