import { State } from '..';
import { ActionType } from './index';

const functionFilesReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_FILES':
            return {
                ...state,
                files: { 
                    ...state.files,
                    allFilePosts: action.payload.files,
                    countFilePosts: action.payload.count
                },
            }
    }
}

export default functionFilesReducer