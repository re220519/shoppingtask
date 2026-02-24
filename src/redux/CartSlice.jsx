import { createSlice } from "@reduxjs/toolkit";

const CartSlice=createSlice({
    name:"Cart",
    initialState:{
        items:[]
    },
    reducers:{
        addToCart:(state,action)=>{
             state.items.push(action.payload)
        },
        clearCart:(state)=>
            state.items= []

        

    }
}
)
export const {addToCart,clearCart}=CartSlice.actions
export default CartSlice.reducer