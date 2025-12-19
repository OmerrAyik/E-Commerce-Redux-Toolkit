import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { STATUS } from "../utils/status";

const initialState = {
  products: [],
  productStatus: STATUS.IDLE,
  productDetail: [],
  productDetailStatus: STATUS.IDLE,
};

export const GetProducts = createAsyncThunk("Products", async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  return data;
});

export const GetDetailProducts = createAsyncThunk(
  "ProductsDetail",
  async (id) => {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    return data;
  }
);
export const GetCategoryProducts = createAsyncThunk("GetCategoryType",async (category) => {
    const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
    const data = await response.json();
    return data;
  }
);

export const ProductSlice = createSlice({
  name: "Products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetProducts.pending, (state) => {
        state.productStatus = STATUS.LOADING;
      })
      .addCase(GetProducts.fulfilled, (state, action) => {
        state.productStatus = STATUS.SUCCESS;
        state.products = action.payload;
      })
      .addCase(GetProducts.rejected, (state) => {
        state.productStatus = STATUS.FAIL;
      });
    builder
      .addCase(GetDetailProducts.pending, (state) => {
        state.productDetailStatus = STATUS.LOADING;
      })
      .addCase(GetDetailProducts.fulfilled, (state, action) => {
        state.productDetailStatus = STATUS.SUCCESS;
        state.productDetail = action.payload;
      })
      .addCase(GetDetailProducts.rejected, (state) => {
        state.productDetailStatus = STATUS.FAIL;
      });
    builder
      .addCase(GetCategoryProducts.pending, (state) => {
        state.productStatus = STATUS.LOADING;
      })
      .addCase(GetCategoryProducts.fulfilled, (state, action) => {
        state.productStatus = STATUS.SUCCESS;
        state.products = action.payload;
      })
      .addCase(GetCategoryProducts.rejected, (state) => {
        state.productStatus = STATUS.FAIL;
      });
  },
});
export default ProductSlice.reducer;
