import { State } from '..';
import cloneDeep from "lodash/cloneDeep";
import moment from 'moment';
import { ActionType } from './index';

const functionEventReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_ALL_EVENT':
            return {
                ...state,
                event: { 
                    ...state.event, 
                    allEvents: cloneDeep(action.payload.events), 
                    allEventsUsersSketch: action.payload.users
                },
            }
        case 'SET_ALL_EVENTS_CHANNELS':
            return {
                ...state,
                event: {
                    ...state.event, 
                    allEventsChannels: cloneDeep(action.payload.Channels)
                }
            }
        case 'SET_CHANNEL_EVENTS':
            return {
                ...state,
                event: {
                    ...state.event,
                    ...action.payload
                }
            }
        case 'SET_EVENTS_CHANNELS': 
            return {
                ...state,
                event: {
                    ...state.event,
                    allEventsChannels: cloneDeep(action.payload.Channels)
                }
            }
        case 'SET_MY_LIVE_EVENTS':
            return {
                ...state,
                event: {
                    ...state.event,
                    allLiveEvents: cloneDeep(action.payload.myEvents)
                }
            }
        case 'SET_ERROR':
            return {
                ...state,
                event: {
                    ...state.event,
                    ...action.payload
                }
            }
        case 'SET_LOADING':
            return {
                ...state,
                event: {
                    ...state.event,
                    ...action.payload
                }
            }
        case 'SET_MY_EVENTS':
            return {
                ...state,
                event: {
                    ...state.event,
                    ...action.payload
                }
            }
        case 'UPDATE_BOXES':
            return {
                ...state,
                event: {
                    ...state.event,
                    boxesSaves: { 
                        ...state.event.boxesSaves, 
                        [`${action.payload.id}`]: action.payload.info
                    }
                }
            }  
        case 'SET_EVENT':
            let {event: {allEvents, myEvents}} = state

            let index = allEvents.findIndex((item) => item.id === action.payload.id);

            if (index >= 0) {

                allEvents[index] = action.payload.event;

            }

            if (!action.payload.status || action.payload.status === "attend") {

                myEvents = myEvents.filter((item) => item.id !== action.payload.id);

            } else {

                index = myEvents.findIndex((item) => item.id === action.payload.id);

                if (index >= 0) {
                    myEvents[index] = action.payload.event;
                } else {
                    myEvents.push(action.payload.event);
                    myEvents.sort((a, b) => {
                    return moment(a.date, "YYYY.MM.DD h:mm a").isBefore(
                        moment(b.date, "YYYY.MM.DD h:mm a")) ? -1: 1;
                    });
                }
            }
            
            return {
                ...state,
                event: { 
                    ...state.event, 
                    allEvents: [...allEvents], 
                    myEvents: [...myEvents],
                    updatedEvent: { ...action.payload.event },
                    liveEvent: { ...action.payload.event }
                },
            }
            
    }
}

export default functionEventReducer