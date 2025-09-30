import { Component } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Colleges from "./pages/Colleges";
import Reviews from "./pages/Reviews";
import Favorites from "./pages/Favorites";
import Logout from "./pages/Logout";
import './App.css';

class App extends Component {
  render() {
    return (
      <Router>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </div>
      </Router>
    );
  }
}

export default App;
