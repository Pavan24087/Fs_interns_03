import { useState } from "react";
import API from "../api/axios";
import "./Reservation.css"

function Reservation() {

  const [form, setForm] = useState({
    name:"",
    phone:"",
    date:"",
    time:"",
    guests:""
  });

  const handleSubmit = async () => {

    await API.post("/reservations", form);

    alert("Reservation Successful");

  };

  return (

    <div className="reservation_container">
    <div className="reservation_page">

      <h2>Book Table</h2>

      <input placeholder="Name"
        onChange={(e)=>setForm({...form,name:e.target.value})}/>

      <input placeholder="Phone"
        onChange={(e)=>setForm({...form,phone:e.target.value})}/>

      <input type="date"
        onChange={(e)=>setForm({...form,date:e.target.value})}/>

      <input type="time"
        onChange={(e)=>setForm({...form,time:e.target.value})}/>

      <input placeholder="Guests"
        onChange={(e)=>setForm({...form,guests:e.target.value})}/>

      <button onClick={handleSubmit}>Reserve</button>

    </div>

    </div>
  );
}

export default Reservation;