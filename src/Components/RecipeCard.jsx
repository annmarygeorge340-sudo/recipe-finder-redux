
import React from "react";
import Card from "react-bootstrap/Card";
import { useDispatch, useSelector } from "react-redux";
import {
  addToFavourites,
  removeFromFavourites
} from "../Redux/Slice/RecipeSlice";
import { useNavigate } from "react-router-dom";

function RecipeCard({ recipe }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const favourites = useSelector(
    (state) => state.recipes.favourites
  );

  const isFavourite = favourites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  const handleFavourite = (e) => {
    e.stopPropagation();

    if (isFavourite) {
      dispatch(removeFromFavourites(recipe.idMeal));
    } else {
      dispatch(addToFavourites(recipe));
    }
  };

  const handleCardClick = () => {
    navigate(`/recipe/${recipe.idMeal}`);
  };

  return (
    <Card
   className="recipe-card h-100 shadow-sm overflow-hidden"
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}
    >
      <Card.Img
        variant="top"
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={{
          height: "250px",
          width: "100%",
          objectFit: "cover"
        }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>
          {recipe.strMeal}
        </Card.Title>

        <button
          type="button"
          className={`btn mt-auto ${
            isFavourite ? "btn-danger" : "btn-outline-dark"
          }`}
          onClick={handleFavourite}
        >
          {isFavourite
            ? "♥ Remove from Favourites"
            : "♡ Add to Favourites"}
        </button>
      </Card.Body>
    </Card>
  );
}

export default RecipeCard;
