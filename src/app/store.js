import { configureStore } from "@reduxjs/toolkit";
import newslice from "../features/slice"

let store = configureStore({
    reducer: {
        show: newslice
    }
})
export default store
