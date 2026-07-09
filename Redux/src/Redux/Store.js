

// Acha Ab ye Store.js Q banai he Jaab hamhe Redux me data store krna hota heto ham banate hen Store.js or iusme data store krte he or
// Or reducer bhi isme bante he Ab ye Reducer kya hote hen 
// reducer ye hota he jese koi function chala change button thk hena ab Ye change button function jayega 
// Redux store me Iusme Hamne reducer decide kara hoga Ke Change button function chale to ye Reducer chalao
// Or reducer chalega to State managment hogi mltb state ui update hogi s


import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "./Counter/Counter";

export const store = configureStore({
  reducer: {
    Counter: CounterReducer,
  },
});


