import { Component } from "react";
import { Link, useNavigate } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import './Navbar.css';

function NavbarWrapper(props) {
  const navigate = useNavigate();
  return <Navbar {...props} navigate={navigate} />;
}

class Navbar extends Component {
  handleLogout = () => {
    this.props.navigate("/logout");
  };

  render() {
    return (
      <nav className="navbar">
        <div className="logo">CollegeDashboard</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/colleges">Colleges</Link></li>
          <li><Link to="/reviews">Reviews</Link></li>
          <li><Link to="/favorites">Favorites</Link></li>
          <li><button onClick={this.handleLogout}>Logout</button></li>
          <li><DarkModeToggle /></li>
        </ul>
      </nav>
    );
  }
}

export default NavbarWrapper;
