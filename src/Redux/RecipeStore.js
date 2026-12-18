import { configureStore } from "@reduxjs/toolkit";
import recipeReducer from "./Slice/RecipeSlice";

export const store = configureStore({
  reducer: {
    recipes: recipeReducer,
  },
});