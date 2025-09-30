import React from "react";
import './CollegeCard.css';

const CollegeCard = ({ college, onAddFavorite, onRemoveFavorite, isFavorite }) => {
  return (
    <div className="college-card">
      <h3>{college.name}</h3>
      <p><strong>Location:</strong> {college.location}</p>
      <p><strong>Course:</strong> {college.course}</p>
      <p><strong>Fee:</strong> ₹{college.fee}</p>

      {onAddFavorite && !isFavorite && (
        <button className="fav-btn" onClick={() => onAddFavorite(college.id)}>
          Add to Favorites
        </button>
      )}

      {onRemoveFavorite && (
        <button className="remove-btn" onClick={onRemoveFavorite}>
          Remove
        </button>
      )}
    </div>
  );
};

export default CollegeCard;
