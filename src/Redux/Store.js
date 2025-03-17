import { configureStore } from "@reduxjs/toolkit";
import LoginReducer from "./Reducer";

const Store = configureStore({
    reducer : {
        countReducer : LoginReducer
    }
})

export default Store