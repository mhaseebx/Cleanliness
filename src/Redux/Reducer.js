import { createReducer } from "@reduxjs/toolkit";

const LoginReducer = createReducer({ user: null }, (builder) => {
    builder.addCase('login', (state, action) => {
        state.user = action.payload
    })

    if (response){
        dispatch({
            type:'login', payload:response
        })
    }

})

export default LoginReducer