import axios from "axios";

const baseURL = "https://www.themealdb.com/api/json/v1/1/";

export const searchRecipesAPI = (name) => {
  return axios.get(`${baseURL}search.php`, {
    params: { s: name },
  });
};

export const getRecipeDetailsAPI = (id) => {
  return axios.get(`${baseURL}lookup.php`, {
    params: { i: id },
  });
};