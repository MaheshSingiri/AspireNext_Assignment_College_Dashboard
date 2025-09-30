import { Component } from "react";
import axios from "axios";
import CollegeCard from "../components/CollegeCard";
import Filters from "../components/Filters";
import './Colleges.css';

class Colleges extends Component {
  state = {
    colleges: [],
    filters: { search: "", location: "", course: "", sort: "" },
    isError: false,
  };

  componentDidMount() {
    this.fetchColleges();
  }

  fetchColleges = async () => {
    const { filters } = this.state;
    const params = {};
    Object.keys(filters).forEach(k => { if (filters[k]) params[k] = filters[k]; });
    try {
      const res = await axios.get("http://localhost:5000/colleges", { params });
      this.setState({ colleges: res.data.data, isError: false });
    } catch (error) {
      console.error(error);
      this.setState({ isError: true });
    }
  };

  handleFilterChange = (filters) => {
    this.setState({ filters }, () => this.fetchColleges());
  };

  addFavorite = async (id) => {
    try {
      await axios.post("http://localhost:5000/favorites", { collegeId: id });
      this.fetchColleges();
    } catch (error) {
      console.error(error);
    }
  };

  render() {
    const { colleges, filters, isError } = this.state;
    if (isError) return <p>Failed to fetch colleges. Please check backend server.</p>;

    return (
      <div>
        <h2>Colleges</h2>
        <Filters filters={filters} onFilterChange={this.handleFilterChange} />
        <div className="college-grid">
          {colleges.length > 0 ? (
            colleges.map(c => (
              <CollegeCard key={c.id} college={c} onAddFavorite={this.addFavorite} />
            ))
          ) : (
            <p>No colleges found</p>
          )}
        </div>
      </div>
    );
  }
}

export default Colleges;
