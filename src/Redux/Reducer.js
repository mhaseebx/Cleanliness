import { createReducer } from "@reduxjs/toolkit";

const LoginReducer = createReducer({ user: null }, (builder) => {
    builder.addCase('login', (state, action) => {
        state.user = action.payload
    })
    builder.addCase('logout', (state) => {
        state.user = null
    })
})

export default LoginReducer