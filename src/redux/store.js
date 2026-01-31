import { configureStore } from "@reduxjs/toolkit";

// Початкове значення
const initialState = {
    iteam: {
        "helllo": "hello"
    }
};

// Редюсер, що повертає отриманний стан Redux
// Передаємо початкове значення Redux( = initialState)

const rootReducer = (state = initialState, action) => {
    return state;
}

export const store = configureStore({
    reducer: rootReducer
})