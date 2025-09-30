import { Component } from "react";
import { useNavigate } from "react-router-dom";
import './Home.css';

function HomeWrapper(props) {
  const navigate = useNavigate();
  return <Home {...props} navigate={navigate} />;
}

class Home extends Component {
  handleGetStarted = () => {
    this.props.navigate("/colleges");
  };

  render() {
    return (
      <div className="home-page">
        <h1>Welcome to College Dashboard</h1>
        <p>Explore colleges, add favorites, and manage reviews.</p>
        <button onClick={this.handleGetStarted}>Get Started</button>
      </div>
    );
  }
}

export default HomeWrapper;
