import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Payment.css"

function Payment(){

 const { id } = useParams();
 console.log("Order ID from URL:", id);
 const navigate = useNavigate();

 const [method,setMethod] = useState("");

 const pay = async(method)=>{

if(!id){
alert("Order ID missing");
return;
 }

  await API.post(`/api/orders/payment/${id}`,{
   method
  });

  alert("Payment Successful");

  navigate(`/track-order/${id}`);

 };

 return(

 <div className="payment_page">

  <h2>Select Payment Method</h2>

  <div className="payment_methods">

   <button onClick={()=>setMethod("upi")}>UPI</button>
   <button onClick={()=>setMethod("card")}>Card</button>
   <button onClick={()=>pay("Cash On Delivery")}>Cash On Delivery</button>

  </div>

  {/* UPI SECTION */}

  {method==="upi" && (

   <div className="upi_box">

    <h3>Scan QR to Pay</h3>

    <img
     src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi-payment"
     alt="QR"
    />

    <button onClick={()=>pay("UPI")}>
     I have Paid
    </button>

   </div>

  )}

  {/* CARD SECTION */}

  {method==="card" && (

   <div className="card_box">

    <input placeholder="Card Number"/>

    <input placeholder="Card Holder Name"/>

    <input placeholder="Expiry Date"/>

    <input placeholder="CVV"/>

    <button onClick={()=>pay("Card")}>
     Pay Now
    </button>

   </div>

  )}

 </div>

 );

}

export default Payment;