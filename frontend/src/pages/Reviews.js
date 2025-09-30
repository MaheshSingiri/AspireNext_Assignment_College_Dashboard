import { Component } from "react";
import axios from "axios";
import './Reviews.css';

class Reviews extends Component {
  state = {
    reviews: [],
    colleges: [],
    form: { collegeId: "", rating: 5, comment: "" },
    isError: false
  };

  componentDidMount() {
    this.fetchData();
  }

  fetchData = async () => {
    try {
      const collegesRes = await axios.get("http://localhost:5000/colleges");
      const reviewsRes = await axios.get("http://localhost:5000/reviews");

      const reviewsWithNames = reviewsRes.data.map((r) => {
        const c = collegesRes.data.data.find((col) => col.id === r.collegeId);
        return { ...r, collegeName: c ? c.name : "" };
      });

      this.setState({ colleges: collegesRes.data.data, reviews: reviewsWithNames, isError: false });
    } catch (error) {
      console.error(error);
      this.setState({ isError: true });
    }
  };

  handleChange = (e) => {
    this.setState({ form: { ...this.state.form, [e.target.name]: e.target.value } });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    if (!this.state.form.collegeId) return alert("Select a college!");
    try {
      await axios.post("http://localhost:5000/reviews", this.state.form);
      this.setState({ form: { collegeId: "", rating: 5, comment: "" } });
      this.fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  render() {
    const { reviews, colleges, form, isError } = this.state;
    if (isError) return <p>Failed to fetch reviews. Please check backend.</p>;

    return (
      <div>
        <h2>Reviews</h2>
        <form onSubmit={this.handleSubmit}>
          <select name="collegeId" value={form.collegeId} onChange={this.handleChange}>
            <option value="">Select College</option>
            {colleges.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            type="number"
            name="rating"
            min="1"
            max="5"
            value={form.rating}
            onChange={this.handleChange}
            placeholder="Rating 1-5"
          />
          <textarea
            name="comment"
            value={form.comment}
            onChange={this.handleChange}
            placeholder="Your comment"
          />
          <button type="submit">Add Review</button>
        </form>

        <h3>All Reviews</h3>
        {reviews.length > 0 ? (
          reviews.map((r) => (
            <div key={r.id} className="review-item">
              <p><strong>{r.collegeName}</strong> (Rating: {r.rating})</p>
              <p>{r.comment}</p>
              <p><em>{new Date(r.createdAt).toLocaleString()}</em></p>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    );
  }
}

export default Reviews;
