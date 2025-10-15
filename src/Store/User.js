import { createSlice } from "@reduxjs/toolkit";

export const usersSlice = createSlice({
    name: 'users',
    initialState: {
        list: [
            { id: 1, name: 'Mahrukh' },
            { id: 2, name: 'Sehar' },
        ]
    },
    reducers: {
        addUser: (state, action) => {
            state.list = [...state.list, action.payload];
        }
    }
});

export const { addUser } = usersSlice.actions;
export default usersSlice.reducer;
