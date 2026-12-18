
import { createSlice } from "@reduxjs/toolkit";

const savedFavourites = JSON.parse(
  localStorage.getItem("favourites")
) || [];

const recipeSlice = createSlice({
  name: "recipes",

 initialState: {
  favourites: savedFavourites,
  searchResults: [],
},   
  reducers: {
    addToFavourites: (state, action) => {
      const exists = state.favourites.some(
        (recipe) => recipe.idMeal === action.payload.idMeal
      );

      

      if (!exists) {
        state.favourites.push(action.payload);
        localStorage.setItem(
          "favourites",
          JSON.stringify(state.favourites)
        );
      }
    },

    removeFromFavourites: (state, action) => {
      state.favourites = state.favourites.filter(
        (recipe) => recipe.idMeal !== action.payload
      );

      localStorage.setItem(
        "favourites",
        JSON.stringify(state.favourites)
      );
    },
    setSearchResults: (state, action) => {
  state.searchResults = action.payload;
},
clearSearchResults: (state) => {
  state.searchResults = [];
},
  },
});

export const {
  addToFavourites,
  removeFromFavourites,
  setSearchResults,
  clearSearchResults
} = recipeSlice.actions;
export default recipeSlice.reducer;
