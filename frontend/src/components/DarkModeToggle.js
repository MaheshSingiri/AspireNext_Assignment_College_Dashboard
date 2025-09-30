import { Component } from "react";
import './DarkModeToggle.css';

class DarkModeToggle extends Component {
  state = { dark: false };

  toggleDark = () => {
    this.setState({ dark: !this.state.dark }, () => {
      document.body.className = this.state.dark ? "dark-mode" : "";
    });
  };

  render() {
    return (
      <button className="dark-toggle" onClick={this.toggleDark}>
        {this.state.dark ? "Light Mode" : "Dark Mode"}
      </button>
    );
  }
}

export default DarkModeToggle;
