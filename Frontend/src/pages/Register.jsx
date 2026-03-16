import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css"

function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {

    try{

      await API.post("/api/auth/register",{
        name,
        email,
        password
      });

      alert("Registration successful");

      navigate("/login");

    }
    catch(error){

      console.log(error);

      alert("Register failed");

    }

  };

  return(
    <div className="register_container">

    <div className="register_page">

      <h2>Register</h2>

      <input
        placeholder="Name"
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>

      <p id="paragraph">
        Already have account ?
        <Link to="/login"> Login</Link>
      </p>

    </div>

    </div>
  );

}

export default Register;