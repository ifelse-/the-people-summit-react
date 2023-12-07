import { State } from '..';
import { ActionType } from './index';

const functionCouncilReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_COUNCIL_MEMBERS':
            return {
                ...state,
                council: { 
                    ...state.council,
                    councilMembers: action.payload
                },
            }
        case 'SET_COUNCIL_EVENTS':
            return {
                ...state,
                council: { 
                    ...state.council,
                    allCouncilEvents: action.payload
                },
            }
    }
}

export default functionCouncilReducer