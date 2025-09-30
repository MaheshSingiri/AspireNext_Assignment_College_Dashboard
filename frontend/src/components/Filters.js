import { Component } from "react";

class Filters extends Component {
  handleChange = (e) => {
    const { filters, onFilterChange } = this.props;
    onFilterChange({ ...filters, [e.target.name]: e.target.value });
  };

  render() {
    const { filters } = this.props;
    return (
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          name="search"
          value={filters.search}
          onChange={this.handleChange}
          className="input-elm"
        />
        <select name="location" value={filters.location} onChange={this.handleChange} className="dd1">
          <option value="">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Chennai">Chennai</option>
        </select>
        <select name="course" value={filters.course} onChange={this.handleChange} className="dd2">
          <option value="">All Courses</option>
          <option value="Computer Science">CSE</option>
          <option value="Electronics">ECE</option>
          <option value="MBA">MBA</option>
          <option value="MBBS">MBBS</option>
        </select>
        <select name="sort" value={filters.sort} onChange={this.handleChange} className="dd3">
          <option value="">Sort by Fee</option>
          <option value="fee_asc">Low → High</option>
          <option value="fee_desc">High → Low</option>
        </select>
      </div>
    );
  }
}

export default Filters;
