import { combineReducers } from "redux";
import { reducerCounter } from "./ReducerCounter";
import { reducerStudent } from "./ReducerStudent";

export const rootReducer=combineReducers({
    counts:reducerCounter,
    students:reducerStudent,
})