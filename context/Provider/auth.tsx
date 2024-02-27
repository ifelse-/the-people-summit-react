import axios from "axios";
import { notification } from "antd";
import { signIn, check, signUp, registerConference } from "../../api";

export const userProfile = {
  firstName: "",
  lastName: "",
  company: "",
  abbrName: "",
  email:"",
  img: null,
  about: "",
  titleProfessions: "",
  topicsOfInterest: [],
  personalLinks: {},
  language: "",
  timezone: "",
  role: "",
  completed: false,
  percentOfCompletion: 0,
  id: -1,
  memberShip: "user",
  registerConference2023: false,
  registerConference2024: false,
};

export const isAuthenticated = false;

const connectWithHackingHrApp = (code:any,user:any) => {
  let nuevaVentana = window.open(process.env.NEXT_PUBLIC_APP_APP_DOMAIN);

  const esperarCargaSendMessage = (e,codeD,emailD) => {
    if (e.origin === process.env.NEXT_PUBLIC_APP_APP_DOMAIN) {
      if(e.data.ready){
        const {ready} = e.data
        if(ready){
          localStorage.setItem("bulCo",'truee')
          nuevaVentana.postMessage({ code: codeD, email: emailD }, process.env.NEXT_PUBLIC_APP_APP_DOMAIN);
        } 
      }
    }
  }

  const testConnection = () => {
    let bulF:any = localStorage.getItem("bulCo")
    if(bulF !== 'truee'){
      nuevaVentana.postMessage({ connectionPrepare: true }, process.env.NEXT_PUBLIC_APP_APP_DOMAIN);
      setTimeout(() => {
        testConnection()
      }, 400);
    }
  }

  window.addEventListener('message', (e) => esperarCargaSendMessage(e,code,user.email));
  testConnection()
}

export const authFunctionsProvider = (state: any, dispatch: any) => {
  const login = async ({ payload }) => {
    localStorage.setItem("bulCo",'')
    try {
      const response = await signIn({ email: payload.email, password: payload.password, bulCase: payload.bulCase });
      if (response.status === 200) {

        const { token, user, code } = response.data;
        axios.defaults.headers.common.Authorization = `Bearer ${token}`;
        localStorage.setItem("session",token)
        localStorage.setItem("user_registered",'true');

        // connectWithHackingHrApp(code,user)
        if(!user.registerConference2024){
          await registerConference(user.id)
          if(payload.callback2){
            payload.callback2()
          }
        }

        if (payload.callback) {
          payload.callback();
        }

        dispatch({ type: "SIGN_IN", payload: {
          ...userProfile,
          ...user,
          isAuthenticated: user?.id !== -1 ? true : false
        }
      });
      }else{
        notification.error({
          message: response.data.msg,
        });
      }
    } catch (error) {
      console.log(error);
      notification.error({
        message: error.response.data.msg,
      });
    }
  };

  const registerConference2024 = () => {
    try{
      dispatch({ type: "SIGN_IN", payload: {
        ...userProfile,
        registerConference2023: true,
        registerConference2024: true,
        isAuthenticated: true
      }})
    }catch(error){
      console.log(error);
      notification.error({
        message: error.response.data.msg,
      });
    }
  }

  const checkSession = async ({ payload }) => {
    try {

      const response = await check({ email: payload.email, code: payload.code });

      if (response.status === 200) {
        const { token, user} = response.data;
        axios.defaults.headers.common.Authorization = `Bearer ${token}`;
        localStorage.setItem("session",token)

        if (payload.callback) {
          payload.callback();
        }

        dispatch({ type: "SIGN_IN", payload: {
          ...userProfile,
          ...user,
          isAuthenticated: user?.id !== -1 ? true : false
        }
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const signup = async ({ payload }) => {
    localStorage.setItem("bulCo",'')
    try {
      const response = await signUp(payload);

      if (response.status === 200) {
        const { token, user, code } = response.data;
        axios.defaults.headers.common.Authorization = `Bearer ${token}`;
        localStorage.setItem("session",token)
        localStorage.setItem("user_registered",'true');

        // connectWithHackingHrApp(code, user)
        if(!user.registerConference2024){
          await registerConference(user.id)
          if(payload.callback2){
            payload.callback2()
          }
        }

        if (payload.callback) {
          notification.success({
            message: "Register success!!",
          });
          payload.callback();
        }

        dispatch({ type: "SIGN_UP", payload: {...user, isAuthenticated: user?.id !== -1 ? true : false} });
      }else{
        notification.error({
          message: "Signup Failed!",
        });
      }
    } catch (error) {
      console.log(error);
      notification.error({
        message: error.response.data.msg,
      });
    }
  };

  const logOut = async () => {
    localStorage.setItem("session","")
    localStorage.setItem("bulCo","")
    dispatch({ type: "SIGN_IN", payload: {
      ...userProfile,
      isAuthenticated: false
    } });
    setTimeout(() => {
      if(localStorage.getItem("session") !== ""){
        logOut()
      }
      setTimeout(() => {
        if(localStorage.getItem("session") !== ""){
          logOut()
        }
      }, 1000);
    }, 1000);
  }

  return {
    login,
    signup,
    checkSession,
    logOut,
    registerConference2024
  };
};
