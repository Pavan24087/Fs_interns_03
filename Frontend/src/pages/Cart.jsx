import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate} from "react-router-dom"
import "./Cart.css"

function Cart(){

 const [items,setItems] = useState([]);
 const navigate = useNavigate()


const getCart = ()=>{
  API.get("/api/cart")
  .then(res=>setItems(res.data))
  .catch(err=>console.log(err));
 }

 useEffect(()=>{
  getCart();
 },[]);

 const increaseQty = async(id)=>{
  await API.put(`/api/cart/increase/${id}`);
  getCart();
 }

 const decreaseQty = async(id)=>{
  await API.put(`/api/cart/decrease/${id}`);
  getCart();
 }


const checkout = async () => {

 const res = await API.post("/api/orders/checkout");

 console.log("Checkout response:", res.data);

 const orderId = res.data.order._id;

 console.log("Order ID:", orderId);

 navigate(`/payment/${orderId}`);


};

 return(

  <div className="cart_container">
   <h2 className="cart_title">Your Cart</h2>


   {items.map(item=>(
    <div key={item._id} className="cart_item">

   <div className="cart_left">
   <img 
       src={`https://fs-interns-03.onrender.com/images/${item.menuId.image}`} 
       width={120}
     />

  <div className="cart_info">
   <h3>{item.menuId.name}</h3>

   <p>₹{item.menuId.price}</p>

   </div>
   </div>

   <div className="cart_right">

   <div className="qty_box">

      <button onClick={()=>decreaseQty(item._id)}>
       -
      </button>

      <span> Qty: {item.quantity} </span>

      <button onClick={()=>increaseQty(item._id)}>
       +
      </button>
    </div>  

    

    

    {/* <div className="item_total"> */}
     <p className="item_total">Total: ₹{item.menuId.price * item.quantity}</p>

     </div>
 </div>
))}

<div className="cart_footer">
     <h2>Total ₹{
        items.reduce((total,item)=>
        total + item.menuId.price * item.quantity,0)
      }</h2>

     <button onClick={checkout} className="checkout_btn">
      Checkout
      </button>
      </div>

  

  </div>

 );

}

export default Cart;