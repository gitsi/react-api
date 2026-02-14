import { INCREMENT, DECREMENT, RESET, FETCH_POTTER_REQUEST, FETCH_POTTER_SUCCESS, FETCH_POTTER_FAILURE } from './types';

const initialState = {
    count: 0,
    potter: {
        characters: [],
        loading: false,
        error: null
    }
};

const counterReducer = (state = initialState, action) => {
    switch (action.type) {
        case INCREMENT:
            return {
                ...state,
                count: state.count + 1
            };
        case DECREMENT:
            return {
                ...state,
                count: state.count - 1
            };
        case RESET:
            return {
                ...state,
                count: 0
            };
        case FETCH_POTTER_REQUEST:
            return {
                ...state,
                potter: { ...state.potter, loading: true, error: null }
            };
        case FETCH_POTTER_SUCCESS:
            return {
                ...state,
                potter: {
                    ...state.potter,
                    loading: false,
                    characters: action.payload
                }
            };
        case FETCH_POTTER_FAILURE:
            return {
                ...state,
                potter: {
                    ...state.potter,
                    loading: false,
                    error: action.payload
                }
            };
        default:
            return state;
    }
};

export default counterReducer;
