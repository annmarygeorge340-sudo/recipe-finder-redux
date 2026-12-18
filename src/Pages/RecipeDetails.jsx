
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRecipeDetailsAPI } from "../Services/allAPI";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await getRecipeDetailsAPI(id);
        setRecipe(response.data.meals[0]);
      } catch (error) {
        console.log("Error fetching recipe:", error);
      }
    };

    fetchRecipe();
  }, [id]);

  return (
    <div className="container py-5">

      {recipe ? (
        <>
          {/* Recipe Details */}
          <div className="row align-items-center g-4">

            <div className="col-md-5">
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="img-fluid rounded-4 shadow"
              />
            </div>

            <div className="col-md-7">

              <h2 className="fw-bold mb-3">
                {recipe.strMeal}
              </h2>

              <p className="text-secondary">
                Category: {recipe.strCategory}
              </p>

              <p className="text-secondary">
                Area: {recipe.strArea}
              </p>

              {/* YouTube Video */}
              {recipe.strYoutube ? (
                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="btn mt-3"
                  style={{
                    backgroundColor: "#C87941",
                    color: "white"
                  }}
                >
                  ▶ Watch Recipe Video
                </a>
              ) : (
                <p className="text-secondary mt-3">
                  Recipe video is not available.
                </p>
              )}

            </div>
          </div>

          {/* Ingredients */}
          <div className="mt-5">
            <h3 className="fw-bold mb-3">
              Ingredients
            </h3>

            <ul className="list-group">
              {Array.from({ length: 20 }, (_, i) => {
                const ingredient = recipe[`strIngredient${i + 1}`];
                const measure = recipe[`strMeasure${i + 1}`];

                return ingredient?.trim() ? (
                  <li className="list-group-item" key={i}>
                    {ingredient} - {measure}
                  </li>
                ) : null;
              })}
            </ul>
          </div>

          {/* Cooking Instructions */}
          <div className="mt-5">
            <h3 className="fw-bold mb-3">
              Cooking Instructions
            </h3>

            <p
              className="text-secondary"
              style={{
                lineHeight: "1.9",
                whiteSpace: "pre-line"
              }}
            >
              {recipe.strInstructions}
            </p>
          </div>

        </>
      ) : (
        <p>Loading recipe...</p>
      )}

      {/* Back to Home */}
      <button
        className="btn mt-4"
        style={{
          backgroundColor: "#3B2923",
          color: "white"
        }}
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>

    </div>
  );
}

export default RecipeDetails;
