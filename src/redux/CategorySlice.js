import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState={
  categories:[],  
}

export const GetCategories= createAsyncThunk("Categories", async()=>{
    const response= await  fetch("https://fakestoreapi.com/products/categories")
    const data = response.json()
    return data;

})

export const CategorySlice= createSlice({
    name:"Categories",
    initialState:initialState,
    reducers:{},
    extraReducers:(builder)=>
        {
            builder.addCase(GetCategories.fulfilled,(state,action)=>{
                state.categories=action.payload;
            })
        }
})
export default CategorySlice.reducer;