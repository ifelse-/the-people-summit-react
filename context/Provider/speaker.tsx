import { notification } from "antd";
import { getAllPanelsOfOneUserEndPoint, addedToPersonalAgendaEndPoint, getAllPanelSpeakersAdminEndPonit } from "../../api/module/speakers";

export const speakers = {
  allPanelsOfOneUser: [],
  allPanels: [],
};

export const speakerFunctionsProvider = (state: any, dispatch: any) => {
  const getAllPanelsOfOneUser = async (
    userId: any,
    type: any,
    idConferenceRelation?: string,
    externalSpeaker?: any
  ) => {
    try {
      const response = await getAllPanelsOfOneUserEndPoint(userId, type, idConferenceRelation, externalSpeaker);

      if (response.status === 200) {

        dispatch({
          type: "SET_ALL_PANELS_OF_ONE_USER",
          payload: {
            allPanelsOfOneUser: response?.data?.userSpeakers,
          },
        });
      }
    } catch (error) {
      console.log(error);

      //   if (error && error.response && error.response.status === 401) {
      //     yield put(authActions.logout());
      //   }
    }
  };

  const addedToPersonalAgenda = async (payload:any) => {
    const { data } = payload;
    // yield put(homeActions.setLoading(true));
  
    try {
      const response = await addedToPersonalAgendaEndPoint({ data });
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback();
        }
      }
    } catch (error) {
      console.log(error);
      notification.error({
        message: "ERROR:",
        description: error?.response?.data?.msg,
      });
    } finally {
      // yield put(homeActions.setLoading(false));
    }
  }

  const getAllPanelSpeakers = async ( payload ) => {
    const { type, filters } = payload;
  
    // yield put(homeActions.setLoading(true));
  
    try {
      const response = await getAllPanelSpeakersAdminEndPonit(false,process.env.NEXT_CONNECTION_GLOBAL_CONFERENCE);
  
      if (response.status === 200) {
        const { panelsSpeakers } = response.data;
  
        dispatch({
          type: "SET_ALL_PANELS_USER",
          payload: {
            panelsSpeakers
          },
        });      
      }
    } catch (error) {
      console.log(error);
      notification.error({
        message: "ERROR:",
        description: error?.response?.data?.msg,
      });
    } finally {
      // yield put(homeActions.setLoading(false));
    }
  }

  return {
    getAllPanelsOfOneUser,
    getAllPanelSpeakers,
    addedToPersonalAgenda
  };
};
