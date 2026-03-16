import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Menu.css"

function Menu() {

  const [items, setItems] = useState([]);
  const name = localStorage.getItem("userName");

  useEffect(() => {
    API.get("/api/menu").then(res => setItems(res.data)); 
  }, []);

  const addToCart = async(id)=>{

 await API.post("/api/cart",{menuId:id});

 alert("Added to Cart");

};



  return (
    <div className="menu_page">


    {name && <h3>Welcome back, {name} 👋</h3>}

      <h2>Restaurant Menu</h2>
         
        <div className="menu_container">

      {items.map(item => (
        <div key={item._id} className="menu_card">
          
          <img 
          src={`https://fs-interns-03.onrender.com/images/${item.image}`} 
          alt={item.name} 
           width={200}
          />
          <h3>{item.name}</h3>
          <p>{item.price}</p>
          <p>{item.description}</p>

          <button onClick={()=>addToCart(item._id)} className="add_cart_btn">
          Add to Cart
          </button>

          
        </div>
      ))}

    </div>

     </div>
  );
}

export default Menu;