import {
    getCategoriesEndPoint
} from "../../api";

export const challenge = {
    challenges: [],
}

export const challengeFunctionsProvider = (state:any ,dispatch:any) => {

    const getCategories = async ({ payload }) => {
        // yield put(homeActions.setLoading(true));
      
        try {
          const response = await getCategoriesEndPoint();
      
          if (response.status === 200) {
            dispatch({ type: 'SET_CATEGORY', payload: response.data.categories })
          }
        } catch (error) {
          console.log(error);
      
          if (error && error.response && error.response.status === 401) {
            // yield put(logout());
          }
        } finally {
        //   yield put(homeActions.setLoading(false));
        }
      }

  return {
    getCategories,
  }
}
