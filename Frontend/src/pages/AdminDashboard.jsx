import { useEffect, useState } from "react";
import API from "../api/axios";
import "./AdminDashboard.css"

function AdminDashboard(){

 const [items,setItems] = useState([]);

 const [name,setName] = useState("");
 const [price,setPrice] = useState("");
 const [description,setDescription] = useState("");
 const [image,setImage] = useState(null);

 const fetchMenu = async()=>{

  const res = await API.get("/api/menu");
  setItems(res.data);

 };

 useEffect(()=>{
  fetchMenu();
 },[]);

 // ADD PRODUCT
 const addProduct = async()=>{

  const formData = new FormData();

  formData.append("name",name);
  formData.append("price",price);
  formData.append("description",description);
  formData.append("image",image);

  await API.post("/api/menu", formData);

  alert("Product Added");

  fetchMenu();
 };

 const deleteProduct = async(id)=>{

  await API.delete(`/api/menu/${id}`);

  fetchMenu();
    setName("");
  setPrice("");
  setDescription("");
  setImage(null);
 };

 return(

  <div className="admin_container">

   <h2 className="admin_title">Admin Dashboard</h2>

   {/* ADD PRODUCT FORM */}
   <div className="add_product">

   <h3>Add New Product</h3>

   <input
    placeholder="Food Name"
    onChange={(e)=>setName(e.target.value)}
   />

   <input
    placeholder="Price"
    onChange={(e)=>setPrice(e.target.value)}
   />

   <input
    placeholder="Description"
    onChange={(e)=>setDescription(e.target.value)}
   />

   <input
    type="file"
    onChange={(e)=>setImage(e.target.files[0])}
   />

   <button onClick={addProduct}>
    Add Product
   </button>

   </div>

   <hr/>

    <h3 className="product_title">All Products</h3>

    <div className="product_grid">

   {items.map(item=>(

    <div key={item._id} className="product_card">

     <img
      src={`https://fs-interns-03.onrender.com/images/${item.image}`}
      width={120}
     />

     <h3>{item.name}</h3>

     <p>₹{item.price}</p>

     <button onClick={()=>deleteProduct(item._id)}>
      Delete
     </button>

    </div>

   ))}

  </div>
  </div>

 );

}

export default AdminDashboard;