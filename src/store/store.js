import { createStore, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';
import counterReducer from './reducer';

// 1. Setup Compose for Redux DevTools (optional)
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// 2. Create store with thunk middleware applied
const store = createStore(
    counterReducer,
    composeEnhancers(applyMiddleware(thunk))
);

export default store;
