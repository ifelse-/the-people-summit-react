import { notification } from "antd";
import { userProfile } from "./auth";
import axios from "axios";
import { getAllPanelsOfOneUserEndPoint } from "../../api/module/speakers";

export const speakers = {
  allPanelsOfOneUser: [],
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

  return {
    getAllPanelsOfOneUser,
  };
};
