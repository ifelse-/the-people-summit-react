
import { notification } from "antd";
import { userProfile } from './auth';
import axios from "axios";
import { getUserFromId, attendToGlobalConferenceEndPoint } from "../../api";

export const userFunctionsProvider = (state: any, dispatch: any) => {

    const getUser = async () => {

        try {
            let token = localStorage.getItem("session")
            axios.defaults.headers.common.Authorization = `Bearer ${token}`;
            localStorage.setItem('session','')

            const response = await getUserFromId()

            if (response.status === 200) {
                const { user } = response.data;

                localStorage.setItem('session',token)

                dispatch({ type: "SIGN_IN", payload: {
                    ...userProfile,
                    ...user,
                    isAuthenticated: user?.id !== -1 ? true : false
                } });
            }
        } catch (error) {
            console.log(error);
            notification.error({
                message: "Something went wrong.",
            });
        }
    }  

    const attendToGlobalConference = async () => {
        try {
          const response = await attendToGlobalConferenceEndPoint();
      
          if (response.status === 200) {
            dispatch({ type: "SIGN_IN", payload: {
                ...userProfile,
                ...response.data.user,
                isAuthenticated: response?.data?.user?.id !== -1 ? true : false
            } });
          }
        } catch (error) {
          console.log(error);
      
        //   if (error && error.response && error.response.status === 401) {
        //     yield put(authActions.logout());
        //   }
        }
      }

    return {
        getUser,
        attendToGlobalConference
    };
};
