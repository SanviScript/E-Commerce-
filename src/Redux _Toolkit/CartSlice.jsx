import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

const initialState = {
  cartItems: []
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {

      console.log(action.payload)
      console.log(state.cartItems)
      var checkCart=state.cartItems.filter((v)=>{
        if(action.payload.id==v.id){
          return v
        }

      })

      if (checkCart.length==0){
        let data={
          id:action.payload.id,
          name:action.payload.name,
          image:action.payload.image,
          quantity:1,
          price:action.payload.price,
        }
        let finalData=[data,...state.cartItems]
        state.cartItems=finalData
        toast.success("added to the cart")
      }
      else{
        let data=state.cartItems.map((v)=>{
          if(v.id==action.payload.id){
            if(v.quantity<5){
              v.quantity++
              toast.success("Cart Updated")
              return v
            }
            else{
              toast.error("maximum limit reached!!")
              return v
            }
          }
          else{
            return v
          }


        })
        
        state.cartItems=[...data]

      }

     
      
      
      

    }

  },
})

// Action creators are generated for each case reducer function
export const { addToCart } = cartSlice.actions

export default cartSlice.reducer