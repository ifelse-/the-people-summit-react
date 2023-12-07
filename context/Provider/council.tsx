import {
    getCouncilMembersFromAPI,
    getCouncilEvents
} from "../../api";
import {notification} from "antd"

export const council = {
    councilMembers: [],
    allCouncilEvents: []
}

export const councilFunctionsProvider = (state:any ,dispatch:any) => {

    const getCouncilMember = async () => {
        try {
            const response = await getCouncilMembersFromAPI();
            if (response.status === 200) {
                const { councilMembers } = response.data;
            
                dispatch({ type: 'SET_COUNCIL_MEMBERS', payload: councilMembers })

            }
        } catch (error) {
            if (error && error.response && error.response.status === 401) {
                // yield put(councilActions.logout());
            }
        }
    }

    const getAllCouncilEvents = async () => {
      
        try {
          const response = await getCouncilEvents();
      
          if (response.status === 200) {
            dispatch({ type: 'SET_COUNCIL_EVENTS', payload: response.data.councilEvents })
          }
        } catch (err) {
          console.log(err);
          notification.error({
            message: "Something went wrong.",
          });
        } 
      }

  return {
    getCouncilMember,
    getAllCouncilEvents
  }
}
