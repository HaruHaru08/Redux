import { createStore } from "redux";
import { rootReducer } from "./reducers/rootReducer";

export const store:any=createStore(rootReducer)