import React from "react";
import { useSelector } from "react-redux";
import RecipeCard from "../Components/RecipeCard";

function Favourites() {

  const favourites = useSelector(
    (state) => state.recipes.favourites
  );

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4" style={{ color: "#3B2923" }}>
        My Favourite Recipes ❤️
      </h2>

      {favourites.length === 0 ? (
        <p className="text-secondary">
          No favourite recipes added yet.
        </p>
      ) : (
        <div className="row g-4">
          {favourites.map((recipe) => (
            <div className="col-12 col-sm-6 col-lg-4" key={recipe.idMeal}>
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Favourites;