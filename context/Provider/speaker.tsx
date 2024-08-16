import { notification } from "antd";
import { getAllPanelsOfOneUserEndPoint, addedToPersonalAgendaEndPoint, getAllPanelSpeakersAdminEndPonit, getAllSpeakersFromAPI } from "../../api/module/speakers";
import { usePathname } from "next/navigation";

export const speakers = {
  allPanelsOfOneUser: [],
  allPanels: [],
  speakers: [],
  keynoteSpeakers: [],
  idConferenceRelation: '',
};

export const speakerFunctionsProvider = (state: any, dispatch: any) => {
  const pathname = usePathname();
  const getAllPanelsOfOneUser = async (
    userId: any,
    type: any,
    idConferenceRelation?: string,
    externalSpeaker?: any
  ) => {

    try{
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
      const response:any = async () => {
        if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
          return await getAllPanelSpeakersAdminEndPonit(false,'fcb13de1-1cc9-44e7-a517-9163f7899402');
        }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
          return await getAllPanelSpeakersAdminEndPonit(false,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a');
        }
      }
      
  
      if (response.status === 200) {
        const { panelsSpeakers } = response().data;
  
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

  const getAllSpeakers = async (payload) => {
    try {
      const response:any = async () => {
        if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
          return await getAllSpeakersFromAPI(false,'fcb13de1-1cc9-44e7-a517-9163f7899402');
        }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
          return await getAllSpeakersFromAPI(false,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a');
        }
      } 

      if (response.status === 200) {
        const { speakers, idConferenceRelation, keynoteSpeakers } = response.data;
        dispatch({
          type: "SET_ALL_SPEAKERS",
          payload: {
            speakers,
            idConferenceRelation,
            keynoteSpeakers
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
    addedToPersonalAgenda,
    getAllSpeakers
  };
};
