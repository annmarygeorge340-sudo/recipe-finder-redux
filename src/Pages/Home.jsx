
import React, { useEffect, useState, useRef } from "react";
import { searchRecipesAPI } from "../Services/allAPI";
import RecipeCard from "../Components/RecipeCard";
import { useDispatch, useSelector } from "react-redux";
import {setSearchResults,clearSearchResults} from "../Redux/Slice/RecipeSlice";

function Home() {


const dispatch = useDispatch();

const searchResults = useSelector(
  (state) => state.recipes.searchResults
);

  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
 
  const [hasSearched, setHasSearched] = useState(false);
const [loading, setLoading] = useState(false);
  const searchResultsRef = useRef(null);
  const popularRecipesRef = useRef(null);

  // Fetch popular recipes
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await searchRecipesAPI("chicken");
        setRecipes(response.data.meals || []);
      } catch (error) {
        console.log("Recipe fetch error:", error);
      }
    };

    fetchRecipes();
  }, []);

  // Scroll to search results after they appear
  useEffect(() => {
    if (searchResults.length > 0) {
      searchResultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [searchResults]);

  // Search recipes
 const handleSearch = async (e) => {
  e.preventDefault();

  if (!searchTerm.trim()) return;

  setLoading(true);
  setHasSearched(false);
  dispatch(setSearchResults([]));

  try {
    const response = await searchRecipesAPI(searchTerm.trim());

    dispatch(setSearchResults(response.data.meals || []));
    setHasSearched(true);

  } catch (error) {
    console.log("Search error:", error);
  } finally {
    setLoading(false);
  }
};
const handleClearSearch = () => {
  dispatch(clearSearchResults());
  setSearchTerm("");
  setHasSearched(false);
};

const handleExploreRecipes = () => {
  popularRecipesRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

  return (
    <div>
      {/* Hero Section */}
      <section className="container py-5">
        <div className="row align-items-center py-5">
          <div className="col-lg-6">
            <p className="fw-semibold mb-3" style={{ color: "#C87941" }}>
              YOUR DAILY DOSE OF DELICIOUSNESS
            </p>

            <h1 className="display-4 fw-bold mb-4" style={{ color: "#3B2923" }}>
              Discover Recipes
              <br />
              That Make You
              <br />
              <span style={{ color: "#C87941" }}>Feel at Home.</span>
            </h1>

            <p className="fs-5 mb-4 text-secondary">
              Explore delicious recipes, discover new flavours
              and find inspiration for your next meal.
            </p>

          <button
           className="btn px-4 py-3 text-white fw-semibold"
    style={{ backgroundColor: "#3B2923" }}
     onClick={handleExploreRecipes}
  >
  Explore Recipes
</button>
          </div>

          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
              alt="Delicious healthy food"
              className="img-fluid rounded-4 shadow"
            />
          </div>
        </div>
      </section>

      {/* Popular Recipes */}
     <section className="container py-5" ref={popularRecipesRef}>
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: "#3B2923" }}>
            Popular Recipes
          </h2>
          <p className="text-secondary">
            Delicious ideas to inspire your next meal.
          </p>
        </div>

        <div className="row g-4">
          {recipes.map((recipe) => (
            <div className="col-12 col-sm-6 col-lg-4" key={recipe.idMeal}>
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      </section>

      {/* Search Section */}
      <section className="container py-4">
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: "#3B2923" }}>
            Find Your Perfect Recipe
          </h2>
          <p className="text-secondary">
            What are you craving today?
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-9">
            <div className="input-group shadow-sm">
              <form onSubmit={handleSearch} className="d-flex gap-2 w-100">
                <input
                  type="text"
                  className="form-control py-3"
                  placeholder="Search for recipes..."
                  style={{ minHeight: "60px", fontSize: "18px" }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  className="btn text-white px-4"
                    disabled={loading}
                  style={{
                    backgroundColor: "#3B2923",
                    minHeight: "60px",
                    fontSize: "18px",
                  }}
                >
                 {loading ? "Searching..." : "Search"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* No Results Message */}
      {hasSearched && searchResults.length === 0 && (
  <div className="text-center py-5">
    <h4 style={{ color: "#3B2923" }}>
      Oops! No Recipes Found 😕
    </h4>
    <p className="text-secondary">
      We couldn't find any recipes. Try searching for another dish!
    </p>
  </div>
)}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <section
          className="container py-5"
          ref={searchResultsRef}
        >
          <h2 className="fw-bold mb-4" style={{ color: "#3B2923" }}>
            Search Results
          </h2>
<button
  className="btn btn-outline-dark mb-4"
  onClick={handleClearSearch}
>
  ✕ Clear Search
</button>
          <div className="row g-4">
            {searchResults.map((recipe) => (
              <div className="col-12 col-sm-6 col-lg-4" key={recipe.idMeal}>
                <RecipeCard recipe={recipe} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
