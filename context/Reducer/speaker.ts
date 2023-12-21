import { State } from '..';
import { ActionType } from './index';

const functionSpeakersReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_ALL_PANELS_OF_ONE_USER':
            return {
                ...state,
                speakers: { 
                    ...state.speakers,
                    allPanelsOfOneUser: action.payload.allPanelsOfOneUser,
                },
            }
        case 'SET_ALL_PANELS_USER':
            return{
                ...state,
                speakers: {
                    ...state.speakers,
                    allPanels: action.payload.panelsSpeakers
                }
            }
    }
}

export default functionSpeakersReducer