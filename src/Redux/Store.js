import { configureStore } from "@reduxjs/toolkit";
import LoginReducer from "./Reducer";

const Store = configureStore({
    reducer : {
        user : LoginReducer
    }
})

export default Store