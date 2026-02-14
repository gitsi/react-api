import axios from 'axios';
import { INCREMENT, DECREMENT, RESET, FETCH_POTTER_REQUEST, FETCH_POTTER_SUCCESS, FETCH_POTTER_FAILURE } from './types';

export const increment = () => ({
    type: INCREMENT
});

export const decrement = () => ({
    type: DECREMENT
});

export const reset = () => ({
    type: RESET
});

// Async Action Creator (Thunk)
export const fetchPotterCharacters = () => {
    return async (dispatch) => {
        dispatch({ type: FETCH_POTTER_REQUEST });
        try {
            const response = await axios.get('https://api.potterdb.com/v1/characters');
            const data = response.data.data;

            const formattedData = data.slice(0, 50).map((char) => ({
                id: char.id,
                name: char.attributes.name,
                image: char.attributes.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(char.attributes.name)}&background=random`,
                species: char.attributes.species || 'Unknown',
                house: char.attributes.house || 'Unknown',
            }));

            dispatch({
                type: FETCH_POTTER_SUCCESS,
                payload: formattedData
            });
        } catch (error) {
            dispatch({
                type: FETCH_POTTER_FAILURE,
                payload: error.message
            });
        }
    };
};
