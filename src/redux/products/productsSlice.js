import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "reselect";

export const productsSlice = createSlice({
  name: "products",
  initialState: {
    productsArray: [],
    cartArray: [],
  },
  reducers: {
    setProducts: (state, action) => {
      state.productsArray = [...action.payload];
      state.productsArray.forEach((product, idx) => {
        product.quantity = 1;
        product.uniqueId = idx;
      });
      // console.log(state.productsArray);
    },
    addProductInCart: (state, action) => {
      const pID = action.payload;
      if (state.cartArray.length == 0){state.cartArray = [
          state.productsArray.find((item) => item.uniqueId == pID),
        ];}
      else {
        const product = state.productsArray.find(
          (item) => item.uniqueId == pID
        );
        const productInCart = state.cartArray.find(
          (item) => item.uniqueId == pID
        );
        if (productInCart) {
          productInCart.quantity+= 1;
        } else {
          state.cartArray.push(product);
        }
      }
    },
    decreaseProductQtyInCart: (state, action) => {
      const pID = action.payload;
      const productInCart = state.cartArray.find(
        (item) => item.uniqueId == pID
      );
      if (productInCart) {
        productInCart.quantity -= 1;
        if (productInCart.quantity == 0) {
          state.cartArray = state.cartArray.filter(
            (item) => item.uniqueId != pID
          );
        }
      }
    },
    removeProductInCart: (state, action) => {
      const pID = action.payload;
      state.cartArray = state.cartArray.filter(
        (item) => item.uniqueId != pID
      );
    },
  },
});

// Action creators are generated for each case reducer function
export const { setProducts, addProductInCart, removeProductInCart,decreaseProductQtyInCart } =
  productsSlice.actions;

const selectProductsArray = (state) => state.products.productsArray;
const selectCategory = (state, category) => category;

export const selectProductsByCategory = createSelector([selectProductsArray, selectCategory], (products, category) =>
  products.filter(product => product.category === category)
);
export default productsSlice.reducer;
