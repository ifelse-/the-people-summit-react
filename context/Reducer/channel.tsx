import { State } from '..';
import { ActionType } from './index';

const functionChannelReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_CHANNELS':
            return {
                ...state,
                channel: { 
                    ...state.channel,
                    allChannels: action.payload.rows,
                    totalChannels: action.payload.count,
                },
            }
    }
}

export default functionChannelReducer