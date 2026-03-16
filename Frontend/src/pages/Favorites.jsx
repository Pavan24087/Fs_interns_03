// import { useEffect, useState } from "react";
// import API from "../api/axios";

// function Favorites(){

//  const [items,setItems] = useState([]);

//  useEffect(()=>{
//   API.get("/favorite").then(res=>setItems(res.data));
//  },[]);

//  return(

//   <div>

//    <h2>Your Favorite Items</h2>

//    {items.map(item=>(
//     <div key={item._id}>
//      <p>{item.menuId}</p>
//     </div>
//    ))}

//   </div>

//  );

// }

// export default Favorites;