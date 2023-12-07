import { State } from '..';
import { ActionType } from './index';

const functionBlogReducer = (state: State,action: ActionType) => {
    switch (action.type) {
        case 'SET_BLOGPOST':
            return {
                ...state,
                blog: { 
                    ...state.blog,
                    blogsPosts: action.payload.blogsPosts,
                    totalBlogPosts: action.payload.count,
                    popularBlogsMemory: action.payload.blogsPosts,
                    countTaxonomys: action.payload.countTaxonomys
                },
            }
    }
}

export default functionBlogReducer