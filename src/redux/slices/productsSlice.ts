import { IProduct } from "@/interfaces/IProduct";
import apiServices from "@/services/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


type ProductsSlice = {
    products: IProduct[]
}
const initialState: ProductsSlice = {
    products: []
}


export const getAllProducts = createAsyncThunk("products/getAllProducts", async () => {
    const products = await apiServices.getProdects()
    return products;
})


const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(getAllProducts.pending, () => {

        })
        builder.addCase(getAllProducts.fulfilled, (state, action) => {

            state.products = action.payload
            

        })
        builder.addCase(getAllProducts.rejected, () => {

        })


    },
})


export const productsReducer = productsSlice.reducer