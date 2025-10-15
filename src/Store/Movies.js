import { createSlice } from "@reduxjs/toolkit";

export const moviesSlice = createSlice({
    name: 'movies', //object:attribute
    initialState:{
    list:[
        {id: 1, title: '12Fail'},
        {id: 2, title: 'Vikings'},
    ]
},
    
    reducers:{
        addMovie:(state, action)=>{
            //const newMovie = {id:3, title: 'Robot'};
            state.list=[...state.list, action.payload]; //action.pl
        }
    }
});

export const {addMovie} = moviesSlice.actions;
export default moviesSlice.reducer;