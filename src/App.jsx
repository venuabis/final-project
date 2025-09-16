import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import BusList from "./BusList";
import SeatBooking from "./SeatBooking";
import Confirmation from "./Confirmation";
import BookingHistory from "./BookingHistory";
// import Admin from "./Admin";
// Component = Logic + UI
// 2. Default export
export function App() {
  const navigate = useNavigate();

  return (
    <div className="App">
      {/* Common */}
      <AppBar position="sticky" className="app-bar-container">
        <Toolbar>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate("/buses")}>
            BusList
          </Button>
          <Button color="inherit" onClick={() => navigate("/seat-booking/1")}>
            SeatBooking
          </Button>
          <Button color="inherit" onClick={() => navigate("/confirmation")}>
            Confirmation
          </Button>
          <Button color="inherit" onClick={() => navigate("/BookingHistory")}>
            BookingHistory
          </Button>
          {/* <Button color="inherit" onClick={() => navigate("/admin")}>
            Admin
            </Button> */}
          <Button color="inherit" onClick={() => navigate("/login")}>
            Login
          </Button>
          <Button color="inherit" onClick={() => navigate("/register")}>
            Register
          </Button>
        </Toolbar>
      </AppBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/buses" element={<BusList />} />
        <Route path="/seat-booking/:busId" element={<SeatBooking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/BookingHistory" element={<BookingHistory />} />
        <Route path="/Home" element={<Home />} />
        {/* <Route path="/admin" element={<Admin />} /> */}
      </Routes>
    </div>
  );
}
