import { State } from '..';
import { ActionType } from './index';

const functionCategoryReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_CATEGORY':
            return {
                ...state,
                category: action.payload
            }
    }
}

export default functionCategoryReducer