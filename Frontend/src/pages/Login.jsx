import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      const res = await API.post("/api/auth/login",{
        email,
        password
      });

      localStorage.setItem("token",res.data.token);
      localStorage.setItem("userName", res.data.name);

      navigate("/");

    } catch (error) {

      console.log(error);

      alert("Login failed");

    }

  };

  return (

    <div className="login_container">

    <div className="login_page">

      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

      <p id="paragraph">
        Don't have account ?
        <Link to="/register"> Register</Link>
      </p>

    </div>

    </div>

  );

}

export default Login;