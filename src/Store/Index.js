import { configureStore } from "@reduxjs/toolkit";
import  moviesReducer from "./Movies";
import userReducer from "./User";

export const store = configureStore({
    reducer: { // object passing
    movies:moviesReducer, //moviesReducer //moviesSlice
    user:userReducer,
    
    }

});