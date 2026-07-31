import { Outlet } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="m-3">
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  );
}

export default App;
