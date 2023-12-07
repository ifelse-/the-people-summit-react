import { State } from '..';
import { ActionType } from './index';

const functionChallengeReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_CHALLENGES':
            return {
                ...state,
                challenge: { 
                    ...state.challenge,
                    challenges: action.payload
                },
            }
    }
}

export default functionChallengeReducer