import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Menu from "./pages/Menu";
import Reservation from "./pages/Reservation";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import TrackOrder from "./pages/TrackOrder"
import OrderSuccess from "./pages/OrderSuccess";
import AdminDashboard from "./pages/AdminDashboard";


function App() {

  return (
    <>
      <Navbar/>
      <Routes>

        <Route path="/" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/payment/:id" element={<Payment/>}/>
        <Route path="/order-success/:id" element={<OrderSuccess/>}/>
        <Route path="/track-order/:id" element={<TrackOrder/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        
        


      </Routes>

    </>
  );
}

export default App;