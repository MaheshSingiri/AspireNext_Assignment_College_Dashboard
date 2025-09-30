import { Component } from "react";
import axios from "axios";
import CollegeCard from "../components/CollegeCard";
import './Favorites.css';

class Favorites extends Component {
  state = { favorites: [], isError: false };

  componentDidMount() {
    this.fetchFavorites();
  }

  fetchFavorites = async () => {
    try {
      const res = await axios.get("http://localhost:5000/favorites");
      this.setState({ favorites: res.data, isError: false });
    } catch (error) {
      console.error(error);
      this.setState({ isError: true });
    }
  };

  removeFavorite = async (favId) => {
    try {
      await axios.delete(`http://localhost:5000/favorites/${favId}`);
      this.fetchFavorites();
    } catch (error) {
      console.error(error);
    }
  };

  render() {
    const { favorites, isError } = this.state;
    if (isError) return <p>Failed to fetch favorites.</p>;

    return (
      <div>
        <h2>Your Favorite Colleges</h2>
        <div className="college-grid">
          {favorites.length > 0 ? (
            favorites.map((c) => (
              <CollegeCard
                key={c.favId}
                college={c}
                onRemoveFavorite={() => this.removeFavorite(c.favId)}
                isFavorite={true}
              />
            ))
          ) : (
            <p>You have no favorite colleges yet.</p>
          )}
        </div>
      </div>
    );
  }
}

export default Favorites;
