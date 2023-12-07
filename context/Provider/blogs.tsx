import {
  searchBlogPostEndPoint,
  getAllBlogPostEndPoint,
  updateBlogPostEndPoint,
  getImagesCargEndPoint
} from "../../api";

export const blog = {
  blogsPosts: [],
  totalBlogPosts: [],
  popularBlogsMemory: [],
  countTaxonomys: []
}

export const blogFunctionsProvider = (state:any ,dispatch:any) => {

    const searchBlogPost = async ({ payload }) => {
      
        try {
          const response = await searchBlogPostEndPoint({ ...payload });
      
          if (response.status === 200) {
            dispatch({ type: 'SET_BLOGPOST', payload: {
                blogsPosts: response.data.blogsPosts,
                count:response.data.count,
                countTaxonomys: response.data.countTaxonomys
            }})
          }
        } catch (error) {
          console.log(error);
          const { msg } = error?.response?.data || {};
          dispatch({ type: 'SET_ERROR', payload: msg })
        } finally {
        //   yield put(homeActions.setLoading(false));
        }
    }

    const getAllBlogPost = async ({payload}) => {
      // yield put(homeActions.setLoading(true));
    
      try {
        const response = await getAllBlogPostEndPoint();
    
        if (response.status === 200) {
          dispatch({ type: 'SET_BLOGPOST', payload: {
              blogsPosts: response.data.blogsPosts,
              count:response.data.count,
          }})
        }
      } catch (error) {
        console.log(error);
        const { msg } = error?.response?.data || {};
        dispatch({ type: 'SET_ERROR', payload: msg })
      } finally {
      //   yield put(homeActions.setLoading(false));
      }
    }

    const updateBlogPost = async ( blogPostId:any,data:any ) => {
    
      try {

        const response:any = await updateBlogPostEndPoint({ blogPostId, data });
    
        if (response.status === 200) {
    
          const blogsPostByChannelUpdated = state.blog.blogsPosts.map((blogPost:any) =>
            blogPost.id === response.data.affectedRows.id
              ? response.data.affectedRows
              : blogPost
          );
          dispatch({ type: 'SET_BLOGPOST', payload: {
            blogsPosts: blogsPostByChannelUpdated,
            count: state.blog.totalBlogPosts,
          }})
        }
      } catch (error) {
        console.log(error);
        const { msg } = error?.response?.data || {};
        dispatch({ type: 'SET_ERROR', payload: msg })
      } finally {
      //   yield put(homeActions.setLoading(false));
      }
    }

    const getImagesCarg = async (payload:any) => {
      // yield put(homeActions.setLoading(true));
      try {
        if(payload.data.length !== 0){
          const response:any = await getImagesCargEndPoint(payload.data);
    
          if (response.status === 200) {
            // yield put(homeActions.setLoading(false));
            if (payload.callback) {
              payload.callback(response.data.images);
            }
          }
        }else{
          payload.callback(payload.data)
        }
      } catch (error) {
        console.log(error);
        // yield put(homeActions.setLoading(false));
    
        // if (error && error.response && error.response.status === 401) {
        //   yield put(logout());
        // }
      }
    }

  return {
    searchBlogPost,
    getAllBlogPost,
    updateBlogPost,
    getImagesCarg,
  }
}
