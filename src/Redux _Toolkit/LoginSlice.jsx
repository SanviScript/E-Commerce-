import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  loginValue:0
}

export const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {

    changeLogin:(state)=>{
        state.loginValue=1

    }
    ,
    changeLogout:(state)=>{
        state.loginValue=0

    },
    changeRegister:(state)=>{
        state.loginValue=1

    }
    
  },
})

// Action creators are generated for each case reducer function
export const {changeLogin,changeRegister,changeLogout} = loginSlice.actions

export default loginSlice.reducer