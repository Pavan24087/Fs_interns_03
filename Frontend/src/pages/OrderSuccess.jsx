import {     useParams } from "react-router-dom";

function OrderSuccess(){

 const { id } = useParams();


 return(

  <div style={{textAlign:"center",marginTop:"100px"}}>

   <h1 style={{color:"green"}}>✅ Payment Successful</h1>

   <h2>Your order has been placed successfully</h2>

   <p>Order ID: {id}</p>

  

  </div>

 );

}

export default OrderSuccess;